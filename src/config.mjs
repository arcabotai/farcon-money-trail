export const CHAIN = {
  name: "base",
  chainId: 8453,
  explorer: "https://basescan.org",
};

export const DEFAULT_RPC_URL = process.env.BASE_RPC_URL || "https://mainnet.base.org";
export const DEFAULT_TRACE_RPC_URL = process.env.BASE_TRACE_RPC_URL || "https://base.llamarpc.com";

export const USDC = {
  symbol: "USDC",
  decimals: 6,
  address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
};

export const TICKET_CONTRACTS = [
  {
    key: "summit",
    label: "Tickets for Summit @ FarCon Rome 2026",
    address: "0xc9ab9faaa4517a31f410acbc605d57728ce315e0",
    fromBlock: 35000000,
  },
  {
    key: "builders",
    label: "Tickets for Builders @ FarCon Rome 2026",
    address: "0x6035d75e829197b02136b7c8f54f48e33bde3c08",
    fromBlock: 35000000,
  },
];

export const PURPLE_GRANTS = [
  {
    key: "purple-prop-45",
    label: "Purple Prop 45: Funding Artist Participation at FarCon Rome",
    expectedAmountEth: "1.0",
    txHash: "0x663fd09ec3d5caaf06b3e57dadc3683b855ab674043765a374dcbd3a6bc1e476",
    source: "https://nouns.build/dao/base/0x8de71d80ee2c4700bc9d4f8031a2504ca93f7088/vote/45",
  },
  {
    key: "purple-prop-46",
    label: "Purple Prop 46: Purple sponsorship of FarCon Rome media with GM Farcaster",
    expectedAmountEth: "2.0",
    txHash: "0xc826bca4e9aa60120f5a2a9ab60bbf7b013d8933daa7e9e4997c2cb8d4d174d9",
    source: "https://nouns.build/dao/base/0x8de71d80ee2c4700bc9d4f8031a2504ca93f7088/vote/46",
  },
];

export const OUTPUTS = {
  rawDir: "data/raw",
  derivedDir: "data/derived",
  report: "docs/report.md",
};
