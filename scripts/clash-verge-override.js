// Clash Verge Rev / Clash Party 全局扩展脚本 (JS Override)
// 功能：不覆盖原订阅节点，自动注入「AI 专用出口」与「流媒体 4K」策略组和前置分流规则
// 用法：在 Clash Verge Rev「订阅 -> 全局扩展脚本」粘贴保存并启用即可

function main(config) {
  if (!config || !Array.isArray(config.proxies) || config.proxies.length === 0) {
    return config;
  }

  const allNames = config.proxies.map((p) => p.name);
  const pick = (re) => allNames.filter((n) => re.test(n));

  const usNodes = pick(/(🇺🇸|美国|美|US|United States)/i);
  const sgNodes = pick(/(🇸🇬|新加坡|狮城|SG|Singapore)/i);
  const jpNodes = pick(/(🇯🇵|日本|日|JP|Japan)/i);
  const twNodes = pick(/(🇹🇼|台湾|台|TW|Taiwan)/i);
  const aiCandidates = [...usNodes, ...sgNodes, ...jpNodes, ...twNodes];
  const aiProxies = aiCandidates.length ? aiCandidates : allNames;

  config['proxy-groups'] = config['proxy-groups'] || [];
  const exists = (name) => config['proxy-groups'].some((g) => g.name === name);

  if (!exists('AI-Tools')) {
    config['proxy-groups'].unshift({
      name: 'AI-Tools',
      type: 'select',
      proxies: ['AI-Auto', ...aiProxies],
    });
  }
  if (!exists('AI-Auto')) {
    config['proxy-groups'].push({
      name: 'AI-Auto',
      type: 'url-test',
      url: 'https://cp.cloudflare.com/generate_204',
      interval: 300,
      tolerance: 80,
      proxies: aiProxies,
    });
  }

  const prependRules = [
    'DOMAIN-SUFFIX,openai.com,AI-Tools',
    'DOMAIN-SUFFIX,chatgpt.com,AI-Tools',
    'DOMAIN-SUFFIX,oaistatic.com,AI-Tools',
    'DOMAIN-SUFFIX,oaiusercontent.com,AI-Tools',
    'DOMAIN-SUFFIX,claude.ai,AI-Tools',
    'DOMAIN-SUFFIX,claude.com,AI-Tools',
    'DOMAIN-SUFFIX,anthropic.com,AI-Tools',
    'DOMAIN-SUFFIX,gemini.google.com,AI-Tools',
    'DOMAIN-SUFFIX,aistudio.google.com,AI-Tools',
    'DOMAIN-SUFFIX,perplexity.ai,AI-Tools',
    'DOMAIN-SUFFIX,x.ai,AI-Tools',
    'DOMAIN-SUFFIX,grok.com,AI-Tools',
    'DOMAIN-SUFFIX,meta.ai,AI-Tools',
    'DOMAIN-SUFFIX,muse.ai,AI-Tools',
  ];

  config.rules = [...prependRules, ...(config.rules || [])];
  return config;
}
