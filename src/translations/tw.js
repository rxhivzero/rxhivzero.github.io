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
                { type: 'location', value: '新北市' },
                { type: 'github', value: 'https://github.com/rxhivzero' },
                // { type: 'website', value: 'https://github.com/rxhivzero' },
                {
                    type: 'linkedin',
                    value: 'linkedin.com/in/kai-chung-shih-877035a9',
                    label: 'in/kai-chung-shih-877035a9',
                },
                // { type: 'twitter', value: 'twitter.com/404' },
            ],
        },
        sections: [
            {
                type: 'text',
                title: '個人簡介',
                content:
                    '資深全端工程師，12 年以上 Web 與 App 開發經驗。\n擅長 React、Node.js、PostgreSQL、AWS，也熟悉 Vue、React Native、Flutter。\n做過券商下單系統、比特幣錢包與虛擬貨幣交易所，也帶過 5~8 人的前端團隊。\n近期工作專注於 AI Agent 自動化架構、SEO/GEO 最佳化與網站資安。',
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
                        datesBetween: '2025.12 - 2026.12',
                        screenshots: [
                            {
                                src: 'projects/vicone.jpg',
                                title: 'VicOne 官網',
                                url: 'https://vicone.com/',
                            },
                            {
                                src: 'projects/labr7.jpg',
                                title: 'LAB R7 官網',
                                url: 'https://lab-r7.vicone.com/',
                            },
                            {
                                src: 'projects/xnexus.jpg',
                                title: 'xNexus 車聯網資安平台',
                                url: 'https://vicone.com/products/xnexus/',
                            },
                            {
                                src: 'projects/rhc.jpg',
                                title: 'Robotic Hacking Community',
                                url: 'https://robotichackingcommunity.com/',
                            },
                            {
                                src: 'projects/paidb.jpg',
                                title: 'Physical AI 漏洞資料庫',
                                url:
                                    'https://robotichackingcommunity.com/physical-ai-vulnerability-database.html',
                            },
                        ],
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
                            '負責趨勢科技子公司 [VicOne 官方網站](https://vicone.com/)與 [LAB R7 網站](https://lab-r7.vicone.com/)的全端開發與維運，主導約 1,200 頁英、中、日三語系官網從 ASP.NET／SQL Server 遷移至自建 CMS＋靜態網站的新架構。\nAI Agent 與自動發佈：為 CMS 建置 MCP Server（十餘個工具）與 /seo-skill、/geo-skill、/publish-article-skill 等 Claude Skill，讓 AI Agent 直接操作後台；貼上外部文章網址，即自動抓取內容、整理標題摘要與主圖、對應標籤與作者並建立文章。\nSEO 與 GEO 自動化：文章存檔前自動做 SEO／GEO 檢查；AI 依網站內容產生 llms.txt 與 JSON-LD 結構化資料；自建 site-audit 工具掃描 sitemap 收錄、孤立頁面、失效連結與轉址鏈。\n網站遷移與自建 CMS：規劃三階段遷移（內容 → 核心頁面 → 全站），以 Python 將資料從 SQL Server 搬至 PostgreSQL，並協調工程、行銷與在地化團隊；以 React、Node.js／Express、PostgreSQL 開發三語系 CMS（文章、標籤、作者、合作夥伴、301 轉址），VicOne 與 LAB R7 兩站共用同一後台。\n建置、CI/CD 與效能：以 Eleventy 產生靜態網站，後台一鍵觸發 EventBridge → Lambda → EKS 建置並部署至 S3／Amplify；以 GitHub Actions 為新舊官網建立 CI/CD；完整建置從 180 秒縮短至 30 秒，Docker image 的 npm 層從 352MB 縮小到約 30MB。\n網站資安：落實 XSS、注入等防護並設定 WAF、CSP；修補弱點掃描發現的問題，與資安研究團隊協作更新防護。\n其他專案：參與車輛資安維運中心（VSOC）平台 [xNexus](https://vicone.com/products/xnexus/) 的前端開發（React、TypeScript、Nx monorepo）；開發 [Robotic Hacking Community 網站](https://robotichackingcommunity.com/)與 [Physical AI 漏洞資料庫](https://robotichackingcommunity.com/physical-ai-vulnerability-database.html)。\n技術：React、TypeScript、Eleventy、Node.js、C# ASP.NET、PostgreSQL、AWS（EKS、Lambda、EventBridge、S3、Amplify）、Docker、GitHub Actions、Claude Code、Python。',
                    },
                    {
                        title: '資深前端工程師',
                        company: '安璞資訊 Amber Network',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2021.02 - 2024.11',
                        screenshots: [
                            {
                                src: 'projects/ubit.jpg',
                                title: 'Ubit 比特幣錢包',
                                url: 'https://ubitme.com/',
                            },
                        ],
                        descriptionTags: ['Flutter', 'React', 'Vue', 'Swift', 'Kotlin'],
                        description:
                            '參與[比特幣錢包 Ubit（優幣）](https://ubitme.com/)與虛擬貨幣交易所的 Web 與 App 開發，依產品需求在 Flutter、React、Vue 與原生 App（Swift／Kotlin）等技術棧間切換，兼顧多平台的開發品質與效率。\n## 比特幣錢包 Ubit\n跨平台開發：以 Flutter 開發加密貨幣錢包與交易 App，一套程式碼同時支援 iOS、Android 與 H5 網頁版，讓使用者像使用法幣一樣使用加密貨幣。\n錢包：多鏈錢包（BTC、USDT）、充幣與提幣、QR Code 掃碼一鍵收付款、錢包內轉帳免手續費、多幣種與即時匯率，以及 KYC 身分驗證。\n買賣幣與 OTC：快捷買幣、C2C 買幣（媒合交易員、確認放幣）、即時與預約賣幣，以及依各大交易所即時匯率報價的法幣兌換，支援銀行卡、支付寶與銀聯。\n開放支付：提供商家以加密貨幣收款的 API 與商戶管理平台（營運監控、財務對帳、充提幣）。\n## 其他產品\n虛擬貨幣交易所：以 React 開發 Web 版，以 Swift、Kotlin 原生開發 iOS／Android App，並整合第三方支付。\n行銷與品牌網站：以 Vue 開發產品行銷頁與品牌網站。\n技術：Flutter（Dart）、React、Vue、Swift（iOS）、Kotlin（Android）。',
                    },
                    {
                        title: '前端主管',
                        company: 'Teaches 趣開課（焦點會議科技）',
                        companyWebSite: 'https://teaches.cc/',
                        companyMeta: '',
                        datesBetween: '2020.03 - 2020.11',
                        screenshots: [
                            {
                                src: 'projects/teaches.jpg',
                                title: 'Teaches 線上課程平台',
                                url: 'https://teaches.cc/',
                            },
                            {
                                src: 'projects/teaches-features.jpg',
                                title: 'Teaches 產品功能',
                                url: 'https://teaches.cc/features',
                            },
                        ],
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
                        screenshots: [
                            {
                                src: 'projects/cofit.jpg',
                                title: 'Cofit App',
                                url: 'https://apps.apple.com/tw/app/id1062498342',
                            },
                            {
                                src: 'projects/cofitpro.jpg',
                                title: 'CofitPro 營養師專用版',
                                url: 'https://apps.apple.com/tw/app/id1081798576',
                            },
                            {
                                src: 'projects/myfitnessfactory.jpg',
                                title: '我的健身工廠 App',
                                url: 'https://apps.apple.com/tw/app/id1452984430',
                            },
                        ],
                        descriptionTags: ['React Native'],
                        description:
                            '開發健康管理與營養諮詢平台的 App，產品包含 [Cofit 我的專屬營養師](https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342)、[CofitPro 營養師專用版](https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576)與[我的健身工廠](https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430)。\n行動 App：以 React Native 開發 iOS／Android 雙平台 App，負責 App Store 與 Google Play 上架及 CodePush 熱更新。\n健康與社群功能：健康紀錄與數據管理、即時訊息、照片與影片社群。\n電商與金流：開發電商功能，串接微信支付與綠界金流並處理付款錯誤。\n技術：React Native。',
                    },
                    {
                        title: '資深前端工程師',
                        company: '邦南國際',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2017.02 - 2018.02',
                        descriptionTags: ['React', 'React Native', 'Node.js'],
                        description:
                            '為柬埔寨交易所開發 Web 與 App 交易平台，涵蓋證券、期權與虛擬貨幣交易。\n交易 App：以 React Native 開發 iOS／Android App。\nWeb 交易平台：以 React 開發 Web 版。\n交易功能：證券、期權與虛擬貨幣的下單與交易流程。\n即時行情：以 WebSocket 實作即時報價與下單，並實作股票技術分析圖表。\n效能與安全：協助解決網頁效能問題，並處理交易串接的安全性。\n技術：React、React Native、Node.js。',
                    },
                    {
                        title: '軟體研發工程師',
                        company: 'Mitake三竹資訊',
                        companyWebSite: 'https://www.mitake.com.tw/',
                        companyMeta: '',
                        datesBetween: '2015.06 - 2017.02',
                        screenshots: [
                            {
                                src: 'projects/esun.jpg',
                                title: '玉山證券智慧下單',
                                url: 'https://www.esunsec.com.tw/event/smart-intro/index.html',
                            },
                            {
                                src: 'projects/president.jpg',
                                title: '統一證券智慧下單',
                                url: 'https://eservices.pscnet.com.tw/dm/smart-order/index.html',
                            },
                            {
                                src: 'projects/sinopac.jpg',
                                title: '永豐金證券行動下單',
                                url: 'https://www.sinotrade.com.tw/ec/20161006/index.html',
                            },
                        ],
                        descriptionTags: ['React', 'Node.js', 'MongoDB', 'Nginx'],
                        description:
                            '開發可依券商需求客製化的下單系統，以共用核心搭配各家客製功能，產品包含[玉山證券智慧下單](https://www.esunsec.com.tw/event/smart-intro/index.html)、[統一證券智慧下單](https://eservices.pscnet.com.tw/dm/smart-order/index.html)與[永豐證券行動下單](https://www.sinotrade.com.tw/ec/20161006/index.html)。\n交易前端：以 React 開發證券智慧下單與智慧選股 Web，App 端以 WebView 嵌入。\n後端服務：以 Node.js 開發後台服務與 API。\n伺服器與維運：在 CentOS 與 Windows Server 上設定 Nginx、IIS 的轉址與負載平衡，並負責部署與維護。\n資料與分析：以 MongoDB 建置分散式架構與自動備份，開發證券使用者行為分析紀錄與統計圖表網站。\n技術：React、Node.js、MongoDB、Nginx、IIS。',
                    },
                    {
                        title: '軟體研發工程師',
                        company: 'QNAP威聯通科技',
                        companyWebSite: 'https://www.qnap.com',
                        companyMeta: '',
                        datesBetween: '2014.10 - 2015.05',
                        screenshots: [
                            {
                                src: 'projects/qnap.jpg',
                                title: 'Signage Station 數位看板',
                                url:
                                    'https://www.qnap.com/zh-tw/news/2014/%E5%A8%81%E8%81%AF%E9%80%9A%E7%A7%91%E6%8A%80%E6%8E%A8%E5%87%BA%E5%85%A8%E6%96%B0-signage-station-%E5%BB%A3%E5%91%8A%E5%B7%A5%E4%BD%9C%E7%AB%99-%E5%A2%9E%E6%B7%BB-turbo-nas-%E5%8B%95%E6%85%8B%E5%BB%A3%E5%91%8A%E6%87%89%E7%94%A8',
                            },
                        ],
                        descriptionTags: ['Angular', 'Node.js'],
                        description:
                            '開發 [NAS 數位看板產品 Signage Station](https://www.qnap.com/zh-tw/news/2014/%E5%A8%81%E8%81%AF%E9%80%9A%E7%A7%91%E6%8A%80%E6%8E%A8%E5%87%BA%E5%85%A8%E6%96%B0-signage-station-%E5%BB%A3%E5%91%8A%E5%B7%A5%E4%BD%9C%E7%AB%99-%E5%A2%9E%E6%B7%BB-turbo-nas-%E5%8B%95%E6%85%8B%E5%BB%A3%E5%91%8A%E6%87%89%E7%94%A8)的前台與管理後台，負責看板設計、內容管理與遠端控制功能。\n前端：以 Angular 開發看板前台與管理後台。\n後端：以 Node.js、PHP 開發後端服務。\n系統整合：與 NAS 設備系統整合，支援遠端控制看板內容。\n技術：Angular、Node.js、PHP。',
                    },
                ],
            },
            {
                type: 'text',
                title: '專業技能',
                content:
                    '前端：React、TypeScript、JavaScript、Vue、Angular、HTML／CSS（SASS）、Eleventy\n後端：Node.js／Express、C# ASP.NET、PHP、Python\n資料庫：PostgreSQL、SQL Server、MongoDB、MySQL\n雲端與 DevOps：AWS（EKS、Lambda、EventBridge、S3、Amplify）、Docker、GitHub Actions、Nginx、IIS\n行動 App：Flutter（Dart）、React Native、Swift（iOS）、Kotlin（Android）\nAI 與自動化：MCP Server、Claude Code、Claude Skills、AI Agent 工作流程\nSEO 與資安：SEO／GEO、JSON-LD 結構化資料、llms.txt、WAF、CSP',
                icon: 'cubes',
            },
            {
                type: 'common-list',
                title: '學歷',
                icon: 'graduation',
                items: [
                    {
                        title: '國立高雄應用科技大學',
                        authority: '資訊管理系 碩士',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2012 - 2014',
                    },
                    {
                        title: '國立高雄應用科技大學',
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
                        authority: '2010 第 15 屆大專院校資訊服務創新競賽',
                        authorityMeta: '公共服務應用創新組第一名、資訊應用組第三名',
                    },
                ],
            },
        ],
    },
};

export default tw;
