# GEO Crawlers Skill — FOUND.

## Trigger
`/geo crawlers <url>`

---

## Instructions

Analyze the robots.txt of the given URL and determine which AI crawlers are allowed, blocked, or undeclared.

## The 7 AI crawlers to check

```
ChatGPT Search  : GPTBot, OAI-SearchBot
Perplexity      : PerplexityBot
Google AIO      : GoogleBot-Extended
Claude          : ClaudeBot
Bing Copilot    : Bingbot (+ IndexNow check)
Meta AI         : FacebookBot
Apple AI        : Applebot
```

## Status definitions

```
✅ ALLOWED    : Explicitly allowed in robots.txt
❌ BLOCKED    : Disallow: / applies to this bot
⚠️ UNDECLARED : Bot not mentioned — behavior uncertain
```

## Parsing logic

```
1. Find User-agent: [botname] specific block
   → If Disallow: / → BLOCKED
   → If Allow: / → ALLOWED

2. Find User-agent: * wildcard block
   → If Disallow: / and bot not mentioned → BLOCKED (assumed)
   → If Allow: / → ALLOWED

3. If bot not mentioned and no wildcard block
   → UNDECLARED (uncertain)

4. Specific Allow: / always overrides wildcard Disallow
```

## Output format

```
FOUND. — AI CRAWLER CHECK
[domain]/robots.txt — [date]

ChatGPT (GPTBot)          : ✅ ALLOWED
ChatGPT (OAI-SearchBot)   : ⚠️ UNDECLARED
Perplexity (PerplexityBot): ❌ BLOCKED
Google AIO (GoogleBot-Ext): ⚠️ UNDECLARED
Claude (ClaudeBot)        : ✅ ALLOWED
Bing Copilot (Bingbot)    : ✅ ALLOWED
Meta AI (FacebookBot)     : ⚠️ UNDECLARED
Apple AI (Applebot)       : ⚠️ UNDECLARED

IndexNow configured       : ❌ No

RESULT : 3 AI blocked or uncertain
→ Your site may be invisible to Perplexity.
→ 2 crawlers undeclared — add explicit Allow rules.

FIX — Add to your robots.txt :

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GoogleBot-Extended
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: FacebookBot
Allow: /

User-agent: Applebot
Allow: /
```
