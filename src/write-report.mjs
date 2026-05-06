import fs from "node:fs/promises";
import { CHAIN, OUTPUTS, PURPLE_GRANTS, TICKET_CONTRACTS, USDC } from "./config.mjs";
import { ensureDir, readJson } from "./rpc.mjs";

function explorerAddress(address) {
  return `${CHAIN.explorer}/address/${address}`;
}

function explorerTx(txHash) {
  return `${CHAIN.explorer}/tx/${txHash}`;
}

function moneyRows(rows, unit) {
  if (!rows || rows.length === 0) return "- none observed\n";
  return rows
    .map((row) => `- ${row.amount} ${unit} -> [${row.address}](${explorerAddress(row.address)})`)
    .join("\n") + "\n";
}

function balanceRows(rows) {
  if (!rows || rows.length === 0) return "- none\n";
  return rows
    .map((row) => `- [${row.address}](${explorerAddress(row.address)}): ${row.ethBalance} ETH, ${row.usdcBalance} USDC`)
    .join("\n") + "\n";
}

async function maybeRead(filePath) {
  try {
    return await readJson(filePath);
  } catch {
    return null;
  }
}

async function main() {
  const probe = await maybeRead(`${OUTPUTS.derivedDir}/contract-probe.json`);
  const ticketMoney = await maybeRead(`${OUTPUTS.derivedDir}/ticket-money-summary.json`);
  const purple = await maybeRead(`${OUTPUTS.derivedDir}/purple-grants-summary.json`);

  const lines = [];
  lines.push("# FarCon Rome Money Trail Report\n");
  lines.push(`Generated: ${new Date().toISOString()}\n`);
  lines.push("## Inputs\n");
  for (const ticket of TICKET_CONTRACTS) {
    lines.push(`- ${ticket.label}: [${ticket.address}](${explorerAddress(ticket.address)})`);
  }
  lines.push(`- Base USDC: [${USDC.address}](${explorerAddress(USDC.address)})`);
  for (const grant of PURPLE_GRANTS) {
    lines.push(`- ${grant.label}: [${grant.txHash}](${explorerTx(grant.txHash)})`);
  }
  lines.push("");

  if (probe) {
    lines.push("## Contract Probe\n");
    for (const row of probe.rows) {
      lines.push(`### ${row.label}`);
      lines.push(`- Address: [${row.address}](${explorerAddress(row.address)})`);
      lines.push(`- Bytecode size: ${row.bytecodeBytes} bytes`);
      lines.push(`- name(): ${row.reads.name ?? "n/a"}`);
      lines.push(`- symbol(): ${row.reads.symbol ?? "n/a"}`);
      lines.push(`- totalSupply(): ${row.reads.totalSupply ?? "n/a"}`);
      lines.push(`- owner(): ${row.reads.owner ?? "n/a"}`);
      lines.push(`- publicLockVersion(): ${row.reads.publicLockVersion ?? "n/a"}`);
      lines.push(`- keyPrice(): ${row.reads.keyPrice ?? "n/a"}`);
      lines.push(`- maxNumberOfKeys(): ${row.reads.maxNumberOfKeys ?? "n/a"}`);
      lines.push(`- maxKeysPerAddress(): ${row.reads.maxKeysPerAddress ?? "n/a"}`);
      lines.push(`- tokenAddress(): ${row.reads.tokenAddress ?? "n/a"}`);
      lines.push(`- expirationDuration(): ${row.reads.expirationDuration ?? "n/a"}`);
      lines.push(`- onKeyPurchaseHook(): ${row.reads.onKeyPurchaseHook ?? "n/a"}`);
      lines.push(`- primarySaleRecipient(): ${row.reads.primarySaleRecipient ?? "n/a"}`);
      lines.push(`- saleRecipient(): ${row.reads.saleRecipient ?? "n/a"}`);
      lines.push(`- platformFeeRecipient(): ${row.reads.platformFeeRecipient ?? "n/a"}`);
      lines.push("");
    }
  }

  if (ticketMoney) {
    lines.push("## Ticket Mint Flow\n");
    for (const contract of ticketMoney.contracts) {
      lines.push(`### ${contract.label}`);
      lines.push(`- Address: [${contract.address}](${explorerAddress(contract.address)})`);
      lines.push(`- Scanned blocks: ${contract.scannedBlocks.fromBlock} to ${contract.scannedBlocks.toBlock}`);
      lines.push(`- Mint events: ${contract.counts.mintEvents}`);
      lines.push(`- Mint transactions: ${contract.counts.mintTransactions}`);
      lines.push(`- Current unique owners: ${contract.counts.currentOwners}`);
      lines.push(`- Token IDs currently owned: ${contract.counts.tokenIdsOwned}`);
      lines.push(`- Mint txs with native ETH value: ${contract.counts.txsWithNativeValue}`);
      lines.push(`- Mint txs with USDC transfers: ${contract.counts.txsWithUsdcTransfers}`);
      lines.push(`- First mint tx: ${contract.firstMint ? `[${contract.firstMint.txHash}](${explorerTx(contract.firstMint.txHash)})` : "n/a"}`);
      lines.push(`- Last mint tx: ${contract.lastMint ? `[${contract.lastMint.txHash}](${explorerTx(contract.lastMint.txHash)})` : "n/a"}`);
      lines.push("");
      lines.push("Native ETH by transaction `to`:");
      lines.push(moneyRows(contract.money.nativeEthByTransactionTo, "ETH"));
      lines.push("Native ETH by trace recipient:");
      lines.push(moneyRows(contract.money.nativeEthByTraceRecipient, "ETH"));
      lines.push("USDC by recipient:");
      lines.push(moneyRows(contract.money.usdcByRecipient, "USDC"));
    }

    lines.push("### Observed Ticket Money Recipient Balances\n");
    lines.push(balanceRows(ticketMoney.observedMoneyRecipientBalances));
  }

  if (purple) {
    lines.push("## Purple DAO ETH Grants\n");
    for (const grant of purple.grants) {
      lines.push(`### ${grant.label}`);
      lines.push(`- Tx: [${grant.txHash}](${explorerTx(grant.txHash)})`);
      lines.push(`- Expected amount: ${grant.expectedAmountEth} ETH`);
      lines.push(`- Status: ${grant.status}`);
      lines.push(`- Time: ${grant.isoTime}`);
      lines.push("- Value calls:");
      for (const call of grant.valueCalls || []) {
        if (call.error) {
          lines.push(`  - trace error: ${call.error}`);
        } else {
          lines.push(`  - depth ${call.depth}: ${call.valueEth} ETH from [${call.from}](${explorerAddress(call.from)}) to [${call.to}](${explorerAddress(call.to)})`);
        }
      }
      lines.push("");
    }
    lines.push("### Purple ETH By Recipient\n");
    lines.push(moneyRows(purple.totals.ethByRecipient, "ETH"));
    lines.push("### Observed Purple Recipient Balances\n");
    lines.push(balanceRows(purple.observedRecipientBalances));
  }

  lines.push("## Interpretation Notes\n");
  lines.push("- ERC-20 USDC movement is visible from Transfer logs in the same transactions as ticket mints.");
  lines.push("- Native ETH movement is visible from tx.value and trace calls when a trace RPC is available.");
  lines.push("- Ticket receiver addresses are public on-chain, but this report keeps the human-facing focus on money recipients and aggregate access counts.");
  lines.push("- A zero observed payment path in mint transactions does not prove there was no off-chain payment, earlier crowdfund payment, airdrop, scholarship, comp, or separate checkout contract. It only describes the scanned on-chain transaction set.");
  lines.push("");

  await ensureDir(OUTPUTS.report);
  await fs.writeFile(OUTPUTS.report, `${lines.join("\n")}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
