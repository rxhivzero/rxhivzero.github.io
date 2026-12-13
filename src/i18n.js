import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './translations/en';
import tw from './translations/tw';

// 語言優先順序：?hl= 參數 > /en/ 路徑（英文版入口，見 scripts/build-en.js）> 瀏覽器語言
const urlParams = new URLSearchParams(window.location.search);
const browserLang = navigator.language;
const isEnPath = /\/en\/?$/.test(window.location.pathname);
const defaultLang =
    urlParams.get('hl') || (isEnPath ? 'en' : browserLang.startsWith('zh') ? 'zh-TW' : 'en');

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
