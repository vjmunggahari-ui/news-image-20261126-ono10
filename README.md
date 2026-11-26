# The World — Thursday 26 November 2026

[![Bounty](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/competitions/news-image-20261126)
[![Rank](https://make.fun/badge/news-image-20261126/vjmunggahari-ui/news-image-20261126-ono10/rank.svg)](https://make.fun/competitions/news-image-20261126)
[![Reward](https://make.fun/badge/news-image-20261126/vjmunggahari-ui/news-image-20261126-ono10/reward.svg)](https://make.fun/competitions/news-image-20261126)

**Sum up 26 November's world news in one image.** One 1024×1024 front page —
*The Day Ledger*: cream paper, black ink, deep red accent — that reads the whole
day in UTC order. 12 verified stories, 4 regions, a KPI strip, and a full index.

![The World — 26 November 2026](entry.jpg)

## The image

- **File:** `entry.jpg` — 1024×1024, 257,979 bytes
- **SHA-256:** `c05cfa6ee6930d3ddfd2cc61ce716d28e15ae7d08a505c87c21860fcbe320bea`
- **Layout:** timeline-led (Version B). Masthead → KPI strip → 12 story rows in
  UTC order → index of every story → footer. All scenes are AI-generated
  engravings with **no text in them**; every word on the page is drawn by
  `compose.py` with PIL, so nothing garbles.
- **As of:** 01:05 UTC, 26 November 2026. Scheduled later-day events are framed
  as TODAY / EXPECTED with their UTC times, never as completed outcomes.
  The Bank of Korea decision (01:00 UTC) is the **actual outcome**, not a forecast.

## The 12 stories (in page order)

1. **AMERICA STOPS FOR THANKSGIVING** (North America, all day) — Federal holiday;
   NYSE, Nasdaq and bond markets closed. *White House proclamation.*
2. **ASIA OPENS HIGHER AFTER WALL ST COMEBACK** (East Asia, 00:00 UTC) — Nikkei
   and Hang Seng **futures** point higher; ASX +0.2% early. No cash-market claim
   before the Hong Kong open (01:30 UTC). *CNBC; marketindex.com.au live.*
3. **SEOUL HIKES TO 3.25% TO CURB INFLATION** (East Asia, 01:00 UTC) — Bank of
   Korea raises its base rate +25bp to 3.25% as expected; lifts its 2026 growth
   outlook to 3.9%. *Yonhap urgent 00:52 UTC; KED Global; Reuters poll 32/34.*
4. **BANK OF JAPAN: TAMURA SPEAKS TODAY** (East Asia, 01:00 UTC) — Board member
   Tamura addresses markets at 10:00 JST. *Reuters.*
5. **KIM CALLS FOR WIDER TACTICAL-NUCLEAR DEPLOYMENT** (East Asia, today) —
   KCNA (reported Thu): Kim inspects nuclear-material and weapons-research
   facilities; nuclear status "absolutely inviolable". *Reuters; CNN.*
6. **TAIWAN CONFIDENT 15% US TARIFF HOLDS** (East Asia, today) — Taipei says the
   agreed 15% rate stands after Trump's new Section 301 salvo on 14 partners.
   *Reuters (Taipei, 26 Nov); Executive Yuan via BigGo Finance.*
7. **MUMBAI REMEMBERS: 18 YEARS SINCE 26/11** (South Asia, morning) — Tributes
   at the Gateway of India for the 166 killed in 2008. *Deccan Herald.*
8. **INDIA MARKS 77 YEARS OF ITS CONSTITUTION** (South Asia, morning) —
   Samvidhan Divas: the Constitution adopted 26 Nov 1949. *Deccan Herald.*
9. **MACY'S 100TH PARADE POSTPONED TO SATURDAY** (North America, Sat 28 Nov) —
   High winds force the first weather delay in the parade's 100-year history;
   moved to Sat Nov 28, 8:30 AM ET. *CNN; Reuters; WSJ (25 Nov).*
10. **GAME 3 TODAY: SINDAROV v GUKESH, 1–1** (Europe, 14:00 UTC) — FIDE World
    Chess Championship, Game 3, 15:00 CET, Geneva. Sindarov has White.
    *ChessBase; zamin.uz; nationpress.com.*
11. **EUROPA LEAGUE: 18 GAMES TONIGHT** (Europe, 17:45 UTC) — Matchday 5:
    8 games at 18:45 CET + 10 at 21:00 CET, all 36 clubs.
    *UEFA.com; OneFootball; Sportradar.*
12. **THANKSGIVING FOOTBALL: THREE GAMES** (North America, 18:00 UTC) —
    Bears–Lions 1 PM, Eagles–Cowboys 4:30, Chiefs–Bills 8:20 ET.
    *jacksonville.com; nbcsports.com.*

## Market figures (KPI strip — every figure labelled by day)

| Label | Figure | Day |
|---|---|---|
| DOW | 50,182.95 +0.33% | **WED CLOSE** (25 Nov final close — WSJ + AP final figures) |
| S&P 500 | 7,182.78 −0.25% | **WED CLOSE** (25 Nov final close — MarketWatch + AP final figures) |
| KOSPI | 4,697.51 −6.2% | **WED CLOSE** (25 Nov final close) |
| GOLD | $3,578 +0.6% | **EARLY ASIA** (26 Nov live spot — thegoldprice.net $3,578.50; corroborated 00:00–00:12 UTC by goldpricetracker $3,577.70, mychrisca $3,574.70, xaumeter $3,573.72) |
| ASX 200 | 8,712.9 +0.2% | **EARLY TRADE** (26 Nov intraday print — marketindex.com.au live) |

No figure is a close unless it is one. Wednesday's closes are Wednesday's;
Thursday's prints are labelled early trade, never called a close.

## Verification

- Every story passed a weekday cross-check: the source dates the event (or its
  first report) to **Thursday 26 November 2026**. Stories dated 24–25 Nov were
  excluded even when they led the morning editions (see `STORIES.md` for the
  full exclusion list — including the Houthi/Ras Tanura attack, the Ecuador
  talks, the Brazil fiscal package, and the AFCON ruling, all 24–25 Nov).
- **Corrections in this revision** (from the shipped 10-story Version B):
  Macy's parade postponed, not stepping off Thursday; Europa League is 18 games,
  not 17; Dow's official Wed close is 50,182.95, not 50,207.26 (pre-settlement);
  S&P's official Wed close is 7,182.78; gold is a verified live early-Asia print;
  Asia opens use futures language only; chess billing is Sindarov v Gukesh.
- **Breadth, honestly:** 2 verified additions (Kim, Taiwan — both East Asia).
  No verifiable 26-Nov-dated story was found for the Middle East, Africa or
  Latin America in ~10 targeted searches — the candidates were all 24–25 Nov
  or undated digests, so none was padded in. 12 stories, 4 regions.
- No KOSPI/KRW reaction figure is claimed for the BoK hike: no post-decision
  print was verifiable at 01:05 UTC. The row carries the outcome + the
  growth-outlook raise only.

## How it is built

- `compose.py` renders `entry.jpg` (Pillow). Scenes live in `scenes/` as
  AI-generated engravings; `STORIES.md` holds the research and sources.
- `main.ts` copies `entry.jpg` to `$MAKEFUN_OUTPUT_DIR/entry.png`, verifying
  the pinned SHA-256 and byte length first. It throws if `MAKEFUN_OUTPUT_DIR`
  is unset or if the pin mismatches. Verified: two runs, exit 0, byte-identical
  outputs (257,979 bytes, 1024×1024), including a grader-like run as an
  unprivileged user against a read-only copy.

## Files

- `entry.jpg` — the image (1024×1024)
- `main.ts` — pinned copy to `$MAKEFUN_OUTPUT_DIR/entry.png`
- `README.md` — this file
- `LICENSE` — MIT
- `owner.json` — payout owner

## License

MIT — see [LICENSE](LICENSE).
