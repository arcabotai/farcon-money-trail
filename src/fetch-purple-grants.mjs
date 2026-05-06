import { CHAIN, OUTPUTS, PURPLE_GRANTS, USDC } from "./config.mjs";
import {
  TRANSFER_TOPIC,
  addAmount,
  callTrace,
  ERC20_IFACE,
  flattenValueCalls,
  formatEth,
  formatUsdc,
  getBalances,
  getTimestamp,
  lowerAddress,
  mapBigIntToSortedRows,
  mapLimit,
  parseErc20Transfer,
  provider,
  writeJson,
} from "./rpc.mjs";

async function main() {
  const blockTimestampCache = new Map();
  const allRecipients = new Set();

  const rows = await mapLimit(PURPLE_GRANTS, 2, async (grant) => {
    const [tx, receipt] = await Promise.all([
      provider.getTransaction(grant.txHash),
      provider.getTransactionReceipt(grant.txHash),
    ]);
    const timestamp = await getTimestamp(receipt.blockNumber, blockTimestampCache);

    let trace = null;
    let valueCalls = [];
    try {
      trace = await callTrace(grant.txHash);
      valueCalls = flattenValueCalls(trace);
      for (const call of valueCalls) {
        if (call.to) allRecipients.add(call.to);
      }
    } catch (error) {
      valueCalls = [{ error: error.message }];
    }

    const usdcTransfers = receipt.logs
      .filter((log) => lowerAddress(log.address) === lowerAddress(USDC.address))
      .filter((log) => log.topics[0] === TRANSFER_TOPIC)
      .map(parseErc20Transfer);
    for (const transfer of usdcTransfers) allRecipients.add(transfer.to);

    return {
      ...grant,
      chain: CHAIN,
      blockNumber: receipt.blockNumber,
      timestamp,
      isoTime: new Date(timestamp * 1000).toISOString(),
      status: receipt.status,
      transaction: {
        from: lowerAddress(tx.from),
        to: lowerAddress(tx.to),
        valueWei: tx.value.toString(),
        valueEth: formatEth(tx.value),
        methodSelector: tx.data.slice(0, 10),
      },
      valueCalls,
      usdcTransfers,
      traceRoot: trace
        ? {
            type: trace.type,
            from: lowerAddress(trace.from),
            to: lowerAddress(trace.to),
            value: trace.value,
            calls: trace.calls?.length || 0,
          }
        : null,
    };
  });

  const ethByRecipient = new Map();
  const usdcByRecipient = new Map();

  for (const row of rows) {
    for (const call of row.valueCalls || []) {
      if (call.to && call.valueWei) addAmount(ethByRecipient, call.to, call.valueWei);
    }
    for (const transfer of row.usdcTransfers || []) {
      addAmount(usdcByRecipient, transfer.to, transfer.valueRaw);
    }
  }

  await writeJson(`${OUTPUTS.rawDir}/purple-grants.json`, {
    fetchedAt: new Date().toISOString(),
    rows,
  });

  await writeJson(`${OUTPUTS.derivedDir}/purple-grants-summary.json`, {
    fetchedAt: new Date().toISOString(),
    grants: rows.map((row) => ({
      key: row.key,
      label: row.label,
      txHash: row.txHash,
      expectedAmountEth: row.expectedAmountEth,
      status: row.status,
      blockNumber: row.blockNumber,
      isoTime: row.isoTime,
      valueCalls: row.valueCalls,
      usdcTransfers: row.usdcTransfers,
    })),
    totals: {
      ethByRecipient: mapBigIntToSortedRows(ethByRecipient, formatEth),
      usdcByRecipient: mapBigIntToSortedRows(usdcByRecipient, formatUsdc),
    },
    observedRecipientBalances: await getBalances([...allRecipients]),
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
