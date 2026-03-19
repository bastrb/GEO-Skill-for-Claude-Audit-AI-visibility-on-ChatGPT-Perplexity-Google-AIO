/**
 * FOUND. — AI Crawler Robots.txt Checker
 * Check which AI crawlers can access your site
 * 
 * Usage: node robots-checker.js <url>
 * Example: node robots-checker.js https://yoursite.com
 */

const AI_CRAWLERS = [
  { name: 'ChatGPT',           bot: 'GPTBot',             platform: 'OpenAI' },
  { name: 'ChatGPT Search',    bot: 'OAI-SearchBot',       platform: 'OpenAI' },
  { name: 'Perplexity',        bot: 'PerplexityBot',       platform: 'Perplexity AI' },
  { name: 'Google AIO',        bot: 'GoogleBot-Extended',  platform: 'Google AI Overviews' },
  { name: 'Claude / Anthropic',bot: 'ClaudeBot',           platform: 'Anthropic' },
  { name: 'Bing Copilot',      bot: 'Bingbot',             platform: 'Microsoft Copilot' },
  { name: 'Meta AI',           bot: 'FacebookBot',         platform: 'Meta AI' },
  { name: 'Apple Intelligence',bot: 'Applebot',            platform: 'Apple' },
  { name: 'Bytedance',         bot: 'Bytespider',          platform: 'ByteDance / TikTok' },
  { name: 'Common Crawl',      bot: 'CCBot',               platform: 'Common Crawl (AI training)' },
];

/**
 * Parse robots.txt and check status for a given bot
 */
function checkBotStatus(robotsTxt, botName) {
  const lines = robotsTxt.split('\n').map(l => l.trim().toLowerCase());
  const bot = botName.toLowerCase();

  let currentApplies = false;
  let specificBlocked = false;
  let specificAllowed = false;
  let wildcardBlocked = false;
  let wildcardApplies = false;
  const botMentioned = lines.some(l => l.includes(bot));

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('user-agent:')) {
      const agent = line.replace('user-agent:', '').trim();
      currentApplies = agent === bot || agent === '*';
      if (agent === '*') wildcardApplies = true;
      else wildcardApplies = false;
    }

    if (currentApplies && line.startsWith('disallow:')) {
      const path = line.replace('disallow:', '').trim();
      if (path === '/' || path === '') {
        if (wildcardApplies) wildcardBlocked = true;
        else specificBlocked = true;
      }
    }

    if (currentApplies && line.startsWith('allow:')) {
      const path = line.replace('allow:', '').trim();
      if (path === '/') {
        specificAllowed = true;
      }
    }
  }

  if (specificAllowed) return 'ALLOWED';
  if (specificBlocked) return 'BLOCKED';
  if (wildcardBlocked && !botMentioned) return 'BLOCKED';
  if (!botMentioned && !wildcardBlocked) return 'UNDECLARED';
  return 'ALLOWED';
}

/**
 * Fetch robots.txt from a URL
 */
async function fetchRobotsTxt(url) {
  try {
    const domain = new URL(url.startsWith('http') ? url : `https://${url}`);
    const robotsUrl = `${domain.origin}/robots.txt`;
    
    const response = await fetch(robotsUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; FOUND-GEO-Checker/1.0)' },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return { content: null, status: response.status, url: robotsUrl };
    }

    const content = await response.text();
    return { content, status: response.status, url: robotsUrl };
  } catch (error) {
    return { content: null, error: error.message };
  }
}

/**
 * Format status with emoji
 */
function formatStatus(status) {
  if (status === 'ALLOWED')    return '✅ ALLOWED';
  if (status === 'BLOCKED')    return '❌ BLOCKED';
  if (status === 'UNDECLARED') return '⚠️  UNDECLARED';
  return '❓ UNKNOWN';
}

/**
 * Main checker function
 */
async function checkSite(url) {
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('FOUND. — AI CRAWLER CHECKER');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`Site: ${url}`);
  console.log(`Date: ${new Date().toLocaleDateString('fr-FR')}\n`);

  const { content, status, error, url: robotsUrl } = await fetchRobotsTxt(url);

  if (error || !content) {
    console.log(`⚠️  Could not fetch robots.txt (${error || `HTTP ${status}`})`);
    console.log('→ If robots.txt is missing, all crawlers are allowed by default.\n');
    return;
  }

  console.log(`robots.txt: ${robotsUrl}\n`);
  console.log('AI CRAWLER STATUS');
  console.log('─────────────────────────────────────────────');

  const results = AI_CRAWLERS.map(crawler => ({
    ...crawler,
    status: checkBotStatus(content, crawler.bot),
  }));

  let blocked = 0;
  let undeclared = 0;
  let allowed = 0;

  results.forEach(({ name, bot, status }) => {
    const label = `${name} (${bot})`.padEnd(30);
    console.log(`${label}: ${formatStatus(status)}`);
    if (status === 'BLOCKED') blocked++;
    else if (status === 'UNDECLARED') undeclared++;
    else allowed++;
  });

  console.log('\n─────────────────────────────────────────────');
  console.log(`Allowed: ${allowed} | Blocked: ${blocked} | Undeclared: ${undeclared}`);

  if (blocked > 0 || undeclared > 0) {
    console.log('\n⚠️  RECOMMENDED FIX — Add to your robots.txt:\n');
    console.log('# AI Crawlers — explicitly allowed');
    AI_CRAWLERS.forEach(({ bot }) => {
      console.log(`User-agent: ${bot}`);
      console.log('Allow: /\n');
    });
  } else {
    console.log('\n✅ All AI crawlers are allowed. Great job!');
  }

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('FOUND. — found.so');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

// Run
const url = process.argv[2];
if (!url) {
  console.log('Usage: node robots-checker.js <url>');
  console.log('Example: node robots-checker.js https://yoursite.com');
  process.exit(1);
}

checkSite(url).catch(console.error);
