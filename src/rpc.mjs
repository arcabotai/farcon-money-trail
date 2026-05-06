import fs from "node:fs/promises";
import path from "node:path";
import ethersPkg from "ethers";
import { DEFAULT_RPC_URL, DEFAULT_TRACE_RPC_URL, USDC } from "./config.mjs";

const { ethers } = ethersPkg;

export { ethers };

export const provider = new ethers.providers.JsonRpcProvider({
  url: DEFAULT_RPC_URL,
  timeout: 20000,
});

export const ERC20_IFACE = new ethers.utils.Interface([
  "event Transfer(address indexed from,address indexed to,uint256 value)",
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
]);

export const ERC721_IFACE = new ethers.utils.Interface([
  "event Transfer(address indexed from,address indexed to,uint256 indexed tokenId)",
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function totalSupply() view returns (uint256)",
  "function owner() view returns (address)",
  "function publicLockVersion() view returns (uint16)",
  "function keyPrice() view returns (uint256)",
  "function maxNumberOfKeys() view returns (uint256)",
  "function maxKeysPerAddress() view returns (uint256)",
  "function tokenAddress() view returns (address)",
  "function expirationDuration() view returns (uint256)",
  "function onKeyPurchaseHook() view returns (address)",
  "function contractURI() view returns (string)",
  "function primarySaleRecipient() view returns (address)",
  "function saleRecipient() view returns (address)",
  "function platformFeeRecipient() view returns (address)",
  "function nextTokenIdToMint() view returns (uint256)",
  "function getDefaultRoyaltyInfo() view returns (address,uint16)",
]);

export const TRANSFER_TOPIC = ethers.utils.id("Transfer(address,address,uint256)");
export const ZERO_ADDRESS = ethers.constants.AddressZero.toLowerCase();
export const ZERO_TOPIC = ethers.utils.hexZeroPad(ethers.constants.AddressZero, 32);

export function normalizeAddress(address) {
  return ethers.utils.getAddress(address);
}

export function lowerAddress(address) {
  return address ? address.toLowerCase() : address;
}

export function formatEth(value) {
  return ethers.utils.formatEther(value || 0);
}

export function formatUsdc(value) {
  return ethers.utils.formatUnits(value || 0, USDC.decimals);
}

export async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
}

export async function writeJson(filePath, data) {
  await ensureDir(filePath);
  await fs.writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`);
}

export async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"));
}

export async function rpc(method, params = [], url = DEFAULT_RPC_URL) {
  let lastError;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      });
      const body = await response.json();
      if (body.error) throw new Error(`${body.error.code || "rpc"} ${body.error.message}`);
      return body.result;
    } catch (error) {
      lastError = error;
      await sleep(500 * (attempt + 1));
    }
  }
  throw lastError;
}

export async function callTrace(txHash) {
  return rpc(
    "debug_traceTransaction",
    [txHash, { tracer: "callTracer" }],
    DEFAULT_TRACE_RPC_URL,
  );
}

export function flattenValueCalls(trace, rows = [], depth = 0) {
  if (!trace) return rows;
  const value = BigInt(trace.value || "0x0");
  if (value > 0n) {
    rows.push({
      depth,
      type: trace.type,
      from: lowerAddress(trace.from),
      to: lowerAddress(trace.to),
      valueWei: value.toString(),
      valueEth: ethers.utils.formatEther(value.toString()),
      inputPrefix: trace.input ? trace.input.slice(0, 10) : null,
    });
  }
  for (const call of trace.calls || []) {
    flattenValueCalls(call, rows, depth + 1);
  }
  return rows;
}

export async function chunkedGetLogs(filter, fromBlock, toBlock, initialChunk = 50000) {
  const logs = [];
  let start = fromBlock;
  let chunk = initialChunk;

  while (start <= toBlock) {
    const end = Math.min(start + chunk - 1, toBlock);
    try {
      const next = await provider.getLogs({ ...filter, fromBlock: start, toBlock: end });
      logs.push(...next);
      start = end + 1;
      await sleep(80);
    } catch (error) {
      if (chunk <= 1000) {
        throw new Error(`getLogs failed at ${start}-${end}: ${error.message}`);
      }
      chunk = Math.max(1000, Math.floor(chunk / 2));
      await sleep(500);
    }
  }

  logs.sort((a, b) => (a.blockNumber - b.blockNumber) || (a.logIndex - b.logIndex));
  return logs;
}

export async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await fn(items[index], index);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

export function addAmount(map, key, amount) {
  const current = BigInt(map.get(key) || "0");
  map.set(key, (current + BigInt(amount)).toString());
}

export function mapBigIntToSortedRows(map, formatter) {
  return [...map.entries()]
    .map(([address, amount]) => ({
      address,
      amountRaw: amount,
      amount: formatter(amount),
    }))
    .sort((a, b) => {
      const diff = BigInt(b.amountRaw) - BigInt(a.amountRaw);
      return diff > 0n ? 1 : diff < 0n ? -1 : 0;
    });
}

export async function getBalances(addresses) {
  const unique = [...new Set(addresses.filter(Boolean).map(lowerAddress))];
  const usdc = new ethers.Contract(USDC.address, ERC20_IFACE, provider);
  const rows = await mapLimit(unique, 4, async (address) => {
    const [ethBalance, usdcBalance] = await Promise.all([
      provider.getBalance(address),
      usdc.balanceOf(address).catch(() => ethers.BigNumber.from(0)),
    ]);
    return {
      address,
      ethBalanceWei: ethBalance.toString(),
      ethBalance: formatEth(ethBalance),
      usdcBalanceRaw: usdcBalance.toString(),
      usdcBalance: formatUsdc(usdcBalance),
    };
  });
  return rows.sort((a, b) => a.address.localeCompare(b.address));
}

export async function getTimestamp(blockNumber, cache) {
  if (!cache.has(blockNumber)) {
    const block = await provider.getBlock(blockNumber);
    cache.set(blockNumber, block.timestamp);
  }
  return cache.get(blockNumber);
}

export function parseErc20Transfer(log) {
  const parsed = ERC20_IFACE.parseLog(log);
  return {
    from: lowerAddress(parsed.args.from),
    to: lowerAddress(parsed.args.to),
    valueRaw: parsed.args.value.toString(),
    value: formatUsdc(parsed.args.value),
  };
}

export function parseErc721Transfer(log) {
  const parsed = ERC721_IFACE.parseLog(log);
  return {
    from: lowerAddress(parsed.args.from),
    to: lowerAddress(parsed.args.to),
    tokenId: parsed.args.tokenId.toString(),
  };
}
