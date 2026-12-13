import image from 'image.png';

const tw = {
    download: '下載 PDF',
    scanQr: '掃描開啟線上履歷',
    cvData: {
        personalData: {
            name: '施凱中 Kai',
            title: 'Senior Full Stack Engineer',
            image: image,
            contacts: [
                { type: 'email', value: 'rxhivzero@gmail.com' },
                { type: 'phone', value: '0955506959' },
                { type: 'location', value: '台北市' },
                { type: 'github', value: 'https://github.com/rxhivzero' },
                // { type: 'website', value: 'https://github.com/rxhivzero' },
                // { type: 'linkedin', value: 'linkedin.com/in/notexists' },
                // { type: 'twitter', value: 'twitter.com/404' },
            ],
        },
        sections: [
            {
                type: 'text',
                title: '個人簡介',
                content:
                    '資深全端工程師，具 12 年以上 Web 與 App 開發經驗。\n主力技術：React、Node.js、PostgreSQL、AWS，也熟悉 Vue、React Native、Flutter。\n近期專注：AI Agent 自動化架構、SEO/GEO 最佳化與網站資安。\n近期成果：在 VicOne 主導約 1,200 頁三語系官網從 ASP.NET 遷移至自建 CMS 與靜態網站，並建置 MCP Server，讓 AI Agent 能直接操作 CMS。',
                icon: 'usertie',
            },
            {
                type: 'experiences-list',
                title: '工作經歷',
                description: '',
                icon: 'archive',
                items: [
                    {
                        title: 'Sr. Full Stack Engineer',
                        company: '維車資安 VicOne（趨勢科技子公司）',
                        companyWebSite: 'https://vicone.com/',
                        companyMeta: '',
                        datesBetween: '2025.12 - 至今',
                        descriptionTags: [
                            'React',
                            'TypeScript',
                            'Node.js',
                            'C# .NET',
                            'PostgreSQL',
                            'AWS',
                            'Eleventy',
                            'MCP',
                        ],
                        description:
                            '負責趨勢科技子公司 [VicOne 官方網站](https://vicone.com/)與 [LAB R7 網站](https://lab-r7.vicone.com/)的全端開發與維運，主導舊站（ASP.NET／SQL Server）遷移至自建 CMS＋靜態網站的新架構，並參與[汽車與 Physical AI 雲端資安平台](https://vicone.com/products/xnexus/)開發。\nAI Agent 與自動發佈：為 CMS 建置 MCP Server（十餘個工具），並開發 /seo-skill、/geo-skill、/publish-article-skill 等 Claude Skill，讓 AI Agent 透過 MCP 直接操作後台；貼上外部文章網址，AI Agent 即自動抓取內容、整理標題摘要與主圖、對應標籤與作者並建立文章。\nSEO 與 GEO 自動化：文章存檔前自動做 SEO／GEO 檢查；AI 依網站內容產生 llms.txt 與 JSON-LD 結構化資料；site-audit 稽核工具自動掃描 sitemap 收錄、孤立頁面、失效連結與轉址鏈。\n網站遷移與自建 CMS：規劃三階段遷移（內容 → 核心頁面 → 全站），以 Python 撰寫遷移腳本將資料從 SQL Server 搬遷至 PostgreSQL，協調工程、行銷與在地化團隊；以 React、Node.js／Express、PostgreSQL 開發英、中、日三語系 CMS，管理文章、標籤、作者、合作夥伴、資源與 301 轉址，VicOne 與 LAB R7 兩站共用同一後台。\n靜態網站、CI/CD 與效能：以 Eleventy 產生約 1,200 頁的三語系網站，後台一鍵觸發 EventBridge → Lambda → EKS 建置工作並部署至 S3／Amplify；以 GitHub Actions 為新官網與 ASP.NET（C#）舊官網建立 CI/CD；完整建置從 180 秒縮短至 30 秒，Docker image 的 npm 層從 352MB 縮小到約 30MB。\n網站資安：開發時落實 XSS、注入等基本防護，並設定 WAF、CSP；修補弱點掃描發現的問題，與資安研究團隊協作持續更新網站資安防護。\n其他專案：參與 VicOne 車輛資安維運中心（VSOC）平台 [xNexus](https://vicone.com/products/xnexus/) 的前端開發，協助車廠監控聯網車隊的資安事件並進行異常偵測、調查與回應（React、TypeScript、Nx monorepo、多語系介面）；開發 [Robotic Hacking Community 網站](https://robotichackingcommunity.com/)與 [Physical AI 漏洞資料庫](https://robotichackingcommunity.com/physical-ai-vulnerability-database.html)。\n技術：React、TypeScript、Eleventy、Node.js、C# ASP.NET、PostgreSQL、AWS（EKS、Lambda、EventBridge、S3、Amplify）、Docker、GitHub Actions、Claude Code、Python。',
                    },
                    {
                        title: '資深前端工程師',
                        company: '安璞資訊 Amber Network',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2021.02 - 2024.11',
                        descriptionTags: ['React', 'Flutter', 'Vue', 'Native App'],
                        description:
                            '參與[比特幣錢包 Ubit](https://ubitme.com/)與虛擬貨幣交易所的 Web 與 App 開發，依產品需求在 React、Flutter、Vue 與原生 App 等技術棧間切換，兼顧多平台的開發品質與效率。\n比特幣錢包 Ubit：以 Flutter 開發加密貨幣支付錢包，一套程式碼同時支援 iOS、Android 與 Web；功能涵蓋收付款、QR Code 掃碼支付、多幣種與即時匯率，以及 KYC 身分驗證流程。\n虛擬貨幣交易所：以 React 開發 Web 版、原生開發 iOS／Android App，並整合第三方支付。\n行銷與品牌網站：以 Vue 開發產品行銷頁與品牌網站。\n效能與品質：負責前端效能最佳化與跨平台相容性測試。\n技術：React、Flutter（Dart）、Vue、iOS／Android 原生開發。',
                    },
                    {
                        title: '前端主管',
                        company: 'Teaches趣開課',
                        companyWebSite: 'https://teaches.cc/',
                        companyMeta: '',
                        datesBetween: '2020.03 - 2020.11',
                        descriptionTags: ['React', 'Vue'],
                        description:
                            '帶領 5~8 人前端團隊，負責 [Teaches 趣開課](https://teaches.cc/)線上教學平台的前台與[管理後台](https://teaches.cc/features)，主導前端架構設計與技術決策。\n團隊管理：分配開發任務、負責 Code Review，並制定前端開發規範（程式風格、元件規範、Git 流程）。\n教學平台前台：課程展示、直播課程、開課募資與購課付款流程。\n管理後台：課程、使用者與訂單管理。\n前端架構：規劃 React 與 Vue 專案架構，統一元件與開發流程。\n技術：React、Vue。',
                    },
                    {
                        title: '資深前端工程師',
                        company: 'Cofit群健科技',
                        companyWebSite: 'https://events.cofit.me/cofitme',
                        companyMeta: '',
                        datesBetween: '2018.03 - 2020.03',
                        descriptionTags: ['React', 'React Native'],
                        description:
                            '開發健康管理與營養諮詢平台的 App 與 Web，產品包含 [Cofit 我的專屬營養師](https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342)、[CofitPro 營養師專用版](https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576)與[我的健身工廠](https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430)。\n行動 App：以 React Native 開發 iOS／Android 雙平台 App，負責 App Store 與 Google Play 上架及 CodePush 熱更新。\nWeb：以 React 開發 Web 應用。\n健康與社群功能：健康紀錄與數據管理、即時訊息、照片與影片社群。\n電商與金流：開發電商功能，串接微信支付與綠界金流並處理付款錯誤。\n技術：React、React Native。',
                    },
                    {
                        title: '資深前端工程師',
                        company: '邦南國際',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2017.02 - 2018.02',
                        descriptionTags: ['React', 'React Native', 'Node.js'],
                        description:
                            '為柬埔寨交易所開發 Web 與 App 交易平台，涵蓋證券、期權與虛擬貨幣交易。\n交易 App：以 React Native 開發 iOS／Android App。\nWeb 交易平台：以 React 開發 Web 版。\n交易功能：證券、期權與虛擬貨幣的下單與交易流程。\n即時行情：以 WebSocket 實作即時報價與下單，並實作股票技術分析圖表。\n技術：React、React Native、Node.js。',
                    },
                    {
                        title: '軟體研發工程師',
                        company: 'Mitake三竹資訊',
                        companyWebSite: 'https://www.mitake.com.tw/',
                        companyMeta: '',
                        datesBetween: '2015.06 - 2017.02',
                        descriptionTags: ['React', 'Node.js'],
                        description:
                            '為券商開發證券交易平台的 Web 與後台系統，專案包含[玉山證券智慧下單](https://www.esunsec.com.tw/event/smart-intro/index.html)、[統一證券智慧下單](https://eservices.pscnet.com.tw/dm/smart-order/index.html)與[永豐證券行動下單](https://www.sinotrade.com.tw/ec/20161006/index.html)。\n交易前端：以 React 開發 Web，App 端以 WebView 嵌入。\n後台系統：以 Node.js 開發後台服務。\n交易與分析：證券與期權交易功能，以及股票資料分析與圖表呈現。\n技術：React、Node.js。',
                    },
                    {
                        title: '軟體研發工程師',
                        company: 'QNAP威聯通科技',
                        companyWebSite: 'https://www.qnap.com',
                        companyMeta: '',
                        datesBetween: '2014.10 - 2015.05',
                        descriptionTags: ['Angular', 'Node.js'],
                        description:
                            '開發 [NAS 數位看板產品 Signage Station](https://www.qnap.com/zh-tw/news/2014/%E5%A8%81%E8%81%AF%E9%80%9A%E7%A7%91%E6%8A%80%E6%8E%A8%E5%87%BA%E5%85%A8%E6%96%B0-signage-station-%E5%BB%A3%E5%91%8A%E5%B7%A5%E4%BD%9C%E7%AB%99-%E5%A2%9E%E6%B7%BB-turbo-nas-%E5%8B%95%E6%85%8B%E5%BB%A3%E5%91%8A%E6%87%89%E7%94%A8)的前台與管理後台，負責看板設計、內容管理與遠端控制功能。\n前端：以 Angular 開發看板前台與管理後台。\n後端：以 Node.js、PHP 開發後端服務。\n系統整合：與 NAS 設備系統整合，支援遠端控制看板內容。\n技術：Angular、Node.js、PHP。',
                    },
                ],
            },
            {
                type: 'projects-list',
                title: '專案經歷',
                description: '對外公開的網站與 App 專案',
                icon: 'tasks',
                groups: [
                    {
                        sectionHeader: '維車資安 VicOne',
                        description: 'React、Node.js、C# .NET、PostgreSQL、AWS',
                        items: [
                            {
                                title: 'VicOne 官方網站',
                                projectUrl: 'https://vicone.com/',
                                description:
                                    '英／中／日三語系、約 1,200 頁；Eleventy、自建 CMS、MCP、SEO/GEO、AWS',
                            },
                            {
                                title: 'LAB R7 網站',
                                projectUrl: 'https://lab-r7.vicone.com/',
                                description: '與 VicOne 官網共用 CMS 與建置流程；Eleventy、Node.js',
                            },
                            {
                                title: 'xNexus 車聯網資安平台',
                                projectUrl: 'https://vicone.com/products/xnexus/',
                                description: '產品前端開發；React、TypeScript、Nx monorepo',
                            },
                            {
                                title: 'Robotic Hacking Community',
                                projectUrl: 'https://robotichackingcommunity.com/',
                                description: 'Hacking 社群網站',
                            },
                            {
                                title: 'Physical AI 漏洞資料庫',
                                projectUrl:
                                    'https://robotichackingcommunity.com/physical-ai-vulnerability-database.html',
                                description: '收錄 Physical AI 相關漏洞資料',
                            },
                        ],
                    },
                    {
                        sectionHeader: '安璞資訊 Amber Network',
                        description: 'React、Flutter、Vue、原生 App',
                        items: [
                            {
                                title: 'Ubit 比特幣錢包',
                                projectUrl: 'https://ubitme.com/',
                                description:
                                    '加密貨幣支付錢包：收付款、QR Code 掃碼、多幣種與匯率、KYC；Flutter 跨平台（iOS／Android／Web）',
                            },
                            {
                                title: '虛擬貨幣交易所 Web、App',
                                description:
                                    'React 開發 Web、原生開發 iOS／Android App；整合第三方支付',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Teaches趣開課',
                        description: 'React、Vue',
                        items: [
                            {
                                title: 'Teaches趣開課線上教學平台',
                                projectUrl: 'https://teaches.cc/',
                                description:
                                    '線上教學平台前台：課程展示、直播課程、開課募資與購課付款流程；擔任前端主管帶領 5~8 人團隊開發；React',
                            },
                            {
                                title: 'Teaches趣開課管理後台',
                                projectUrl: 'https://teaches.cc/features',
                                description:
                                    '營運管理後台：課程、使用者與訂單管理；規劃前端架構並統一元件與開發流程；React',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Cofit群健科技',
                        description: 'React Native',
                        items: [
                            {
                                title: 'Cofit - 我的專屬營養師',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342',
                                description:
                                    '健康管理與營養諮詢 App：健康紀錄與數據管理、即時訊息、照片與影片社群；React Native 開發，iOS／Android 雙平台上架與 CodePush 熱更新',
                            },
                            {
                                title: 'CofitPro - 營養師專用版',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576',
                                description:
                                    '營養師專用 App：管理會員健康紀錄與數據、即時訊息諮詢；React Native 開發，iOS／Android 雙平台上架',
                            },
                            {
                                title: '我的健身工廠 My Fitness Factory',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430',
                                description:
                                    '健身與健康紀錄 App：智慧場館以及運動與健康數據紀錄；React Native 開發，iOS／Android 雙平台上架',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Mitake三竹資訊',
                        description: 'React、Node.js｜同一套下單系統提供給玉山、統一、永豐等券商',
                        items: [
                            {
                                title: '玉山證券智慧下單',
                                projectUrl:
                                    'https://www.esunsec.com.tw/event/smart-intro/index.html',
                                description:
                                    '券商智慧下單平台：證券與期權下單流程、股票資料分析與圖表；React 開發並以 WebView 嵌入 App，Node.js 後台服務',
                            },
                            {
                                title: '統一證券智慧下單',
                                projectUrl: 'https://eservices.pscnet.com.tw/dm/smart-order/index.html',
                            },
                            {
                                title: '永豐證券行動下單',
                                projectUrl: 'https://www.sinotrade.com.tw/ec/20161006/index.html',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'QNAP威聯通科技',
                        description: 'Angular、Node.js、PHP',
                        items: [
                            {
                                title: 'QNAP NAS 數位看板',
                                projectUrl: 'https://www.qnap.com/zh-tw/news/2014/%E5%A8%81%E8%81%AF%E9%80%9A%E7%A7%91%E6%8A%80%E6%8E%A8%E5%87%BA%E5%85%A8%E6%96%B0-signage-station-%E5%BB%A3%E5%91%8A%E5%B7%A5%E4%BD%9C%E7%AB%99-%E5%A2%9E%E6%B7%BB-turbo-nas-%E5%8B%95%E6%85%8B%E5%BB%A3%E5%91%8A%E6%87%89%E7%94%A8',
                                description:
                                    'NAS 數位看板產品的前台與管理後台：看板設計、內容管理與遠端控制，並與 NAS 系統整合；Angular、Node.js、PHP',
                            },
                        ],
                    },
                ],
            },
            {
                type: 'common-list',
                title: '學歷',
                icon: 'graduation',
                items: [
                    {
                        title: '國立高雄科技大學',
                        authority: '資訊管理系 碩士',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2012 - 2014',
                    },
                    {
                        title: '國立高雄科技大學',
                        authority: '資訊管理系 學士',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2008 - 2012',
                    },
                ],
            },
            {
                type: 'common-list',
                title: '個人榮譽',
                icon: 'comments',
                items: [
                    {
                        authority: '2014企業架構與資訊科技國際研討會',
                        authorityMeta:
                            '發表論文（收錄於大會論文集）：使用 SBC 軟體架構整合 MVC 模式之研究',
                        authorityWebSite: 'https://www.aea-taiwan.org/SEAIT2014/papers/AF01-01.pdf',
                    },
                    {
                        authority: 'App Star 高手爭霸戰',
                        authorityMeta: '電視決選',
                        authorityWebSite: 'https://www.youtube.com/watch?v=MsLMZ4-cP_Q',
                    },
                    {
                        authority: '香港鳳凰衛視、華視、中天、東森等電視新聞採訪',
                        authorityMeta: '作品獲報導',
                        authorityWebSite: 'https://www.youtube.com/watch?v=o4DHezCmEHM',
                    },
                    {
                        authority: '2011 微軟潛能創意盃 Imagine Cup：Windows Phone 7 設計組',
                        authorityMeta: '入圍全球複賽',
                    },
                    {
                        authority: '2011 微軟潛能創意盃 Imagine Cup：軟體設計組',
                        authorityMeta: '入圍台灣區決賽',
                    },
                    {
                        authority: '《數位時代》2011 年 1 月號',
                        authorityMeta: '作品獲報導',
                    },
                    {
                        authority: '2010 第 15 屆大專院校資訊服務創新競賽：公共服務應用創新組',
                        authorityMeta: '第一名',
                    },
                    {
                        authority: '2010 第 15 屆大專院校資訊服務創新競賽：資訊應用組',
                        authorityMeta: '第三名',
                    },
                ],
            },
        ],
    },
};

export default tw;
