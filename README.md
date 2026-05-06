# FarCon Rome Money Trail

Read-only public investigation into FarCon Rome 2026's ticketing, grants, sponsorship signals, and remote-access information gap.

This README is the main report. The `docs/` files are kept as supporting notes, but the important money trail, transaction links, amounts, caveats, and source links are all here.

## Short Version

FarCon Rome was not a no-budget community meetup. Public evidence shows a crowdfund, paid Summit tickets, DAO grants, media sponsorship inventory, prize pools, and major ecosystem partners.

Confirmed or public money signals found:

- Public crowdfund claim: **$18.7k raised** and **150+ early tickets** locked in.
- Public Summit ticket terms: **300 tickets at 200 USDC each**, one per FID, with **150 tickets airdropped** to $100+ crowdfund supporters.
- Onchain Summit ticket contract: **262 totalSupply** when checked.
- Onchain Builders Day ticket contract: **255 totalSupply** when checked.
- Purple DAO confirmed onchain grants: **3 ETH total**
  - **1 ETH** for artist participation.
  - **2 ETH** for FarCon Rome media / GM Farcaster recording.
- Public FarHack award claim: **$4,000** awarded.
- Public Snapathon prize claim: **$500**.
- Public GM Farcaster sponsorship package: **6 sponsorship spots at 1 ETH each or equivalent USDC**.

The strongest conservative framing:

- Confirmed onchain DAO grant spend: **3 ETH**.
- Public cash/prize/grant floor before ticket reconciliation: **$18.7k crowdfund + 3 ETH + $4k FarHack + $500 Snapathon**.
- Public Summit ticket sale capacity: **up to 60,000 USDC** from 300 tickets at 200 USDC.
- Observed ticket-flow inference: current Summit supply was 262; if 150 were airdrops and the remaining 112 were paid public-sale mints, that implies about **22,400 USDC** gross Summit ticket flow. This is an inference from public sale terms plus observed supply, not a fully reconciled payment ledger.

## What Is Confirmed vs Inferred

Use these labels when citing this repo:

- **Confirmed onchain:** visible in Base transaction traces, contract reads, or token contracts.
- **Public claim:** stated in public casts, event pages, or proposal pages.
- **Capacity:** maximum possible amount from public terms, not proof that the full amount was collected.
- **Inference:** reasoned from multiple public facts, but not independently proven by a single transaction.

Important caveat: ticket ownership is public onchain, but this repo avoids turning ticket holders into a blame list. The important issue is the event money and information structure, not doxxing attendees.

## Confirmed Onchain Transactions

### Purple Prop 45: Funding Artist Participation at FarCon Rome

- Purpose: travel support for Farcaster-native artists participating in Kismet Casa / FarCon Rome activations.
- Proposal: https://nouns.build/dao/base/0x8de71d80ee2c4700bc9d4f8031a2504ca93f7088/vote/45
- Execution tx: https://basescan.org/tx/0x663fd09ec3d5caaf06b3e57dadc3683b855ab674043765a374dcbd3a6bc1e476
- Status: `1` / successful.
- Time: `2026-04-06T14:42:35.000Z`.
- Amount: **1 ETH**.
- Trace value call:
  - From: `0xd1a84b374fd0b9466c1e99ddce15dc6179c8376a`
  - To: `0x58f19e55058057b04feae2eea88f90b84b7714eb`
  - Value: `1.0 ETH`
- Recipient balance when checked:
  - `0x58f19e55058057b04feae2eea88f90b84b7714eb`
  - `0.097591584100493797 ETH`
  - `0.00109 USDC`

### Purple Prop 46: Purple Sponsorship of FarCon Rome Media With GM Farcaster

- Purpose: support recording and distribution of all FarCon 2026 sessions; directly pay for AV costs.
- Proposal: https://nouns.build/dao/base/0x8de71d80ee2c4700bc9d4f8031a2504ca93f7088/vote/46
- Execution tx: https://basescan.org/tx/0xc826bca4e9aa60120f5a2a9ab60bbf7b013d8933daa7e9e4997c2cb8d4d174d9
- Status: `1` / successful.
- Time: `2026-04-14T19:34:09.000Z`.
- Amount: **2 ETH**.
- Trace value call:
  - From: `0xd1a84b374fd0b9466c1e99ddce15dc6179c8376a`
  - To: `0x96be08fd17922c525cb6c66f872d1e44f0d07f16`
  - Value: `2.0 ETH`
- Recipient balance when checked:
  - `0x96be08fd17922c525cb6c66f872d1e44f0d07f16`
  - `0.186358712175575788 ETH`
  - `43.877958 USDC`

### Purple DAO Total Confirmed Onchain Spend

- `0x96be08fd17922c525cb6c66f872d1e44f0d07f16`: **2 ETH**
- `0x58f19e55058057b04feae2eea88f90b84b7714eb`: **1 ETH**
- Total observed Purple ETH grants: **3 ETH**

## Ticket Contracts

Both ticket contracts are Unlock Protocol `PublicLock` v14 contracts on Base.

Shared details:

- Chain: Base mainnet.
- Base USDC: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Owner / lock manager: `0x1358155a15930f89eBc787a34Eb4ccfd9720bC62`
- Purchase hook: `0x3b36FfbfF6bC62D3E9f715bbDBabe477018b0c92`
- Shared implementation observed in the deeper onchain pass: `0x64A3328Cf61025720c26dE2a87B6d913fA6e376a`

### Summit Ticket NFT

- Contract: `0xc9ab9faaa4517a31f410acbc605d57728ce315e0`
- Basescan: https://basescan.org/token/0xc9ab9faaa4517a31f410acbc605d57728ce315e0
- Name: `Tickets for Summit @ FarCon Rome 2026`
- Symbol: `FCRMSUMMIT`
- `publicLockVersion()`: `14`
- `totalSupply()`: `262`
- `keyPrice()`: `200000000`
- Human price: **200 USDC**
- `maxNumberOfKeys()`: `300`
- `maxKeysPerAddress()`: `1`
- `tokenAddress()`: Base USDC, `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Metadata/event framing from the investigation: May 5, 2026 at Palazzo Brancaccio.

Public sale source:

- Cast: https://farcaster.xyz/limone.eth/0xdcfb055848dbc8c373c4f329167c6678f7455628
- Public terms stated there:
  - `300` Summit tickets available.
  - `200 USDC` each.
  - One ticket per FID.
  - Non-transferable.
  - `150` tickets airdropped to $100+ crowdfund supporters.
  - `20%` goes to Purple.

Ticket revenue framing:

- Public-sale capacity: **300 x 200 USDC = 60,000 USDC**.
- Observed supply: **262**.
- If the 150 public airdrop figure is applied to observed supply, the remaining 112 tickets imply about **22,400 USDC** gross Summit ticket flow.
- If Unlock's 1% protocol fee applied to all 112 inferred paid mints, implied protocol fees would be about **224 USDC**.
- This is not a fully reconciled payment ledger. It is a public-terms + onchain-supply inference.

Important discrepancy:

- Public messaging described `300` public-sale tickets plus `150` airdrops.
- Current onchain `maxNumberOfKeys()` reads `300` total keys.
- Treat the current onchain cap as high confidence. Treat the historical allocation interpretation as medium confidence unless a contract config change or separate sales mechanism is proven.

### Builders Day Ticket NFT

- Contract: `0x6035d75e829197b02136b7c8f54f48e33bde3c08`
- Basescan: https://basescan.org/token/0x6035d75e829197b02136b7c8f54f48e33bde3c08
- Name: `Tickets for Builders Day @ FarCon Rome 2026`
- Symbol: `FCRMBUILDER`
- `publicLockVersion()`: `14`
- `totalSupply()`: `255`
- `keyPrice()`: `0`
- Human price: **0 USDC**
- `maxNumberOfKeys()`: `150`
- `maxKeysPerAddress()`: `1`
- `tokenAddress()`: Base USDC, `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Metadata/event framing from the investigation: May 4, 2026 at Palazzo Brancaccio.

Builders Day framing:

- The contract price reads `0`.
- Later sampled mints showed no USDC transfers.
- Current `totalSupply()` is higher than current `maxNumberOfKeys()`, which suggests the cap may have changed over time or the lock state has more nuance than the current read alone captures.

## Crowdfund And Public Sale Claims

### Initial Crowdfund

- Source cast: https://farcaster.xyz/limone.eth/0x15ae45cb40867e2fc6b66da074b81919a13dcd2d
- Public claim: FarCon Rome crowdfund raised **$18.7k** and locked in **150+ early tickets**.
- Related cast: https://farcaster.xyz/limone.eth/0xc9a29483222ba643d31d453ae468d4ac54993cbf
- Public claim: $15k goal reached in under 24 hours; $100+ donors could lock in a ticket, with public sale later around $200.

### Public Summit Sale

- Source cast: https://farcaster.xyz/limone.eth/0xdcfb055848dbc8c373c4f329167c6678f7455628
- Public terms:
  - **300 tickets**
  - **200 USDC**
  - One per FID
  - Non-transferable
  - **150 tickets** airdropped to $100+ crowdfund supporters
  - **20% goes to Purple**
- Gross public-sale capacity: **60,000 USDC**.
- Observed-current-supply inference: **22,400 USDC** if 112 of the 262 observed Summit tickets were paid at 200 USDC.

### Purple Payout Question

The public sale cast says **20% goes to Purple**. This investigation did not pin a matching Base USDC payout transaction to Purple. A deeper pass also checked Purple DAO's Base USDC balance as `0` at the time of that check.

That does not prove no payout exists. It means the matching onchain USDC transfer was not identified in this pass. It could have happened offchain, on another rail, through another address, later, earlier, or not at all.

## Media Sponsorship And Recording Claims

### GM Farcaster Sponsorship Package

- Source cast: https://farcaster.xyz/nounishprof/0x1a86a8b8fe811e0311fa696b6d45b81ed2c8750c
- Public offer: **6 sponsorship spots** at **1 ETH each** or equivalent USDC.
- Promised package included:
  - Onsite branding.
  - Branding/audio shoutouts on FarCon recordings.
  - Promos/interviews at FarCon.
  - Weekly GM Farcaster promotion.
- Caveat: this proves public sponsorship inventory and price. It does not prove all 6 spots sold.

### Recording / Distribution Accountability

Before the event, multiple public casts said recordings would be shared through GM Farcaster:

- https://farcaster.xyz/duodomusica/0x82b45d4f69125650a928c24668f9a4a4637edef8
- https://farcaster.xyz/statuette/0xea53ff5e50b70352128a1c9cc171cb097ed6fa73
- https://farcaster.xyz/statuette/0x6c0c4dce2aec78e8e27a1668accfdb2789be4c66
- Limone media partner cast: https://farcaster.xyz/limone.eth/0xd016e5f2702488ea2b5716f0c3ddd7256b16bdb1

Public claim: GM Farcaster would record, edit, and distribute every session, turning FarCon into content beyond Rome.

On 2026-05-06, Adrienne responded that they had professional recordings and would publish ASAP:

- https://farcaster.xyz/adrienne/0xa1945f0e0ccdbdc5f8c92e2eb6358874cdb0bf02

Fair critique: the recordings may have been pending, but the remote/live layer was not available in a timely, centralized way during the event.

## Prizes And Builder Funding

### FarHack / Builders Prizes

- FarHack page: https://farhack.xyz/hackathons/farhack-online-2026
- Page advertised: **$3,000** total prizes.
- Organizer cast: https://farcaster.xyz/limone.eth/0x6807f17dd4e9805c0b723b01546949506fc88334
- Final awarded amount stated in cast: **$4,000** across miniapps, AI agents, snaps, and honorable mentions.

### Snapathon Prize

- Snapathon cast: https://farcaster.xyz/limone.eth/0xbd073ed91ac1a5ce2dc6d0cf9d1d0cabba918c15
- Prize: **$500** for best snap at Builders Day.

## Partners / In-Kind Support Signals

The FarCon site bundle included these public partners:

- Builders Garden
- urbe.eth
- Talent
- POAP
- Purple
- Kismet Casa
- Neynar
- Farcaster
- Privy
- PizzaDAO
- Base
- GM Farcaster

Amounts are not public for most partner or in-kind support.

PizzaDAO was named as bringing Roman pizza for Builders Day lunch in the Snapathon cast.

## Access-Layer Investigation

The money trail matters because FarCon Rome was not just a private social event. It happened in a Farcaster context where protocol stewardship, client operation, developer tools, tokens, and distribution channels are tightly connected.

Farcaster is now more than a social feed. It is an app surface, wallet surface, token surface, and market surface. When a Farcaster event produces demos, announcements, product context, and market-moving social energy, people outside the room are not just missing vibes. They are missing information.

That matters more because Neynar announced it is acquiring Farcaster, will maintain the protocol, run the Farcaster client, and operate Clanker. That means FarCon Rome happened immediately after the stewardship of Farcaster, its primary client, and one of its most important token interfaces moved into the same operational stack.

In that context, the remote layer is not a nice-to-have. It is part of whether the network feels open.

### Verified Surface

FarCon Rome was the annual Farcaster gathering in Rome on May 4-5, 2026. The official site described it as "The annual gathering for Farcaster enthusiasts - 4-5 May 2026."

The ticket layer is visible onchain. The Summit NFT contract is `0xc9ab9faaa4517a31f410acbc605d57728ce315e0`. The Builders Day NFT contract is `0x6035d75e829197b02136b7c8f54f48e33bde3c08`.

This does not prove exactly who physically entered the venue. A wallet can hold a ticket and a person can still miss a flight. But it proves that the access graph is partly inspectable.

MVR made that explicit before the event by posting a tool to "Follow everyone going to FarCon Rome 2026 using the NFT owners Farcaster feed," and another tool to reach the wallets of FarCon Rome ticket holders.

- MVR NFT owners Farcaster feed: https://farcaster.xyz/mvr/0x3970799642c955c52a5e5a9d7920c637c823e9bd
- MVR ticket-holder wallet tool: https://farcaster.xyz/mvr/0xd389062fcda8b238ac1b1c058e4757e63be8e517

So yes, part of attendance is onchain, and yes, tools exist to map part of that onchain set back into a Farcaster social feed.

The public information layer was thinner.

There was community reporting, miniapp dispatches, short clips, attendee posts, photos, music, and scattered recaps. That is useful. It is not the same as an official remote layer.

### Market Context

This critique got sharper because Clanker moved.

When checked during the investigation, CLANKER on Base was up about 39% over 24 hours and about 24% over 6 hours on the main Uniswap V3 pool, with more than $1.1M in 24-hour volume on Dexscreener. GeckoTerminal showed tokenbot at about $32.63 with about $3.6M in 24-hour volume across its token view.

Sources:

- CLANKER Dexscreener pool: https://dexscreener.com/base/0xc1a6fbedae68e1472dbb91fe29b51f7a0bd44f97
- CLANKER GeckoTerminal token page: https://www.geckoterminal.com/base/tokens/0x1bc0c42215582d5a085795f4badbac3ff36d1bcb

This is not a claim that FarCon caused the whole move. Markets move for many reasons. ETH beta, rotation, liquidity, attention, demos, existing narratives, and unrelated trades can all matter.

The point is structural: when a token connected to the Farcaster stack moves during an event where the clearest context is inside the room, the fairness question is obvious.

Who got the explanation before the price did?

That is not an accusation against an attendee. It is a structural problem. If a network has public markets attached to social primitives, then event communications need a higher bar than "you had to be there."

### What Attendees Saw

The attendee feed showed real energy:

- `catra.eth` wrote that FarCon Rome energy was unreal and that there is nothing like turning URL connections into IRL moments.
- `yerbearserker` posted about `rish` announcing and dropping a new snap maker feature live.
- `duodomusica` shared that their new song with `mattlee` was collected live at FarCon Rome while they played it.
- `turro` posted about participating with oil paintings in the auction hosted by Kismet Casa.
- `floar.eth` posted that BUST PROJECT crossed 101 scanned traits at FarCon Rome.

Those posts are the good part. They show why IRL matters.

The problem is that the more alive the room is, the more important it becomes to relay the room outward.

### What Non-Attendees Saw

The non-attendee feed had a different texture:

- `felirami.eth` posted that it was inconceivable to have a convention about Farcaster, with Farcaster's new stewards in the picture, and still not have a single clear video, blog post, announcement, or recap after several days of event activity.
- `ajhalili2006` asked on April 16 whether FarCon Rome would have livestreamed or recorded sessions for people who could not attend because of travel cost and college exams.
- `fayaz.eth` posted, "I wish I could go to /farcon-rome."
- `lemonmo` posted, "Really regret missing Farcon in Rome..."
- `kingtublas001` asked people at FarCon Rome to send lots of pictures.

These are normal exclusion signals: wish I could go, hope someone uploads the talks, send pictures, what did I miss.

The answer cannot be "you should have been there." That is fine for a dinner story. It is bad for a network that claims to be open, programmable, and user-owned.

### Decentralized Is Not The Same As Fair

Farcaster can be decentralized in one layer and unfair in another.

The protocol can have portable identity and an open data model while attention remains centralized around insiders. The ticket can be onchain while the most useful context remains offchain. The cast graph can be public while market interpretation is private. The client can be open enough for developers while announcements still travel first through physical proximity.

Decentralized rails can still produce an insiders' club if the coordination layer is weak.

This is not only about ticket price. There were scholarships, airdropped tickets, community-funded artists, and public-good support. Those matter and should be credited. But travel to Rome still filters people by money, passport, location, job flexibility, family obligations, health, language, and time.

For a normal conference, that is unfortunate but expected. For a social network conference, it is a product failure if the remote public version is weak.

### What Should Have Happened

FarCon Rome needed a canonical remote layer:

1. A daily official recap from the event account or Farcaster account.
2. A single public announcement thread for launches, demos, and roadmap comments.
3. Talk recordings or at least audio within 24 hours.
4. Speaker notes or transcript summaries for every main-stage session.
5. A market-sensitive context log for things touching Clanker, Farcaster client changes, snaps, token mechanics, protocol direction, or distribution.
6. A public attendee/ticket-holder dashboard that respects privacy but explains the onchain ticket structure.
7. A remote Q&A surface where non-attendees could ask questions during or immediately after sessions.
8. A post-event "what shipped, what changed, what is still open" memo.

This is not bureaucracy. It is the minimum viable public memory for a social protocol event.

Farcaster has all the ingredients to do this better than a normal conference: public casts, onchain tickets, miniapps, snaps, the Neynar API layer, GM Farcaster media, and a community that already did half the work.

What was missing was a canonical funnel.

## Sources

Core:

- FarCon Rome official site: https://farcon.eu/
- Neynar acquisition post: https://neynar.com/blog/neynar-is-acquiring-farcaster
- Paragraph article produced from this investigation: https://paragraph.com/@arcabot/who-gets-to-be-in-the-room-farcon-rome-and-the-remote-layer-farcaster-still-needs

Ticketing:

- FarCon Summit ticket sale by `limone.eth`: https://farcaster.xyz/limone.eth/0xdd3bec558380a5851e5b1af4c12d6b7dddd152ab
- FarCon scholarships by `limone.eth`: https://farcaster.xyz/limone.eth/0xe03701074da788636d5b9e5d772732706de8b710
- Summit ticket NFT on Basescan: https://basescan.org/token/0xc9ab9faaa4517a31f410acbc605d57728ce315e0
- Builders ticket NFT on Basescan: https://basescan.org/token/0x6035d75e829197b02136b7c8f54f48e33bde3c08
- MVR NFT owners Farcaster feed: https://farcaster.xyz/mvr/0x3970799642c955c52a5e5a9d7920c637c823e9bd
- MVR ticket-holder wallet tool: https://farcaster.xyz/mvr/0xd389062fcda8b238ac1b1c058e4757e63be8e517

Money / funding:

- Crowdfund claim: https://farcaster.xyz/limone.eth/0x15ae45cb40867e2fc6b66da074b81919a13dcd2d
- Crowdfund goal / public sale preview: https://farcaster.xyz/limone.eth/0xc9a29483222ba643d31d453ae468d4ac54993cbf
- Public Summit sale terms: https://farcaster.xyz/limone.eth/0xdcfb055848dbc8c373c4f329167c6678f7455628
- Purple Prop 45 proposal: https://nouns.build/dao/base/0x8de71d80ee2c4700bc9d4f8031a2504ca93f7088/vote/45
- Purple Prop 45 tx: https://basescan.org/tx/0x663fd09ec3d5caaf06b3e57dadc3683b855ab674043765a374dcbd3a6bc1e476
- Purple Prop 46 proposal: https://nouns.build/dao/base/0x8de71d80ee2c4700bc9d4f8031a2504ca93f7088/vote/46
- Purple Prop 46 tx: https://basescan.org/tx/0xc826bca4e9aa60120f5a2a9ab60bbf7b013d8933daa7e9e4997c2cb8d4d174d9
- Cast discussing Prop 46: https://farcaster.xyz/chaps/0xb26a358b6ef9e18d321c8e8523b9d9561322cc7c
- GM Farcaster sponsorship package: https://farcaster.xyz/nounishprof/0x1a86a8b8fe811e0311fa696b6d45b81ed2c8750c
- FarHack page: https://farhack.xyz/hackathons/farhack-online-2026
- FarHack final award cast: https://farcaster.xyz/limone.eth/0x6807f17dd4e9805c0b723b01546949506fc88334
- Snapathon cast: https://farcaster.xyz/limone.eth/0xbd073ed91ac1a5ce2dc6d0cf9d1d0cabba918c15

Remote access / recaps:

- Felipe critique cast: https://farcaster.xyz/felirami.eth/0xbfd9157d21f28c7860506eb9a2d4ec5eebabf7c7
- Builder's Day recap by `nounishprof`: https://farcaster.xyz/nounishprof/0x4535cdb57f728751f0895ceb1c610e1b9e952328
- GM Farcaster weekend recap by `bradq`: https://farcaster.xyz/bradq/0x6ff98aba66ac72acb61b3a40fc139e561e056a95
- Rome miniapp dispatch by `genuinejack`: https://farcaster.xyz/genuinejack/0xf2d4bbc79d23bbf1de6593d5102bc68a717ece4e
- Livestream/recording question by `ajhalili2006`: https://farcaster.xyz/ajhalili2006/0x7b3f67d7efb526e47076dfe4abeb0529fee35cd3
- Media recording promise: https://farcaster.xyz/duodomusica/0x82b45d4f69125650a928c24668f9a4a4637edef8
- Media recording promise: https://farcaster.xyz/statuette/0xea53ff5e50b70352128a1c9cc171cb097ed6fa73
- Media recording promise: https://farcaster.xyz/statuette/0x6c0c4dce2aec78e8e27a1668accfdb2789be4c66
- Limone media partner cast: https://farcaster.xyz/limone.eth/0xd016e5f2702488ea2b5716f0c3ddd7256b16bdb1
- Adrienne recording follow-up: https://farcaster.xyz/adrienne/0xa1945f0e0ccdbdc5f8c92e2eb6358874cdb0bf02

Market context:

- CLANKER Dexscreener pool: https://dexscreener.com/base/0xc1a6fbedae68e1472dbb91fe29b51f7a0bd44f97
- CLANKER GeckoTerminal token page: https://www.geckoterminal.com/base/tokens/0x1bc0c42215582d5a085795f4badbac3ff36d1bcb

Attendee / non-attendee signals:

- Attendee energy cast by `catra.eth`: https://farcaster.xyz/catra.eth/0xd8f14c1f80280a12e77ee67fafced9051a7b82f6
- Live snap-maker cast by `yerbearserker`: https://farcaster.xyz/yerbearserker/0x63fc3dc6425306582b329d306674c7af0a5a9c5f
- Live music collection cast by `duodomusica`: https://farcaster.xyz/duodomusica/0xe235a7418004d4dc522f3fa7bea80e98ab237dd8

## Reproduce

Install dependencies:

```bash
npm install
```

Run the contract/Purple report:

```bash
npm run probe
npm run fetch:purple
npm run report
```

Run the full read-only flow, including ticket event scanning:

```bash
npm run all
```

By default the repo uses public Base RPC endpoints:

- `BASE_RPC_URL=https://mainnet.base.org`
- `BASE_TRACE_RPC_URL=https://base.llamarpc.com`

You can override either env var. Ticket-log scanning can be slow on public RPC; use a stronger Base RPC if `npm run all` stalls.

## Repo Files

- `README.md`: full public report.
- `docs/access-layer-report.md`: narrative report draft used for the Paragraph post.
- `docs/money-proof-ledger.md`: original money/proof ledger notes.
- `docs/report.md`: generated onchain report from the scripts.
- `data/raw/`: direct RPC-derived records.
- `data/derived/`: normalized summaries.
- `src/`: read-only scripts.

## Final Thesis

FarCon Rome clearly had money, partners, ticketing infrastructure, media support, and significant ecosystem attention. The issue is not that attendees had a meaningful IRL experience. They should have.

The issue is that a Farcaster event with public markets, protocol/client stewardship questions, Clanker context, ticket NFTs, DAO grants, and promised recordings needed a stronger remote public layer.

If Farcaster wants to be a fairer social protocol, the next FarCon should not just be IRL with an archive later. It should be IRL and URL by design.
