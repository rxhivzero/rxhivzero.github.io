// 產生英文版入口 docs/en/index.html：同一份 JS/CSS，只換掉 <title> 到 twitter:card 之間的
// 標題、描述與 og 標籤，讓 LinkedIn 等爬蟲（不執行 JS）在 /en/ 看到英文預覽與英文分享圖。
// 用法：npm run build 會自動執行，需在 craco build 之後、build-pdf 之前。
const fs = require('fs');
const path = require('path');

const DOCS = path.resolve(__dirname, '..', 'docs');
const SITE = 'https://rxhivzero.github.io/';
const TITLE = '施凱中 Kai Shih | Senior Full Stack Engineer';
const DESCRIPTION =
    'Senior full stack engineer with 12+ years of experience. React, Node.js, PostgreSQL and AWS; AI agent automation, SEO/GEO and website security.';

const EN_BLOCK = `<title>${TITLE}</title>
  <meta name="description" content="${DESCRIPTION}" />
  <link rel="alternate" hreflang="zh-Hant-TW" href="${SITE}" />
  <link rel="alternate" hreflang="en" href="${SITE}en/" />
  <meta property="og:type" content="profile" />
  <meta property="og:site_name" content="Kai Shih" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:locale:alternate" content="zh_TW" />
  <meta property="og:url" content="${SITE}en/" />
  <meta property="og:title" content="${TITLE}" />
  <meta property="og:description" content="${DESCRIPTION}" />
  <meta property="og:image" content="${SITE}og-image-en.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Kai Shih, Senior Full Stack Engineer" />
  <meta name="twitter:card" content="summary_large_image" />`;

const src = path.join(DOCS, 'index.html');
let html = fs.readFileSync(src, 'utf8');

// 正式建置會移除 HTML 註解並壓縮成一行，所以以 <title> 開頭、twitter:card 結尾來比對整個區塊
const block = /<title>[\s\S]*?<meta name="twitter:card"[^>]*>/;
if (!block.test(html)) {
    console.error('docs/index.html 找不到 <title> … twitter:card 區塊');
    process.exit(1);
}
html = html
    .replace(block, EN_BLOCK)
    .replace(/<html lang="[^"]*"/, '<html lang="en"')
    // 頁面與 JS 都用相對路徑（./static/...、./*.pdf），在 /en/ 底下要以根目錄為基準
    .replace('<head>', '<head><base href="../">');

fs.mkdirSync(path.join(DOCS, 'en'), { recursive: true });
fs.writeFileSync(path.join(DOCS, 'en', 'index.html'), html);
console.log('EN: docs/en/index.html');
