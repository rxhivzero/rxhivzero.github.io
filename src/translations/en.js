import image from 'image.png';

const en = {
    download: 'Download PDF',
    scanQr: 'Scan to view online',
    cvData: {
        personalData: {
            name: '施凱中 Kai',
            title: 'Senior Full Stack Engineer',
            image: image,
            contacts: [
                { type: 'email', value: 'rxhivzero@gmail.com' },
                { type: 'phone', value: '0955506959' },
                { type: 'location', value: 'Taipei, Taiwan' },
                { type: 'github', value: 'https://github.com/rxhivzero' },
                // { type: 'website', value: 'https://github.com/rxhivzero' },
                // { type: 'linkedin', value: 'linkedin.com/in/notexists' },
                // { type: 'twitter', value: 'twitter.com/404' },
            ],
        },
        sections: [
            {
                type: 'text',
                title: 'Summary',
                content:
                    'Senior full stack engineer with 12+ years of experience building web and mobile applications.\nCore stack: React, Node.js, PostgreSQL and AWS, with hands-on experience in Vue, React Native and Flutter.\nRecent focus: AI agent automation, SEO/GEO optimization and website security.\nRecent achievement: at VicOne, led the migration of a ~1,200-page trilingual corporate website from ASP.NET to an in-house CMS and static site, and built an MCP server so AI agents can operate the CMS directly.',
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
                        datesBetween: '2025.12 - Present',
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
                            "Full stack development and operation of the [VicOne corporate website](https://vicone.com/) and the [LAB R7 website](https://lab-r7.vicone.com/) for VicOne, a Trend Micro subsidiary. Led the migration from the legacy ASP.NET / SQL Server site to an in-house CMS and static site architecture, and contributed to the [automotive & Physical AI cloud security platform](https://vicone.com/products/xnexus/).\nAI agents & automated publishing: built an MCP server for the CMS (10+ tools) and Claude Skills such as /seo-skill, /geo-skill and /publish-article-skill, so AI agents can operate the back office through MCP; paste an external article URL and an AI agent scrapes the content, drafts the title, summary and hero image, maps tags and authors, and creates the article.\nSEO & GEO automation: pre-save SEO/GEO checks on every article; AI generates llms.txt and JSON-LD structured data from site content; a site-audit tool scans sitemap coverage, orphan pages, broken links and redirect chains.\nWebsite migration & in-house CMS: planned a three-phase migration (content → core pages → full site) from SQL Server to PostgreSQL with Python migration scripts, coordinating engineering, marketing and localization teams; built a multilingual CMS (English, Chinese, Japanese) with React, Node.js / Express and PostgreSQL that manages articles, tags, authors, partners, resources and 301 redirects, with one back office serving both VicOne and LAB R7.\nStatic site, CI/CD & performance: Eleventy generates a ~1,200-page trilingual site; a one-click build in the back office runs EventBridge → Lambda → an EKS build job and deploys to S3 / Amplify; built GitHub Actions CI/CD for the new site and the legacy ASP.NET (C#) site; cut full builds from 180s to 30s and shrank the Docker image npm layer from 352 MB to about 30 MB.\nWebsite security: built in XSS and injection protection during development and configured WAF and CSP; fixed issues found by vulnerability scans and worked with the security research team to keep the site's security protections up to date.\nOther projects: contributed to the frontend of [xNexus](https://vicone.com/products/xnexus/), VicOne's vehicle security operations center (VSOC) platform that helps automakers monitor security events across connected fleets and detect, investigate and respond to anomalies (React, TypeScript, Nx monorepo, multilingual UI); built the [Robotic Hacking Community website](https://robotichackingcommunity.com/) and its [Physical AI vulnerability database](https://robotichackingcommunity.com/physical-ai-vulnerability-database.html).\nTech: React, TypeScript, Eleventy, Node.js, C# ASP.NET, PostgreSQL, AWS (EKS, Lambda, EventBridge, S3, Amplify), Docker, GitHub Actions, Claude Code, Python.",
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: 'Amber Network',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2021.02 - 2024.11',
                        descriptionTags: ['React', 'Flutter', 'Vue', 'Native apps'],
                        description:
                            'Built web and mobile apps for the [Ubit Bitcoin wallet](https://ubitme.com/) and a cryptocurrency exchange, switching between React, Flutter, Vue and native mobile development as each product required while keeping quality and delivery speed consistent across platforms.\nUbit Bitcoin wallet: built a crypto payment wallet in Flutter from a single codebase for iOS, Android and web, covering send and receive, QR code payments, multi-currency support with live exchange rates, and KYC identity verification.\nCrypto exchange: built the web version in React and native iOS / Android apps, with third-party payment integration.\nMarketing & brand sites: built product landing pages and brand websites in Vue.\nPerformance & quality: owned frontend performance tuning and cross-platform compatibility testing.\nTech: React, Flutter (Dart), Vue, native iOS / Android.',
                    },
                    {
                        title: 'Frontend Lead',
                        company: 'Teaches',
                        companyWebSite: 'https://teaches.cc/',
                        companyMeta: '',
                        datesBetween: '2020.03 - 2020.11',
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
                        descriptionTags: ['React', 'React Native'],
                        description:
                            'Built the apps and web for a health and nutrition coaching platform, including [Cofit](https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342), [CofitPro](https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576) (for dietitians) and [My Fitness Factory](https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430).\nMobile apps: built iOS / Android apps in React Native and owned App Store and Google Play releases and CodePush updates.\nWeb: built web apps in React.\nHealth & community: health tracking and data management, real-time messaging, and a photo and video community.\nCommerce & payments: built e-commerce features and integrated WeChat Pay and ECPay, including payment error handling.\nTech: React, React Native.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: '邦南國際',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2017.02 - 2018.02',
                        descriptionTags: ['React', 'React Native', 'Node.js'],
                        description:
                            'Built web and mobile trading platforms for a Cambodian exchange, covering securities, options and cryptocurrency trading.\nTrading app: built iOS / Android apps in React Native.\nWeb trading platform: built the web version in React.\nTrading features: order placement and trading flows for securities, options and cryptocurrency.\nReal-time market data: real-time quotes and order placement over WebSocket, plus technical analysis charts.\nTech: React, React Native, Node.js.',
                    },
                    {
                        title: 'Software Engineer',
                        company: 'Mitake Information',
                        companyWebSite: 'https://www.mitake.com.tw/',
                        companyMeta: '',
                        datesBetween: '2015.06 - 2017.02',
                        descriptionTags: ['React', 'Node.js'],
                        description:
                            'Built web and back-office systems for brokerage trading platforms, including [E.SUN Securities smart order](https://www.esunsec.com.tw/event/smart-intro/index.html), [President Securities smart order](https://eservices.pscnet.com.tw/dm/smart-order/index.html) and [SinoPac Securities mobile trading](https://www.sinotrade.com.tw/ec/20161006/index.html).\nTrading frontend: built web apps in React, embedded in mobile apps via WebView.\nBack office: built backend services in Node.js.\nTrading & analytics: securities and options trading, plus stock data analysis and charts.\nTech: React, Node.js.',
                    },
                    {
                        title: 'Software Engineer',
                        company: 'QNAP Systems',
                        companyWebSite: 'https://www.qnap.com',
                        companyMeta: '',
                        datesBetween: '2014.10 - 2015.05',
                        descriptionTags: ['Angular', 'Node.js'],
                        description:
                            'Built the front end and admin system of [Signage Station](https://www.qnap.com/en/news/2014/qnap-launches-free-digital-signage-app-for-turbo-nas-benefiting-small-businesses-and-personal-profile-promotion), a NAS digital signage product, covering signage design, content management and remote control.\nFrontend: built the signage front end and admin console in Angular.\nBackend: built backend services in Node.js and PHP.\nSystem integration: integrated with the NAS system to control signage content remotely.\nTech: Angular, Node.js, PHP.',
                    },
                ],
            },
            {
                type: 'projects-list',
                title: 'Projects',
                description: 'Public-facing websites and apps',
                icon: 'tasks',
                groups: [
                    {
                        sectionHeader: 'VicOne',
                        description: 'React, Node.js, C# .NET, PostgreSQL, AWS',
                        items: [
                            {
                                title: 'VicOne corporate website',
                                projectUrl: 'https://vicone.com/',
                                description:
                                    'English / Chinese / Japanese, ~1,200 pages; Eleventy, in-house CMS, MCP, SEO/GEO, AWS',
                            },
                            {
                                title: 'LAB R7 website',
                                projectUrl: 'https://lab-r7.vicone.com/',
                                description:
                                    'Shares the CMS and build pipeline with vicone.com; Eleventy, Node.js',
                            },
                            {
                                title: 'xNexus vehicle security platform',
                                projectUrl: 'https://vicone.com/products/xnexus/',
                                description: 'Product frontend; React, TypeScript, Nx monorepo',
                            },
                            {
                                title: 'Robotic Hacking Community',
                                projectUrl: 'https://robotichackingcommunity.com/',
                                description: 'Hacking community website',
                            },
                            {
                                title: 'Physical AI Vulnerability Database',
                                projectUrl:
                                    'https://robotichackingcommunity.com/physical-ai-vulnerability-database.html',
                                description: 'Catalog of Physical AI vulnerabilities',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Amber Network',
                        description: 'React, Flutter, Vue, native apps',
                        items: [
                            {
                                title: 'Ubit Bitcoin wallet',
                                projectUrl: 'https://ubitme.com/',
                                description:
                                    'Crypto payment wallet: send / receive, QR payments, multi-currency with exchange rates, KYC; Flutter, cross-platform (iOS / Android / web)',
                            },
                            {
                                title: 'Crypto exchange (web and app)',
                                // projectUrl: 'https://www.maike2020.com/wap/',
                                description:
                                    'Web in React, native iOS / Android apps; third-party payment integration',
                            },
                            // {
                            //     title: '博貓遊戲APP',
                            //     projectUrl: 'https://bmnapp.com/',
                            //     description: 'React Native',
                            // },
                        ],
                    },
                    {
                        sectionHeader: 'Teaches',
                        description: 'React, Vue',
                        items: [
                            {
                                title: 'Teaches online learning platform',
                                projectUrl: 'https://teaches.cc/',
                                description:
                                    'Learning platform: course listings, live-streamed classes, course crowdfunding and checkout flows; led a frontend team of 5-8 engineers; React',
                            },
                            {
                                title: 'Teaches admin dashboard',
                                projectUrl: 'https://teaches.cc/features',
                                description:
                                    'Admin dashboard: course, user and order management; designed the frontend architecture and unified components and workflows; React',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Cofit',
                        description: 'React Native',
                        items: [
                            {
                                title: 'Cofit - My Personal Dietitian',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342',
                                description:
                                    'Health and nutrition coaching app: health tracking and data management, real-time messaging, photo and video community; React Native, released on iOS and Android with CodePush updates',
                            },
                            {
                                title: 'CofitPro - For Dietitians',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576',
                                description:
                                    'App for dietitians: member health records and data, real-time messaging with clients; React Native, released on iOS and Android',
                            },
                            {
                                title: 'My Fitness Factory',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430',
                                description:
                                    'Fitness and health tracking app: smart gym features plus workout and health data logging; React Native, released on iOS and Android',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Mitake Information',
                        description: 'React, Node.js | One trading system delivered to E.SUN, President, SinoPac and other brokers',
                        items: [
                            {
                                title: 'E.SUN Securities smart order',
                                projectUrl:
                                    'https://www.esunsec.com.tw/event/smart-intro/index.html',
                                description:
                                    'Brokerage smart order platform: securities and options order flows, stock data analysis and charts; React embedded in the app via WebView, Node.js back office',
                            },
                            {
                                title: 'President Securities smart order',
                                projectUrl: 'https://eservices.pscnet.com.tw/dm/smart-order/index.html',
                            },
                            {
                                title: 'SinoPac Securities mobile trading',
                                projectUrl: 'https://www.sinotrade.com.tw/ec/20161006/index.html',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'QNAP Systems',
                        description: 'Angular, Node.js, PHP',
                        items: [
                            {
                                title: 'QNAP NAS digital signage',
                                projectUrl: 'https://www.qnap.com/en/news/2014/qnap-launches-free-digital-signage-app-for-turbo-nas-benefiting-small-businesses-and-personal-profile-promotion',
                                description:
                                    'Front end and admin console of a NAS digital signage product: signage design, content management and remote control, integrated with the NAS system; Angular, Node.js, PHP',
                            },
                        ],
                    },
                ],
            },
            {
                type: 'common-list',
                title: 'Education',
                icon: 'graduation',
                items: [
                    {
                        title: 'National Kaohsiung University of Science and Technology',
                        authority: 'M.S. in Information Management',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2012 - 2014',
                    },
                    {
                        title: 'National Kaohsiung University of Science and Technology',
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
                            '15th Innovative Information Service Competition for Colleges (2010), Public Service Innovation category',
                        authorityMeta: '1st place',
                    },
                    {
                        authority:
                            '15th Innovative Information Service Competition for Colleges (2010), Information Application category',
                        authorityMeta: '3rd place',
                    },
                ],
            },
        ],
    },
};

export default en;
