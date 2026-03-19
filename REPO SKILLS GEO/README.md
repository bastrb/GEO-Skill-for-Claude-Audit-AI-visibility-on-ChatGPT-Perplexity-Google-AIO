# 🔍 GEO Skill for Claude — by FOUND.

> Audit the AI visibility of any website in seconds using Claude.  
> Built by [FOUND.](https://found.so) — the GEO audit tool for the AI era.

---

## What is this ?

A complete **Generative Engine Optimization (GEO) skill** for Claude that lets you audit any website's visibility on ChatGPT, Perplexity, Google AIO, and other AI search engines.

In 2026, 50% of searches go through an AI.  
Most websites are invisible to these AI crawlers — and they don't know it.  
This skill tells you exactly why — and what to do about it.

---

## What it does

```
/geo audit <url>        → Full GEO audit — score 0-100 + detailed report
/geo quick <url>        → 60-second audit — score + 3 critical issues
/geo crawlers <url>     → Check which AI crawlers can read your site
/geo schema <url>       → Detect and generate missing structured data
/geo content <url>      → Analyze LLM citability of your content
/geo llmstxt <url>      → Generate a llms.txt file for your site
/geo duel <url1> <url2> → Compare GEO scores of two competing sites
/geo report             → Generate a PDF-ready audit report
```

---

## Scoring methodology

| Category | Weight |
|----------|--------|
| AI Citability | 25% |
| Brand Authority | 20% |
| Content & E-E-A-T | 20% |
| Technical & Crawl | 15% |
| Structured Data | 10% |
| Platform Visibility | 10% |

**Score interpretation :**
- 🔴 0-39 : Critical — invisible to AI search engines
- 🟡 40-59 : Warning — partial visibility
- 🔵 60-79 : Good — visible but improvable
- 🟢 80-100 : Excellent — fully optimized for AI

---

## AI Crawlers analyzed

| Platform | Crawler | Impact |
|----------|---------|--------|
| ChatGPT | GPTBot / OAI-SearchBot | Critical |
| Perplexity | PerplexityBot | Critical |
| Google AIO | GoogleBot-Extended | Critical |
| Claude / Anthropic | ClaudeBot | High |
| Bing Copilot | Bingbot + IndexNow | High |
| Meta AI | FacebookBot | Medium |
| Apple Intelligence | Applebot | Medium |

---

## Quick start

### 1. Add to your Claude project

Copy the content of `skills/geo-audit.md` into your Claude project instructions.

### 2. Run your first audit

```
/geo quick yoursite.com
```

### 3. Get the full report

```
/geo audit yoursite.com
/geo report
```

---

## File structure

```
geo-skill-found/
├── README.md
├── skills/
│   ├── geo-audit.md          ← Main audit skill
│   ├── geo-citability.md     ← LLM citability analyzer
│   ├── geo-crawlers.md       ← AI crawler checker
│   ├── geo-schema.md         ← Structured data generator
│   ├── geo-content.md        ← Content optimizer
│   └── geo-llmstxt.md        ← llms.txt generator
├── agents/
│   ├── geo-full-agent.md     ← Full autonomous GEO agent
│   └── geo-duel-agent.md     ← Competitor comparison agent
├── templates/
│   ├── llms-txt-template.md  ← llms.txt template
│   ├── schema-blog.json      ← JSON-LD for blogs
│   ├── schema-saas.json      ← JSON-LD for SaaS
│   └── schema-local.json     ← JSON-LD for local business
└── scripts/
    └── robots-checker.js     ← robots.txt AI crawler checker
```

---

## Why GEO matters in 2026

- AI-referred traffic converts **4.4x better** than organic traffic
- Gartner predicts **-25% traditional search volume** by 2026
- 77% of French websites block at least one AI crawler accidentally
- 91% have zero structured data readable by LLMs

---

## Built by FOUND.

**FOUND.** is the GEO audit SaaS for founders, CMOs and SEO agencies.  
Audit your AI visibility in 60 seconds. Get the exact plan to fix it.

🔗 [found.so](https://found.so) — coming soon  
🐦 Follow the build: [linkedin.com/in/your-profile](https://linkedin.com)

---

## License

MIT — free to use, modify and share.  
If this helps you, a ⭐ on the repo goes a long way.
