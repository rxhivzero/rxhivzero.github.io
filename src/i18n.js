import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './translations/en';
import tw from './translations/tw';

// 語言由網址決定：根目錄是中文，/en/ 是英文（英文入口見 scripts/build-en.js）。
// 舊連結的 ?hl=en / ?hl=zh-TW（例如舊 PDF 上的 QR code、build-pdf.js）仍然有效，並會把網址換成對應路徑。
const LANGS = ['zh-TW', 'en'];
const { pathname, search } = window.location;
const sitePath = pathname.replace(/en\/?$/, '');

export const pathForLang = (lang) => (lang === 'en' ? `${sitePath}en/` : sitePath);

// 圖片、PDF 都用相對路徑（./static/...），而語言切換會用 replaceState 在 / 與 /en/ 之間換網址，
// 所以把基準固定在網站根目錄，否則換到 /en/ 後會變成 /en/static/... 而 404。
let base = document.querySelector('base');
if (!base) {
    base = document.createElement('base');
    document.head.prepend(base);
}
base.href = new URL(sitePath, window.location.origin).href;

const urlParams = new URLSearchParams(search);
const legacyLang = urlParams.get('hl');
const defaultLang = LANGS.includes(legacyLang) ? legacyLang : /\/en\/?$/.test(pathname) ? 'en' : 'zh-TW';

if (legacyLang !== null) {
    urlParams.delete('hl');
    const query = urlParams.toString();
    window.history.replaceState({}, '', `${pathForLang(defaultLang)}${query ? `?${query}` : ''}`);
}

const i18nConfig = {
    fallbackLng: 'en',
    lng: defaultLang,
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
        escapeValue: false,
    },
    resources: {
        en: { translation: en },
        'zh-TW': { translation: tw },
    },
    react: {
        useSuspense: true,
    },
};

const syncHtmlLang = (lng) => {
    document.documentElement.lang = lng === 'zh-TW' ? 'zh-Hant-TW' : 'en';
};
i18n.on('languageChanged', syncHtmlLang);

i18n.use(initReactI18next).init(i18nConfig);
syncHtmlLang(i18n.language);

export default i18n;
