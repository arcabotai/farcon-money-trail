import { CHAIN, OUTPUTS, TICKET_CONTRACTS } from "./config.mjs";
import {
  ERC721_IFACE,
  ethers,
  provider,
  readJson,
  writeJson,
} from "./rpc.mjs";

async function maybeCall(contract, name, args = []) {
  try {
    const value = await Promise.race([
      contract[name](...args),
      new Promise((_, reject) => setTimeout(() => reject(new Error("call timeout")), 20000)),
    ]);
    if (ethers.BigNumber.isBigNumber(value)) return value.toString();
    if (Array.isArray(value)) {
      return value.map((item) => (ethers.BigNumber.isBigNumber(item) ? item.toString() : item));
    }
    return value;
  } catch (error) {
    return null;
  }
}

async function main() {
  const latestBlock = await provider.getBlockNumber();
  const rows = [];

  for (const ticket of TICKET_CONTRACTS) {
    const contract = new ethers.Contract(ticket.address, ERC721_IFACE, provider);
    const code = await provider.getCode(ticket.address);
    const reads = {};
    for (const method of [
      "name",
      "symbol",
      "totalSupply",
      "owner",
      "publicLockVersion",
      "keyPrice",
      "maxNumberOfKeys",
      "maxKeysPerAddress",
      "tokenAddress",
      "expirationDuration",
      "onKeyPurchaseHook",
      "contractURI",
      "primarySaleRecipient",
      "saleRecipient",
      "platformFeeRecipient",
      "nextTokenIdToMint",
      "getDefaultRoyaltyInfo",
    ]) {
      reads[method] = await maybeCall(contract, method);
    }

    rows.push({
      key: ticket.key,
      label: ticket.label,
      address: ticket.address.toLowerCase(),
      chain: CHAIN,
      latestBlock,
      hasCode: code && code !== "0x",
      bytecodeBytes: Math.max(0, (code.length - 2) / 2),
      reads,
    });
  }

  await writeJson(`${OUTPUTS.derivedDir}/contract-probe.json`, {
    fetchedAt: new Date().toISOString(),
    rpcUrl: provider.connection.url,
    rows,
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
