import { CHAIN, OUTPUTS, TICKET_CONTRACTS, USDC } from "./config.mjs";
import {
  TRANSFER_TOPIC,
  ZERO_ADDRESS,
  ZERO_TOPIC,
  addAmount,
  callTrace,
  chunkedGetLogs,
  ERC20_IFACE,
  ethers,
  flattenValueCalls,
  formatEth,
  formatUsdc,
  getBalances,
  getTimestamp,
  lowerAddress,
  mapBigIntToSortedRows,
  mapLimit,
  parseErc20Transfer,
  parseErc721Transfer,
  provider,
  writeJson,
} from "./rpc.mjs";

function unique(values) {
  return [...new Set(values)];
}

function summarizeTransfers(logs) {
  const transfers = logs.map((log) => ({
    ...parseErc721Transfer(log),
    txHash: log.transactionHash,
    blockNumber: log.blockNumber,
    logIndex: log.logIndex,
  }));

  const owners = new Map();
  for (const transfer of transfers) {
    if (transfer.from !== ZERO_ADDRESS) owners.delete(transfer.tokenId);
    if (transfer.to !== ZERO_ADDRESS) owners.set(transfer.tokenId, transfer.to);
  }

  return {
    transfers,
    mints: transfers.filter((transfer) => transfer.from === ZERO_ADDRESS),
    owners: [...owners.entries()]
      .map(([tokenId, owner]) => ({ tokenId, owner }))
      .sort((a, b) => Number(a.tokenId) - Number(b.tokenId)),
  };
}

async function enrichMintTxs(ticket, mintTxHashes, blockTimestampCache) {
  return mapLimit(mintTxHashes, 4, async (txHash) => {
    const [tx, receipt] = await Promise.all([
      provider.getTransaction(txHash),
      provider.getTransactionReceipt(txHash),
    ]);
    const timestamp = await getTimestamp(receipt.blockNumber, blockTimestampCache);

    const ticketTransfers = receipt.logs
      .filter((log) => lowerAddress(log.address) === lowerAddress(ticket.address))
      .filter((log) => log.topics[0] === TRANSFER_TOPIC)
      .map((log) => ({
        ...parseErc721Transfer(log),
        logIndex: log.logIndex,
      }));

    const usdcTransfers = receipt.logs
      .filter((log) => lowerAddress(log.address) === lowerAddress(USDC.address))
      .filter((log) => log.topics[0] === TRANSFER_TOPIC)
      .map((log) => ({
        ...parseErc20Transfer(log),
        logIndex: log.logIndex,
      }));

    let nativeTraceValueCalls = [];
    if (tx.value && !tx.value.isZero()) {
      try {
        nativeTraceValueCalls = flattenValueCalls(await callTrace(txHash));
      } catch (error) {
        nativeTraceValueCalls = [{ error: error.message }];
      }
    }

    return {
      txHash,
      blockNumber: receipt.blockNumber,
      timestamp,
      isoTime: new Date(timestamp * 1000).toISOString(),
      status: receipt.status,
      from: lowerAddress(tx.from),
      to: lowerAddress(tx.to),
      methodSelector: tx.data.slice(0, 10),
      valueWei: tx.value.toString(),
      valueEth: formatEth(tx.value),
      gasUsed: receipt.gasUsed.toString(),
      effectiveGasPriceWei: receipt.effectiveGasPrice?.toString() || null,
      ticketTransfers,
      usdcTransfers,
      nativeTraceValueCalls,
    };
  });
}

async function main() {
  const latestBlock = await provider.getBlockNumber();
  const blockTimestampCache = new Map();
  const allMoneyRecipients = new Set();
  const contractSummaries = [];

  for (const ticket of TICKET_CONTRACTS) {
    const logs = await chunkedGetLogs(
      {
        address: ticket.address,
        topics: [TRANSFER_TOPIC],
      },
      ticket.fromBlock,
      latestBlock,
    );

    const { transfers, mints, owners } = summarizeTransfers(logs);
    const mintTxHashes = unique(mints.map((mint) => mint.txHash));
    const mintTxs = await enrichMintTxs(ticket, mintTxHashes, blockTimestampCache);

    const usdcByRecipient = new Map();
    const usdcByRoute = new Map();
    const nativeByTxTo = new Map();
    const nativeTraceByRecipient = new Map();

    for (const tx of mintTxs) {
      if (BigInt(tx.valueWei) > 0n) {
        addAmount(nativeByTxTo, tx.to, tx.valueWei);
        allMoneyRecipients.add(tx.to);
      }

      for (const transfer of tx.usdcTransfers) {
        addAmount(usdcByRecipient, transfer.to, transfer.valueRaw);
        addAmount(usdcByRoute, `${transfer.from}->${transfer.to}`, transfer.valueRaw);
        allMoneyRecipients.add(transfer.to);
      }

      for (const call of tx.nativeTraceValueCalls || []) {
        if (call.to && call.valueWei) {
          addAmount(nativeTraceByRecipient, call.to, call.valueWei);
          allMoneyRecipients.add(call.to);
        }
      }
    }

    const tokenReceiverCounts = new Map();
    for (const mint of mints) {
      tokenReceiverCounts.set(mint.to, (tokenReceiverCounts.get(mint.to) || 0) + 1);
    }

    const summary = {
      key: ticket.key,
      label: ticket.label,
      address: ticket.address.toLowerCase(),
      chain: CHAIN,
      scannedBlocks: {
        fromBlock: ticket.fromBlock,
        toBlock: latestBlock,
      },
      counts: {
        transferEvents: transfers.length,
        mintEvents: mints.length,
        mintTransactions: mintTxHashes.length,
        currentOwners: new Set(owners.map((owner) => owner.owner)).size,
        tokenIdsOwned: owners.length,
        uniqueMintReceivers: tokenReceiverCounts.size,
        txsWithNativeValue: mintTxs.filter((tx) => BigInt(tx.valueWei) > 0n).length,
        txsWithUsdcTransfers: mintTxs.filter((tx) => tx.usdcTransfers.length > 0).length,
      },
      firstMint: mints[0] || null,
      lastMint: mints[mints.length - 1] || null,
      topMintReceivers: [...tokenReceiverCounts.entries()]
        .map(([address, count]) => ({ address, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 20),
      money: {
        nativeEthByTransactionTo: mapBigIntToSortedRows(nativeByTxTo, formatEth),
        nativeEthByTraceRecipient: mapBigIntToSortedRows(nativeTraceByRecipient, formatEth),
        usdcByRecipient: mapBigIntToSortedRows(usdcByRecipient, formatUsdc),
        usdcByRoute: [...usdcByRoute.entries()]
          .map(([route, amountRaw]) => {
            const [from, to] = route.split("->");
            return { from, to, amountRaw, amount: formatUsdc(amountRaw) };
          })
          .sort((a, b) => {
            const diff = BigInt(b.amountRaw) - BigInt(a.amountRaw);
            return diff > 0n ? 1 : diff < 0n ? -1 : 0;
          })
          .slice(0, 100),
      },
    };

    await writeJson(`${OUTPUTS.rawDir}/${ticket.key}-ticket-transfers.json`, {
      fetchedAt: new Date().toISOString(),
      contract: ticket,
      transfers,
      owners,
      mintTxs,
    });

    await writeJson(`${OUTPUTS.derivedDir}/${ticket.key}-ticket-summary.json`, summary);
    contractSummaries.push(summary);
  }

  const recipientBalances = await getBalances([...allMoneyRecipients]);
  await writeJson(`${OUTPUTS.derivedDir}/ticket-money-summary.json`, {
    fetchedAt: new Date().toISOString(),
    rpcUrl: provider.connection.url,
    usdc: USDC,
    contracts: contractSummaries,
    observedMoneyRecipientBalances: recipientBalances,
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
