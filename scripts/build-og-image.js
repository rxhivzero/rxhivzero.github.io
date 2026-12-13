// 以 headless Chrome 把 scripts/og-image.html 截成中、英兩張社群分享圖（1200×630），輸出到 public/。
// 用法：npm run og-image（改了範本文字或照片後手動執行）。可用 CHROME_PATH 指定 Chrome 路徑。
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TEMPLATE = path.join(__dirname, 'og-image.html');
const LANGS = ['zh-TW', 'en'];

const chrome = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
]
    .filter(Boolean)
    .find((p) => fs.existsSync(p));
if (!chrome) {
    console.error('找不到 Chrome，請以 CHROME_PATH 指定路徑');
    process.exit(1);
}

const run = (args) =>
    new Promise((resolve, reject) => {
        execFile(chrome, args, { timeout: 60000 }, (err) => (err ? reject(err) : resolve()));
    });

(async () => {
    for (const lang of LANGS) {
        const out = path.join(ROOT, 'public', `og-image-${lang}.png`);
        await run([
            '--headless=new',
            '--disable-gpu',
            '--hide-scrollbars',
            '--allow-file-access-from-files',
            '--force-device-scale-factor=1',
            '--window-size=1200,630',
            `--screenshot=${out}`,
            `file://${TEMPLATE}#${lang}`,
        ]);
        console.log(`OG: ${path.relative(ROOT, out)}`);
    }
})().catch((err) => {
    console.error('分享圖產生失敗：', err.message);
    process.exitCode = 1;
});
