# FarCon Rome Money Trail

Read-only investigation repo for FarCon Rome 2026 on-chain money and access flows on Base.

## Scope

This repo starts from the public FarCon Rome ticket NFT contracts and public Purple DAO execution transactions:

- Summit ticket NFT: `0xc9ab9faaa4517a31f410acbc605d57728ce315e0`
- Builders Day ticket NFT: `0x6035d75e829197b02136b7c8f54f48e33bde3c08`
- Base USDC: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Purple Prop 45 execution tx: `0x663fd09ec3d5caaf06b3e57dadc3683b855ab674043765a374dcbd3a6bc1e476`
- Purple Prop 46 execution tx: `0xc826bca4e9aa60120f5a2a9ab60bbf7b013d8933daa7e9e4997c2cb8d4d174d9`

The scripts answer:

- what contracts exist and what public read methods expose
- who received ticket NFTs at mint time
- whether ticket mint transactions included ETH value
- whether ticket mint transactions included Base USDC transfers
- which addresses received ETH or USDC in those transactions
- where the Purple DAO ETH execution transactions sent value
- current ETH and USDC balances for observed money-recipient addresses

## Run

```bash
npm install
npm run all
```

By default the repo uses public Base RPC endpoints:

- `BASE_RPC_URL=https://mainnet.base.org`
- `BASE_TRACE_RPC_URL=https://base.llamarpc.com`

You can override either env var. The scripts are read-only.

## Published Docs

- `docs/access-layer-report.md` is the narrative investigation about FarCon Rome, remote access, Clanker context, and the public information layer.
- `docs/money-proof-ledger.md` is the sourced money/proof ledger for ticket sales, crowdfund claims, Purple DAO grants, media sponsorship signals, prizes, partners, and accountability evidence.

## Script Output

- `data/raw/` keeps direct RPC-derived records.
- `data/derived/` keeps normalized summaries.
- `docs/report.md` is the human-readable current report.

## Caveats

Ticket ownership is public on-chain, but public reporting should avoid turning an attendee list into a doxxing artifact. This repo focuses on money recipients and aggregate ticket flow. Raw wallet-level data is kept reproducible for verification, not framed as a blame list.

RPC-only tracing has limits. ERC-20 transfers are visible from logs. Native ETH internal transfers require a trace endpoint; this repo uses `debug_traceTransaction` when available.
