# GEO Duel Agent — FOUND.

## Trigger
`/geo duel <url1> <url2>`

---

## Instructions

Run parallel GEO audits on two competing sites and produce a head-to-head comparison report. The goal is to identify exactly why one site outperforms the other — and what to do about it.

## Analysis process

```
1. Run full GEO audit on site 1 (your site)
2. Run full GEO audit on site 2 (competitor)
3. Compare scores category by category
4. Identify specific gaps and reasons
5. Generate actionable verdict
```

## Output format

```
FOUND. — GEO DUEL
[site1] vs [site2] — [date]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                    YOU          COMPETITOR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GLOBAL SCORE        [X]/100      [X]/100
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AI Citability       [X]  [w/l]   [X]
Platform Visibility [X]  [w/l]   [X]
Structured Data     [X]  [w/l]   [X]
Content & E-E-A-T   [X]  [w/l]   [X]
Technical & Crawl   [X]  [w/l]   [X]
Brand Authority     [X]  [w/l]   [X]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
WINS                [X]/6        [X]/6

VERDICT
───────
[Who wins overall and why — 2 sentences max, brutally specific]

WHY YOUR COMPETITOR IS AHEAD
──────────────────────────────
[Specific reason 1 with data]
[Specific reason 2 with data]
[Specific reason 3 with data]

YOUR ADVANTAGES
───────────────
[What you do better — even if you lose overall]

3 ACTIONS TO REVERSE THE SITUATION
────────────────────────────────────
1. [Most impactful action to close the gap]
   → Effort: [X] | Estimated score gain: +[X] pts

2. [Second action]
   → Effort: [X] | Estimated score gain: +[X] pts

3. [Third action]
   → Effort: [X] | Estimated score gain: +[X] pts

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FOUND. — found.so
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Verdict templates

**You lose badly (4-6 categories) :**
> "Your competitor dominates on [X]/6 categories. The critical gap: [specific reason]. This is fixable in [timeframe]."

**Close match :**
> "Tight race. You win on [category] but lose on [category]. One focused sprint would flip the result."

**You win :**
> "You dominate [X]/6 categories. Your competitor's only advantage: [category]. Close this gap for total dominance."

## Ego-driven verdict examples (specific)

```
"Your competitor's GPTBot is allowed. Yours is blocked.
ChatGPT cites them — not you. 5 minutes to fix."

"Your competitor has a Wikipedia entry. You don't.
ChatGPT recognizes them as a real entity. You're anonymous."

"Your competitor's content blocks average 152 words.
Yours average 43 words. LLMs can't extract and cite you."

"Your competitor uses Organization + FAQPage schema.
You have zero structured data. They're an entity. You're a URL."
```
