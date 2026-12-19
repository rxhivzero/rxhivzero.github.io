import image from 'image.png';

const en = {
    download: 'Download PDF',
    scanQr: 'Scan to view online',
    cvData: {
        personalData: {
            name: 'Kai Chung Shih',
            title: 'Senior Full Stack Engineer',
            image: image,
            contacts: [
                { type: 'email', value: 'rxhivzero@gmail.com' },
                { type: 'phone', value: '+886 955 506 959' },
                { type: 'location', value: 'New Taipei City, Taiwan' },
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
                title: 'Summary',
                content:
                    'Senior full stack engineer with 12+ years of experience building web and mobile applications.\nSpecialized in React, Node.js, PostgreSQL and AWS, with hands-on experience in Vue, React Native and Flutter.\nBuilt brokerage order systems, a Bitcoin wallet and a crypto exchange, and led a frontend team of 5–8.\nRecently focused on AI agent automation, SEO/GEO optimization and website security.',
                icon: 'usertie',
            },
            {
                type: 'experiences-list',
                title: 'Experience',
                description: '',
                icon: 'archive',
                items: [
                    {
                        title: 'Senior Full Stack Engineer',
                        company: 'VicOne (a Trend Micro subsidiary)',
                        companyWebSite: 'https://vicone.com/',
                        companyMeta: '',
                        datesBetween: '2025.12 - 2026.12',
                        screenshots: [
                            {
                                src: 'projects/vicone.jpg',
                                title: 'VicOne website',
                                url: 'https://vicone.com/',
                            },
                            {
                                src: 'projects/labr7.jpg',
                                title: 'LAB R7 website',
                                url: 'https://lab-r7.vicone.com/',
                            },
                            {
                                src: 'projects/xnexus.jpg',
                                title: 'xNexus VSOC platform',
                                url: 'https://vicone.com/products/xnexus/',
                            },
                            {
                                src: 'projects/rhc.jpg',
                                title: 'Robotic Hacking Community',
                                url: 'https://robotichackingcommunity.com/',
                            },
                            {
                                src: 'projects/paidb.jpg',
                                title: 'Physical AI Vulnerability Database',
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
                            'Full stack development and operation of the [VicOne corporate website](https://vicone.com/) and the [LAB R7 website](https://lab-r7.vicone.com/) for VicOne, a Trend Micro subsidiary. Led the migration of the ~1,200-page trilingual (English, Chinese, Japanese) site from legacy ASP.NET / SQL Server to an in-house CMS and static site architecture.\nAI agents & automated publishing: built an MCP server for the CMS (10+ tools) and Claude Skills such as /seo-skill, /geo-skill and /publish-article-skill, so AI agents operate the back office directly; paste an external article URL and the agent scrapes the content, drafts the title, summary and hero image, maps tags and authors, and creates the article.\nSEO & GEO automation: pre-save SEO/GEO checks on every article; AI generates llms.txt and JSON-LD structured data from site content; built a site-audit tool that scans sitemap coverage, orphan pages, broken links and redirect chains.\nWebsite migration & in-house CMS: planned a three-phase migration (content → core pages → full site), moved data from SQL Server to PostgreSQL with Python scripts and coordinated engineering, marketing and localization teams; built a trilingual CMS (articles, tags, authors, partners, 301 redirects) with React, Node.js / Express and PostgreSQL, one back office serving both VicOne and LAB R7.\nBuild, CI/CD & performance: Eleventy generates the static site; a one-click build in the back office runs EventBridge → Lambda → EKS and deploys to S3 / Amplify; built GitHub Actions CI/CD for the new and legacy sites; cut full builds from 180s to 30s and shrank the Docker image npm layer from 352 MB to about 30 MB.\nWebsite security: built in XSS and injection protection and configured WAF and CSP; fixed issues found by vulnerability scans with the security research team.\nOther projects: contributed to the frontend of [xNexus](https://vicone.com/products/xnexus/), a vehicle security operations center (VSOC) platform (React, TypeScript, Nx monorepo); built the [Robotic Hacking Community website](https://robotichackingcommunity.com/) and its [Physical AI vulnerability database](https://robotichackingcommunity.com/physical-ai-vulnerability-database.html).\nTech: React, TypeScript, Eleventy, Node.js, C# ASP.NET, PostgreSQL, AWS (EKS, Lambda, EventBridge, S3, Amplify), Docker, GitHub Actions, Claude Code, Python.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: 'Amber Network',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2021.02 - 2024.11',
                        screenshots: [
                            {
                                src: 'projects/ubit.jpg',
                                title: 'Ubit Bitcoin wallet',
                                url: 'https://ubitme.com/',
                            },
                        ],
                        descriptionTags: ['Flutter', 'React', 'Vue', 'Swift', 'Kotlin'],
                        description:
                            'Built web and mobile apps for the [Ubit Bitcoin wallet](https://ubitme.com/) and a cryptocurrency exchange, switching between Flutter, React, Vue and native mobile development (Swift / Kotlin) as each product required while keeping quality and delivery speed consistent across platforms.\n## Ubit Bitcoin wallet\nCross-platform: built the crypto wallet and trading app in Flutter from a single codebase for iOS, Android and mobile web, so using crypto feels as simple as using cash.\nWallet: multi-chain wallet (BTC, USDT), deposits and withdrawals, one-tap QR code send and receive, fee-free transfers between Ubit wallets, multi-currency support with live exchange rates, and KYC identity verification.\nBuying, selling & OTC: express buy, C2C buy (trader matching, release confirmation), instant and scheduled sell orders, and fiat-crypto exchange at live rates aggregated from major exchanges, with bank card, Alipay and UnionPay support.\nOpen payments: merchant APIs and a merchant console (operations monitoring, reconciliation, deposits and withdrawals) for accepting crypto payments.\n## Other products\nCrypto exchange: built the web version in React and native iOS / Android apps in Swift and Kotlin, with third-party payment integration.\nMarketing & brand sites: built product landing pages and brand websites in Vue.\nTech: Flutter (Dart), React, Vue, Swift (iOS), Kotlin (Android).',
                    },
                    {
                        title: 'Frontend Lead',
                        company: 'Teaches',
                        companyWebSite: 'https://teaches.cc/',
                        companyMeta: '',
                        datesBetween: '2020.03 - 2020.11',
                        screenshots: [
                            {
                                src: 'projects/teaches.jpg',
                                title: 'Teaches learning platform',
                                url: 'https://teaches.cc/',
                            },
                            {
                                src: 'projects/teaches-features.jpg',
                                title: 'Teaches features',
                                url: 'https://teaches.cc/features',
                            },
                        ],
                        descriptionTags: ['React', 'Vue'],
                        description:
                            'Led a frontend team of 5-8 engineers building the [Teaches](https://teaches.cc/) online learning platform and its [admin dashboard](https://teaches.cc/features), and drove frontend architecture and technical decisions.\nTeam leadership: assigned tasks, owned code review and set frontend development standards (code style, component conventions, Git workflow).\nLearning platform: course listings, live-streamed classes, course crowdfunding and checkout flows.\nAdmin dashboard: course, user and order management.\nFrontend architecture: designed the React and Vue project architecture and unified components and workflows.\nTech: React, Vue.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: 'Cofit',
                        companyWebSite: 'https://events.cofit.me/cofitme',
                        companyMeta: '',
                        datesBetween: '2018.03 - 2020.03',
                        screenshots: [
                            {
                                src: 'projects/cofit.jpg',
                                title: 'Cofit app',
                                url: 'https://apps.apple.com/tw/app/id1062498342',
                            },
                            {
                                src: 'projects/cofitpro.jpg',
                                title: 'CofitPro app',
                                url: 'https://apps.apple.com/tw/app/id1081798576',
                            },
                            {
                                src: 'projects/myfitnessfactory.jpg',
                                title: 'My Fitness Factory app',
                                url: 'https://apps.apple.com/tw/app/id1452984430',
                            },
                        ],
                        descriptionTags: ['React Native'],
                        description:
                            'Built the apps for a health and nutrition coaching platform, including [Cofit](https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342), [CofitPro](https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576) (for dietitians) and [My Fitness Factory](https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430).\nMobile apps: built iOS / Android apps in React Native and owned App Store and Google Play releases and CodePush updates.\nHealth & community: health tracking and data management, real-time messaging, and a photo and video community.\nCommerce & payments: built e-commerce features and integrated WeChat Pay and ECPay, including payment error handling.\nTech: React Native.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: 'BONDSOUTH LIMITED',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2017.02 - 2018.02',
                        descriptionTags: ['React', 'React Native', 'Node.js'],
                        description:
                            'Built web and mobile trading platforms for a Cambodian exchange, covering securities, options and cryptocurrency trading.\nTrading app: built iOS / Android apps in React Native.\nWeb trading platform: built the web version in React.\nTrading features: order placement and trading flows for securities, options and cryptocurrency.\nReal-time market data: real-time quotes and order placement over WebSocket, plus technical analysis charts.\nPerformance & security: helped resolve web performance issues and secured the trading integrations.\nTech: React, React Native, Node.js.',
                    },
                    {
                        title: 'Software Engineer',
                        company: 'Mitake Information',
                        companyWebSite: 'https://www.mitake.com.tw/',
                        companyMeta: '',
                        datesBetween: '2015.06 - 2017.02',
                        screenshots: [
                            {
                                src: 'projects/esun.jpg',
                                title: 'E.SUN Securities smart order',
                                url: 'https://www.esunsec.com.tw/event/smart-intro/index.html',
                            },
                            {
                                src: 'projects/president.jpg',
                                title: 'President Securities smart order',
                                url: 'https://eservices.pscnet.com.tw/dm/smart-order/index.html',
                            },
                            {
                                src: 'projects/sinopac.jpg',
                                title: 'SinoPac Securities mobile trading',
                                url: 'https://www.sinotrade.com.tw/ec/20161006/index.html',
                            },
                        ],
                        descriptionTags: ['React', 'Node.js', 'MongoDB', 'Nginx'],
                        description:
                            'Built a trading system that can be customized for each broker, pairing a shared core with broker-specific features; products include [E.SUN Securities smart order](https://www.esunsec.com.tw/event/smart-intro/index.html), [President Securities smart order](https://eservices.pscnet.com.tw/dm/smart-order/index.html) and [SinoPac Securities mobile trading](https://www.sinotrade.com.tw/ec/20161006/index.html).\nTrading frontend: built smart order and stock screening web apps in React, embedded in mobile apps via WebView.\nBackend services: built back-office services and APIs in Node.js.\nServers & operations: configured Nginx and IIS redirects and load balancing on CentOS and Windows Server, and handled deployment and maintenance.\nData & analytics: set up a distributed MongoDB deployment with automated backups, and built a user behavior analytics site with statistics and charts.\nTech: React, Node.js, MongoDB, Nginx, IIS.',
                    },
                    {
                        title: 'Software Engineer',
                        company: 'QNAP Systems',
                        companyWebSite: 'https://www.qnap.com',
                        companyMeta: '',
                        datesBetween: '2014.10 - 2015.05',
                        screenshots: [
                            {
                                src: 'projects/qnap.jpg',
                                title: 'Signage Station',
                                url:
                                    'https://www.qnap.com/en/news/2014/qnap-launches-free-digital-signage-app-for-turbo-nas-benefiting-small-businesses-and-personal-profile-promotion',
                            },
                        ],
                        descriptionTags: ['Angular', 'Node.js'],
                        description:
                            'Built the front end and admin system of [Signage Station](https://www.qnap.com/en/news/2014/qnap-launches-free-digital-signage-app-for-turbo-nas-benefiting-small-businesses-and-personal-profile-promotion), a NAS digital signage product, covering signage design, content management and remote control.\nFrontend: built the signage front end and admin console in Angular.\nBackend: built backend services in Node.js and PHP.\nSystem integration: integrated with the NAS system to control signage content remotely.\nTech: Angular, Node.js, PHP.',
                    },
                ],
            },
            {
                type: 'text',
                title: 'Skills',
                content:
                    'Frontend: React, TypeScript, JavaScript, Vue, Angular, HTML / CSS (SASS), Eleventy\nBackend: Node.js / Express, C# ASP.NET, PHP, Python\nDatabases: PostgreSQL, SQL Server, MongoDB, MySQL\nCloud & DevOps: AWS (EKS, Lambda, EventBridge, S3, Amplify), Docker, GitHub Actions, Nginx, IIS\nMobile: Flutter (Dart), React Native, Swift (iOS), Kotlin (Android)\nAI & automation: MCP servers, Claude Code, Claude Skills, AI agent workflows\nSEO & security: SEO / GEO, JSON-LD structured data, llms.txt, WAF, CSP',
                icon: 'cubes',
            },
            {
                type: 'common-list',
                title: 'Education',
                icon: 'graduation',
                items: [
                    {
                        title: 'National Kaohsiung University of Applied Sciences',
                        authority: 'M.S. in Information Management',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2012 - 2014',
                    },
                    {
                        title: 'National Kaohsiung University of Applied Sciences',
                        authority: 'B.S. in Information Management',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2008 - 2012',
                    },
                ],
            },
            {
                type: 'common-list',
                title: 'Awards & Media',
                icon: 'comments',
                items: [
                    {
                        authority:
                            '2014 International Conference on Enterprise Architecture and Information Technology',
                        authorityMeta:
                            'Paper presented and published in the proceedings: Integrating the MVC Pattern with an SBC Software Architecture',
                        authorityWebSite: 'https://www.aea-taiwan.org/SEAIT2014/papers/AF01-01.pdf',
                    },
                    {
                        authority: 'App Star developer competition',
                        authorityMeta: 'Televised final',
                        authorityWebSite: 'https://www.youtube.com/watch?v=MsLMZ4-cP_Q',
                    },
                    {
                        authority:
                            'TV news coverage: Phoenix TV (Hong Kong), CTS, CTi, EBC and others',
                        authorityMeta: 'Featured project',
                        authorityWebSite: 'https://www.youtube.com/watch?v=o4DHezCmEHM',
                    },
                    {
                        authority: 'Microsoft Imagine Cup 2011, Windows Phone 7 Design',
                        authorityMeta: 'Global second round',
                    },
                    {
                        authority: 'Microsoft Imagine Cup 2011, Software Design',
                        authorityMeta: 'Taiwan finalist',
                    },
                    {
                        authority: 'Business Next (數位時代) magazine, January 2011',
                        authorityMeta: 'Featured project',
                    },
                    {
                        authority:
                            '15th Innovative Information Service Competition for Colleges (2010)',
                        authorityMeta:
                            '1st place, Public Service Innovation; 3rd place, Information Application',
                    },
                ],
            },
        ],
    },
};

export default en;
