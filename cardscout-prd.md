# CardScout - Product Requirements Document
**Version:** 1.0  
**Author:** Sash  
**Last Updated:** December 10, 2025

---

## 1. Executive Summary

CardScout is a sports card arbitrage identification tool that helps individual card flippers identify profitable grading opportunities. The tool analyzes the price differential between raw (ungraded) and graded cards, factoring in grading costs and grade probability to surface actionable ROI opportunities.

**Primary Value Proposition:** Save hours of manual research by instantly identifying which cards in your collection are worth grading, and discover trending opportunities in the market.

---

## 2. Target User

**Persona:** The Side-Hustle Flipper

- Individual collectors who buy raw cards and flip them after grading
- Typically manages 50-500 cards at a time
- Active on eBay, card shows, and Facebook groups
- Makes grading decisions based on gut feel or manual eBay research
- Time-constrained; wants quick, data-driven answers

**User Goals:**
- Know instantly if a raw card is worth submitting for grading
- Discover cards trending upward that have strong arbitrage potential
- Avoid costly grading mistakes (submitting cards with poor ROI)

---

## 3. Core Features

### 3.1 Card Lookup & Arbitrage Calculator (V1 Priority: HIGH)

**Description:** User inputs a card and receives an instant arbitrage analysis.

**Input Methods:**
1. **Manual Search** - Text search by player, year, set, card number
2. **Card Scanner** - Camera-based card recognition (mobile/webcam)
3. **Bulk CSV Upload** - Import inventory list for batch analysis

**Output - Arbitrage Analysis:**

| Field | Description |
|-------|-------------|
| Card Identity | Player, Year, Set, Card #, Variant |
| Raw Market Price | Current avg sold price for ungraded |
| Graded Prices | PSA 10/9/8, BGS 10/9.5/9, SGC 10/9 |
| Grading Cost | Estimated cost per grading tier |
| Grade Distribution | % likelihood of 10, 9, 8 based on pop data |
| Expected Value | Weighted avg based on grade probability |
| Net ROI | (Expected Value - Raw Price - Grading Cost) |
| ROI % | Net ROI as percentage of investment |
| Verdict | "Strong Buy" / "Marginal" / "Pass" |

**Filtering/Thresholds:**
- Default minimum: 30% ROI OR $100 net profit
- User-adjustable via slider/toggle
- Option to filter by grading company preference

---

### 3.2 Opportunity Feed (V1 Priority: MEDIUM)

**Description:** Curated feed of cards meeting arbitrage thresholds, sorted by ROI potential.

**Feed Filters:**
- Sport (Baseball, Basketball, Football, Hockey, Soccer, etc.)
- Era (Modern 2015+, Vintage pre-2015)
- Grading company (PSA, BGS, SGC)
- Minimum ROI threshold
- Price range (raw card cost)

**Card Display:**
- Card thumbnail/image
- Player name, year, set
- Raw price vs graded price spread
- Estimated ROI
- Quick-action: "Add to Watchlist" / "View Details"

---

### 3.3 Grade Probability Engine (V1 Priority: HIGH)

**Description:** Uses population report data to estimate grade distribution likelihood.

**Logic:**
1. Pull PSA/BGS/SGC pop counts for the specific card
2. Calculate distribution: (# of PSA 10s) / (Total graded) = % chance of 10
3. Apply to ROI calculation as weighted expected value

**Example:**
```
Card: 2020 Topps Chrome Luis Robert #60
PSA Pop: 10,000 total graded
  - PSA 10: 4,000 (40%)
  - PSA 9: 4,500 (45%)
  - PSA 8: 1,500 (15%)

Graded Prices:
  - PSA 10: $300
  - PSA 9: $80
  - PSA 8: $40

Expected Value: (0.40 × $300) + (0.45 × $80) + (0.15 × $40) = $162

Raw Price: $50
Grading Cost: $25
Net ROI: $162 - $50 - $25 = $87 (116% ROI)
```

**Data Sources:**
- PSA Public API (pop reports)
- BGS/SGC: TBD (may require scraping or third-party)

---

### 3.4 Collection/Watchlist (V1 Priority: LOW)

**Description:** Save cards for tracking and batch analysis.

**Features:**
- Add cards to personal collection
- Track total potential ROI across collection
- Export to CSV

---

## 4. V2 Features (Future Roadmap)

### 4.1 Trending & Momentum Alerts

**Description:** Surface cards with upward price trajectory AND strong arbitrage.

**Logic:**
- 30-day price increase threshold (e.g., >15%)
- Sales velocity increase (more transactions than prior period)
- Combined with existing arbitrage threshold

**Output:**
- "Hot Cards" feed with momentum indicators
- Price trend charts (30/60/90 day)

### 4.2 Push Notifications / Email Alerts

- Alert when a watched card hits user's ROI threshold
- Daily digest of top opportunities

### 4.3 Paid Features (Monetization)

- Unlimited bulk uploads (free tier: 50 cards/month)
- Advanced filters and sorting
- API access for power users
- Ad-free experience

---

## 5. Technical Architecture

### 5.1 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js (React) |
| Styling | Tailwind CSS |
| Hosting | Vercel |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| File Storage | Supabase Storage (for CSV uploads) |
| Card Recognition | TBD (Ximilar API or CollX SDK) |

### 5.2 External APIs

| API | Purpose | Priority |
|-----|---------|----------|
| CardHedger | Historical prices, raw/graded values | P0 (Critical) |
| PSA Public API | Population reports, cert verification | P0 (Critical) |
| BGS/SGC Pop Data | Grade distribution for non-PSA | P1 (V1.1) |
| Ximilar or CollX | Card image recognition/scanner | P1 (V1.1) |

### 5.3 Data Flow

```
User Input (search/scan/CSV)
        ↓
Card Identification (match to database)
        ↓
┌───────────────────────────────────────┐
│  Parallel API Calls                   │
│  ├── CardHedger: Get raw/graded prices│
│  └── PSA API: Get pop report          │
└───────────────────────────────────────┘
        ↓
ROI Calculation Engine
        ↓
Display Results + Verdict
```

### 5.4 Database Schema (Supabase)

**users**
- id (uuid, PK)
- email
- created_at
- settings (jsonb) - thresholds, preferences

**watchlist**
- id (uuid, PK)
- user_id (FK)
- card_identifier (string)
- card_data (jsonb) - cached card info
- added_at

**searches** (for analytics)
- id (uuid, PK)
- user_id (FK, nullable for anon)
- query (string)
- results_count
- searched_at

**price_cache** (reduce API calls)
- card_identifier (PK)
- raw_price
- psa_10_price
- psa_9_price
- psa_8_price
- bgs_10_price
- bgs_95_price
- sgc_10_price
- pop_data (jsonb)
- fetched_at
- expires_at (TTL: 24 hours)

---

## 6. User Interface

### 6.1 Pages

| Page | Description |
|------|-------------|
| `/` | Home - Search bar + featured opportunities |
| `/search` | Search results with arbitrage analysis |
| `/card/[id]` | Card detail with full breakdown |
| `/opportunities` | Filterable feed of all opportunities |
| `/watchlist` | User's saved cards |
| `/upload` | Bulk CSV upload interface |
| `/settings` | User preferences (thresholds, grading co.) |

### 6.2 Key UI Components

**Arbitrage Card (Result Tile)**
```
┌─────────────────────────────────────────┐
│ [IMG]  2020 Topps Chrome Luis Robert    │
│        #60 Base                         │
│                                         │
│  Raw: $50    →    PSA 10: $300          │
│                                         │
│  Expected Value: $162                   │
│  ROI: $87 (116%)  ███████████░░ Strong  │
│                                         │
│  [View Details]  [+ Watchlist]          │
└─────────────────────────────────────────┘
```

**ROI Breakdown (Detail View)**
- Grade probability donut chart
- Price comparison table (raw vs each grade)
- Grading cost selector (Economy/Regular/Express)
- Net profit at each grade scenario

---

## 7. MVP Scope (V1.0)

### In Scope
- [x] Manual card search
- [x] Arbitrage calculation with ROI
- [x] PSA/BGS/SGC price comparison
- [x] Grade probability via PSA pop data
- [x] Opportunity feed with filters
- [x] Basic watchlist
- [x] User accounts (Supabase Auth)
- [x] Mobile-responsive design

### Out of Scope (V1)
- [ ] Card scanner (camera recognition)
- [ ] Bulk CSV upload
- [ ] Trending/momentum alerts
- [ ] Push notifications
- [ ] Paid tiers
- [ ] BGS/SGC pop data (use PSA as proxy initially)

---

## 8. Success Metrics

| Metric | Target (90 days post-launch) |
|--------|------------------------------|
| Registered Users | 500 |
| Daily Active Users | 100 |
| Searches per User | 5/session |
| Watchlist Additions | 2,000 total |
| User Retention (D7) | 30% |

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| CardHedger API rate limits | Medium | High | Implement aggressive caching (24hr TTL) |
| PSA API daily limit (100 free) | High | Medium | Cache pop data; upgrade to paid if needed |
| Inaccurate grade probability | Medium | Medium | Caveat as "estimate"; let users adjust |
| Card matching errors | Medium | Low | Require user confirmation on search match |

---

## 10. Timeline Estimate

| Phase | Duration | Deliverable |
|-------|----------|-------------|
| Setup & Auth | 3 days | Vercel + Supabase + basic auth |
| API Integration | 5 days | CardHedger + PSA wired up |
| ROI Engine | 3 days | Core calculation logic |
| Search UI | 4 days | Search + results display |
| Opportunity Feed | 3 days | Filterable card feed |
| Watchlist | 2 days | Save/remove functionality |
| Polish & Testing | 3 days | Bug fixes, mobile QA |
| **Total** | **~3-4 weeks** | MVP Launch |

---

## 11. Open Questions

1. **CardHedger API limits:** Need to confirm rate limits and whether $49/month tier is sufficient for expected volume.

2. **BGS/SGC pop data:** No public API exists. Options: use PSA as proxy, scrape Beckett, or skip for V1.

3. **Card scanner:** Ximilar charges per API call. Defer to V1.1 or find alternative?

4. **Grading cost source:** Hardcode current PSA/BGS/SGC pricing tiers, or pull dynamically?

---

## 12. Appendix

### A. Grading Cost Reference (as of Dec 2025)

| Service | Tier | Price | Turnaround |
|---------|------|-------|------------|
| PSA | Value | $25 | 60+ days |
| PSA | Regular | $75 | 30 days |
| PSA | Express | $150 | 10 days |
| BGS | Standard | $30 | 60+ days |
| BGS | Expedite | $100 | 15 days |
| SGC | Regular | $25 | 45 days |

### B. CardHedger API Endpoints (Expected)

- `GET /cards/search?q={query}` - Search cards
- `GET /cards/{id}/prices` - Get price history
- `GET /cards/{id}/sales` - Get recent sales

### C. PSA API Endpoints

- `GET /cert/GetByCertNumber/{certNo}` - Verify cert
- Population data: May need to scrape or use Card Ladder partnership

---

*End of Document*
