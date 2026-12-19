/* ============================================================
   MOHAMMAD SOLTANI — interactions
   i18n · terminal · project filters & case-study dialog ·
   command palette · copy & contact form · 3D tilt / magnetic /
   spotlight / reveal / counters / cursor / clock
   ============================================================ */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const root = document.documentElement;
  const BASE_URL = 'https://mohammad-mohammad-soltani.github.io/';
  const onFaPage = root.lang === 'fa' || /\/fa(\/|\.html)?$/.test(location.pathname);
  const PAGE_URL = BASE_URL + (onFaPage ? 'fa/' : '');

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* no-op */ } },
    remove(key) { try { localStorage.removeItem(key); } catch { /* no-op */ } }
  };

  store.remove('theme');
  root.removeAttribute('data-theme');

  /* ---------------- dictionary ---------------- */
  const language = {
    en: {
      navHome: 'Home', navAbout: 'About', navServices: 'Services', navWork: 'Work', navAwards: 'Awards', navFaq: 'FAQ', navContact: 'Contact', navCta: "Let's talk",
      skipLink: 'Skip to content', menuLabel: 'Menu',
      cmdOpen: 'Quick navigation', cmdLabel: 'Quick nav',
      cmdPlaceholder: 'Jump to a section or run an action…', cmdFoot: '↑↓ Navigate · ↵ Select · Esc Close',
      cmdGroupNav: 'Sections', cmdGroupActions: 'Actions', cmdEmpty: 'No results found',
      cmdToggleToFa: 'Switch to Persian', cmdToggleToEn: 'Switch to English',
      cmdCopyEmail: 'Copy email address', cmdGithub: 'Open GitHub profile', cmdTelegram: 'Open Telegram',
      heroStatus: 'Open to projects', heroKicker: 'Crafting digital goods since — Y:2017', heroRoleLead: 'I build',
      roles: ['Web platforms', 'Clean interfaces', 'AI experiments', 'Fast systems'],
      heroScript: 'building the web, <em>beautifully.</em>',
      heroSub: 'I’m Mohammad Mohammad Soltani — a full-stack developer turning ideas into fast, thoughtful digital experiences. I build modern web products while exploring networks, machine learning, and AI.',
      heroCtaWork: 'Explore work', heroCtaContact: 'Get in touch', scrollLabel: 'Scroll',
      heroTrust1: 'Based in Isfahan, Iran', heroTrust2: 'Working worldwide', heroBasedLabel: 'Based in', heroBasedValue: 'Isfahan, Iran',
      kickerAbout: 'Who I am', kickerServices: 'What I do', kickerWork: 'Case studies', kickerAwards: 'Trophy cabinet', kickerFaq: 'Good to know', kickerContact: "Let's talk",
      servicesTitle: 'What I <em>do</em>',
      service1Title: 'Web Platforms',
      service1Desc: 'End-to-end web products with Laravel, PHP and relational databases — from data modeling and APIs to authentication, dashboards and deployment.',
      service2Title: 'Modern Interfaces',
      service2Desc: 'Fast, responsive front-ends with React, Next.js and Tailwind CSS — accessible interactions, design systems and pixel-tight layouts.',
      service3Title: 'AI &amp; Automation',
      service3Desc: 'Practical AI features and developer tools with Python, OpenCV, PyTorch and Claude — computer vision, smart assistants and workflow automation.',
      service4Title: 'Mobile Apps',
      service4Desc: 'Cross-platform apps built with React Native and Expo — native-feeling navigation, offline states, WebView shells and smooth API integration.',
      aboutTitle: 'About <em>me</em>',
      aboutIntro: "I'm <strong>Mohammad Mohammad Soltani</strong> — a <strong>full-stack web developer</strong> currently learning <strong>networking</strong> and <strong>machine learning</strong>.",
      aboutStack: 'I build modern web products with <strong>PHP, Laravel, HTML, JavaScript, CSS, Tailwind, React, Next.js, Bootstrap</strong> and <strong>Livewire</strong>. I also work with <strong>Docker</strong>, <strong>Linux</strong> and <strong>Python</strong>, backed by PostgreSQL, SQL, Redis, MySQL and MongoDB.',
      aboutAi: 'My AI toolkit includes <strong>OpenCV</strong>, <strong>PyTorch</strong> and anything that helps turn an idea into a useful AI-powered experience. Programming contests have sharpened my <span class="hl">problem-solving mindset</span> and fast-learning habits.',
      aboutNowLabel: 'Now', aboutNow: 'Learning networking, machine learning &amp; AI', stackLabel: 'Toolbox',
      statRank: 'National rank', statAwards: 'Contest awards', statCommitment: 'Commitment',
      workTitle: 'Selected <em>work</em>', filterAll: 'All', filterWeb: 'Web platforms', filterMobile: 'Mobile apps', filterTools: 'Tools &amp; open source',
      workCountLabel: 'projects', openProjectAria: 'Open project case study', caseStudy: 'Case study',
      catPlatform: 'Web platform', catWebApp: 'Web app', catMobile: 'Mobile app', catBot: 'Chat bot', catTool: 'Tool &amp; extension', catApi: 'API service', catOpenSource: 'Open source',
      projectNaghshmanTitle: 'Naghshman',
      projectNaghshmanDesc: 'A nationwide social action network for documenting and sharing people-led movements, local campaigns, media stories, and live activity across Iran.',
      projectNabzTitle: 'Nabz Jahan',
      projectNabzDesc: 'A Persian news platform bringing together updates and analysis about Iran, the region, and the world from multiple newsrooms.',
      projectClaudeTitle: 'Claude Addon Tools',
      projectClaudeDesc: 'A GNOME Shell companion for Claude Code with real-time session status, top-bar permission controls, Persian translation, and IP-based safety management.',
      projectKashoobTitle: 'Kashoob API',
      projectKashoobDesc: 'A lightweight PHP web service that exposes Kashoob music data through a clean JSON API for easy integration in apps and bots.',
      projectPhpTitle: 'Modern PHP Cheatsheet',
      projectPhpDesc: 'A practical reference for modern PHP patterns — enums, match expressions, readonly properties, named arguments and more — written for everyday projects.',
      projectFontwowTitle: 'FontWoW',
      projectFontwowDesc: 'An online typography and text-styling studio — write, style, capture, animate and share Persian and Latin text right in the browser.',
      projectNaghshmanAppTitle: 'Naghshman App',
      projectNaghshmanAppDesc: 'A cross-platform mobile client for Naghshman built with Expo, React Native and TypeScript — featuring native media picking and a focused mobile experience.',
      projectTimyTitle: 'Timy',
      projectTimyDesc: 'A cross-platform time-management app built with Expo and React Native — plan tasks, track focus sessions and review AI-powered reports.',
      projectHoorapTitle: 'Hoorap',
      projectHoorapDesc: 'A polished Expo/React Native wrapper app for Hoorap with a branded splash screen, offline detection, retry flow and seamless WebView experience.',
      projectPortfolioNextTitle: 'Portfolio UI Next.js',
      projectPortfolioNextDesc: 'A modern portfolio interface built with Next.js, TypeScript and Tailwind CSS — reusable sections, responsive layouts and a clean component structure.',
      projectKashoobBotTitle: 'Kashoob Bot',
      projectKashoobBotDesc: 'A Persian Bale messenger bot that searches Kashoob for songs and artists and sends back downloadable music right in the chat.',
      tagSocial: 'Social action', tagCampaigns: 'Campaigns', tagLiveMap: 'Live map', tagNews: 'News aggregation', tagSearch: 'Search', tagMedia: 'Media',
      tagRest: 'REST API', tagMusic: 'Music', tagReference: 'Reference', tagOpenSource: 'Open source', tagTypography: 'Typography',
      altNaghshman: 'Naghshman social action platform showing a live feed of reports and a map of Iran',
      altNabz: 'Nabz Jahan Persian news platform with headlines, market widget and category navigation',
      altClaude: 'Claude Addon Tools GNOME top-bar badge and permission popover for Claude Code',
      altKashoob: 'Kashoob API JSON response next to a music player interface',
      altPhp: 'Modern PHP Cheatsheet code editor showing PHP 8 enum and match examples',
      altFontwow: 'FontWoW Persian typography and text styling studio landing page',
      altNaghshmanApp: 'Naghshman mobile app mockup with phones showing the social action feed',
      altTimy: 'Timy mobile time management app with focus timer, tasks and AI weekly report',
      altHoorap: 'Hoorap mobile app splash screen inside a phone frame with network status cards',
      altPortfolioNext: 'Portfolio UI Next.js project shown inside a browser window mockup',
      altKashoobBot: 'Kashoob Bot Persian Bale messenger chat searching and sharing music tracks',
      moreTitle: 'More projects on GitHub', moreDesc: 'Explore the rest of my experiments, applications, and code.',
      repoHeading: 'Open-source library', repoSub: 'Smaller utilities, libraries and experiments — all public on GitHub.',
      repoAiDesc: 'Persian prompt-engineering knowledge base: golden tips, common mistakes and practical notes for working with AI models.',
      repoKarsanjDesc: 'A lightweight browser extension that restyles karsanj.net with a cleaner, more comfortable interface.',
      repoEtekafDesc: 'A Laravel web application structured with Blade views, Eloquent models and a clean MVC architecture.',
      repoWikiDesc: 'A PHP library for fetching Wikipedia articles, converting them to Markdown and supporting custom languages.',
      repoReligiousDesc: 'A Composer-ready PHP library that fetches daily prayer times from Bahesab for any city.',
      repoPhpUrlDesc: 'A tiny Composer package for reading and sanitizing URL parameters in PHP.',
      repoBaleBotDesc: 'A PHP client library for the Bale messenger Bot API with streams, messages and inline keyboards.',
      repoFileEncoderDesc: 'Encode or decode important files with a private key using a simple XOR-based PHP CLI.',
      repoEncodedRunnerDesc: 'A license-key based runner for executing encoded PHP files safely.',
      repoDownloaderDesc: 'A shell script that mirrors websites with wget, rewrites links for offline use and cleans up filenames.',
      repoBinarySearchDesc: 'An educational PHP implementation of binary search across decimal, octal and hexadecimal number systems.',
      awardsTitle: 'Contest <em>honors</em>', awardWinner: 'Winner',
      awardSadat: 'Sadat ACM Programming Contest', awardSadatOrg: 'Sadat ACM — 1st place',
      awardKharazmi: 'Kharazmi Youth Festival', awardProvincial: 'Provincial — 3rd place', awardDistrictFirst: 'District — 1st place', awardDistrictThird: 'District — 3rd place',
      faqTitle: 'Frequently asked <em>questions</em>',
      faqAsideTitle: 'Still have a <span class="hl">question</span>?', faqAsideText: 'Tell me what you are building — I usually reply within a day.', faqAsideCta: 'Ask me directly',
      faq1Q: 'What services do you offer?',
      faq1A: 'I design and build full-stack web platforms — from Laravel/PHP APIs and databases to modern React and Next.js interfaces — plus practical AI-powered features.',
      faq2Q: 'Which technologies do you work with?',
      faq2A: 'PHP, Laravel, JavaScript, React, Next.js, Tailwind CSS, Livewire, PostgreSQL, MySQL, Redis, MongoDB, Docker, Linux and Python, with OpenCV and PyTorch for AI experiments.',
      faq3Q: 'Are you available for freelance or remote work?',
      faq3A: "Yes. I'm open to freelance projects and remote collaborations. The fastest way to reach me is Telegram (@FullStackDevIR) or email.",
      faq4Q: 'Where are you based and what languages do you speak?',
      faq4A: "I'm based in Isfahan, Iran and work with clients remotely. I speak Persian (native) and English.",
      faq5Q: 'How do you approach a new project?',
      faq5A: 'I start by understanding the problem and constraints, then ship iteratively with clean architecture, measurable performance, solid SEO and an accessible interface.',
      contactTitle: 'Get in <em>touch</em>',
      contactHeadline: 'Let\'s build something <span class="hl">great</span>.',
      contactSub: "Got a project in mind? I'm ready to design and ship a website that is technically solid and genuinely enjoyable to use. Pick a channel:",
      contactGithub: 'GitHub', contactTelegram: 'Telegram', contactEmail: 'Email', contactPhone: 'Phone / SMS',
      copyGithub: 'Copy GitHub link', copyTelegram: 'Copy Telegram link', copyEmail: 'Copy email address', copyPhone: 'Copy phone number',
      copied: 'Copied to clipboard',
      formName: 'Name', formNamePh: 'Your name', formEmail: 'Email', formEmailPh: 'you@example.com',
      formMessage: 'Message', formMessagePh: 'Tell me about your project…', formSubmit: 'Send message',
      formNote: 'Opens your email app with everything pre-filled.',
      formErrName: 'Please enter your name.', formErrEmail: 'Please enter a valid email address.', formErrMessage: 'Tell me a little about your project.',
      formOpening: 'Opening your email app…', mailSubject: 'New project inquiry from', mailBodyName: 'Name', mailBodyEmail: 'Email',
      footerTagline: 'Full-stack developer crafting fast, thoughtful web experiences from Isfahan, Iran.',
      footerBuilt: 'Designed &amp; built by me', footerHint: 'Press <kbd>⌘K</kbd> anywhere', toTop: 'Back to top',
      modalClose: 'Close dialog', modalHighlights: 'Highlights', modalVisit: 'Visit project', modalPrev: 'Previous project', modalNext: 'Next project',
      pageTitle: 'Mohammad Mohammad Soltani | Full-Stack Web Developer',
      pageDescription: 'Mohammad Mohammad Soltani is a full-stack web developer building fast, modern web platforms, mobile apps and AI-powered products with PHP, Laravel, React, Next.js and React Native — based in Isfahan, Iran.'
    },
    fa: {
      navHome: 'خانه', navAbout: 'درباره من', navServices: 'خدمات', navWork: 'پروژه‌ها', navAwards: 'افتخارات', navFaq: 'سوالات', navContact: 'ارتباط', navCta: 'گفت‌وگو کنیم',
      skipLink: 'رفتن به محتوای اصلی', menuLabel: 'منو',
      cmdOpen: 'دسترسی سریع', cmdLabel: 'پرش سریع',
      cmdPlaceholder: 'رفتن به بخش یا اجرای یک کار…', cmdFoot: '↑↓ حرکت · ↵ انتخاب · Esc بستن',
      cmdGroupNav: 'بخش‌ها', cmdGroupActions: 'کارها', cmdEmpty: 'نتیجه‌ای پیدا نشد',
      cmdToggleToFa: 'تغییر به فارسی', cmdToggleToEn: 'تغییر به انگلیسی',
      cmdCopyEmail: 'کپی آدرس ایمیل', cmdGithub: 'باز کردن گیت‌هاب', cmdTelegram: 'باز کردن تلگرام',
      heroStatus: 'آماده همکاری', heroKicker: 'ساخت محصولات دیجیتال از — ۲۰۱۷', heroRoleLead: 'می‌سازم:',
      roles: ['پلتفرم‌های وب', 'رابط‌های تمیز', 'آزمایش‌های هوش مصنوعی', 'سیستم‌های سریع'],
      heroScript: 'ساختن وب، <em>به‌زیبایی.</em>',
      heroSub: 'من محمد محمد سلطانی هستم؛ توسعه‌دهنده‌ی فول‌استک وب با علاقه به ساخت تجربه‌های سریع و فکرشده‌ی دیجیتال. محصولات مدرن وب می‌سازم و در مسیر یادگیری شبکه، ماشین لرنینگ و هوش مصنوعی هستم.',
      heroCtaWork: 'دیدن پروژه‌ها', heroCtaContact: 'شروع گفت‌وگو', scrollLabel: 'پیمایش',
      heroTrust1: 'مستقر در اصفهان، ایران', heroTrust2: 'همکاری با مشتریان سراسر جهان', heroBasedLabel: 'مستقر در', heroBasedValue: 'اصفهان، ایران',
      kickerAbout: 'من کی‌ام', kickerServices: 'چه می‌کنم', kickerWork: 'نمونه‌کارها', kickerAwards: 'قفسه افتخارات', kickerFaq: 'خوب است بدانید', kickerContact: 'گفت‌وگو',
      servicesTitle: 'چه چیزهایی <em>می‌سازم</em>',
      service1Title: 'پلتفرم‌های وب',
      service1Desc: 'محصولات وب سرتاسری با Laravel، PHP و دیتابیس‌های رابطه‌ای — از مدل‌سازی داده و API تا احراز هویت، داشبورد و استقرار.',
      service2Title: 'رابط‌های مدرن',
      service2Desc: 'فرانت‌اندهای سریع و واکنش‌گرا با React، Next.js و Tailwind CSS — تعاملات در دسترس، سیستم‌های طراحی و چیدمان‌های دقیق.',
      service3Title: 'هوش مصنوعی و اتوماسیون',
      service3Desc: 'قابلیت‌های کاربردی هوش مصنوعی و ابزار توسعه با Python، OpenCV، PyTorch و Claude — بینایی ماشین، دستیارهای هوشمند و اتوماسیون گردش کار.',
      service4Title: 'اپلیکیشن‌های موبایل',
      service4Desc: 'اپ‌های چندسکویی با React Native و Expo — ناوبری با حس نیتیو، حالت‌های آفلاین، پوسته‌های WebView و یکپارچگی روان با API.',
      aboutTitle: 'درباره <em>من</em>',
      aboutIntro: 'من <strong>محمد محمد سلطانی</strong> هستم؛ یک <strong>توسعه‌دهنده‌ی فول‌استک وب</strong> که در حال یادگیری <strong>شبکه</strong> و <strong>ماشین لرنینگ</strong> است.',
      aboutStack: 'با <strong>PHP، Laravel، HTML، JavaScript، CSS، Tailwind، React، Next.js، Bootstrap</strong> و <strong>Livewire</strong> محصولات مدرن وب می‌سازم. با <strong>Docker</strong>، <strong>Linux</strong> و <strong>Python</strong> هم کار می‌کنم و با PostgreSQL، SQL، Redis، MySQL و MongoDB آشنا هستم.',
      aboutAi: 'ابزارهای هوش مصنوعی من شامل <strong>OpenCV</strong> و <strong>PyTorch</strong> است و هر چیزی را که به تبدیل یک ایده به تجربه‌ای کاربردی مبتنی بر AI کمک کند دنبال می‌کنم. مسابقات برنامه‌نویسی ذهن <span class="hl">حل مسئله</span> و یادگیری سریع من را تقویت کرده‌اند.',
      aboutNowLabel: 'الان', aboutNow: 'در حال یادگیری شبکه، ماشین لرنینگ و هوش مصنوعی', stackLabel: 'جعبه‌ابزار',
      statRank: 'رتبه کشوری', statAwards: 'افتخارات مسابقات', statCommitment: 'تعهد',
      workTitle: 'پروژه‌های <em>منتخب</em>', filterAll: 'همه', filterWeb: 'پلتفرم‌های وب', filterMobile: 'اپ‌های موبایل', filterTools: 'ابزارها و متن‌باز',
      workCountLabel: 'پروژه', openProjectAria: 'باز کردن جزئیات پروژه', caseStudy: 'جزئیات پروژه',
      catPlatform: 'پلتفرم وب', catWebApp: 'وب‌اپ', catMobile: 'اپ موبایل', catBot: 'ربات چت', catTool: 'ابزار و افزونه', catApi: 'سرویس API', catOpenSource: 'متن‌باز',
      projectNaghshmanTitle: 'نقش من',
      projectNaghshmanDesc: 'شبکه‌ای سراسری برای ثبت و روایت کنش‌های مردمی، پویش‌های محلی، پوشش رسانه‌ای و فعالیت‌های اجتماعی در سراسر ایران.',
      projectNabzTitle: 'نبض جهان',
      projectNabzDesc: 'پلتفرم خبری فارسی‌زبان برای گردآوری خبر و تحلیل درباره ایران، منطقه و جهان از چندین رسانه.',
      projectClaudeTitle: 'ابزارهای Claude Addon',
      projectClaudeDesc: 'همراهی برای Claude Code در GNOME Shell با نمایش وضعیت نشست‌ها، کنترل مجوزها از نوار بالایی، ترجمه‌ی فارسی و مدیریت ایمنی مبتنی بر IP.',
      projectKashoobTitle: 'Kashoob API',
      projectKashoobDesc: 'یک سرویس وب سبک با PHP که داده‌های موسیقی کاشوب را از طریق یک API تمیز JSON برای استفاده در اپ‌ها و ربات‌ها ارائه می‌دهد.',
      projectPhpTitle: 'چیت‌شیت PHP مدرن',
      projectPhpDesc: 'مرجعی کاربردی برای الگوهای PHP مدرن — enumها، match، پراپرتی‌های readonly، آرگومان‌های نام‌دار و بیشتر — برای پروژه‌های روزمره.',
      projectFontwowTitle: 'FontWoW',
      projectFontwowDesc: 'استودیوی آنلاین تایپوگرافی و متن‌آرایی — بنویس، استایل بده، عکس بگیر، انیمیشن بساز و متن‌های فارسی و لاتین را در مرورگر به اشتراک بگذار.',
      projectNaghshmanAppTitle: 'اپ نقش من',
      projectNaghshmanAppDesc: 'نسخه موبایلی چندسکویی نقش من با Expo، React Native و TypeScript — همراه با انتخابگر رسانه نیتیو و تجربه‌ای متمرکز برای موبایل.',
      projectTimyTitle: 'Timy',
      projectTimyDesc: 'اپلیکیشن مدیریت زمان چندسکویی با Expo و React Native — برنامه‌ریزی کارها، ثبت جلسات تمرکز و مرور گزارش‌های هوشمند مبتنی بر AI.',
      projectHoorapTitle: 'Hoorap',
      projectHoorapDesc: 'اپلیکیشن رپر Expo/React Native برای حوراپ با اسپلش اختصاصی، تشخیص آفلاین بودن، جریان تلاش مجدد و تجربه‌ای روان داخل WebView.',
      projectPortfolioNextTitle: 'Portfolio UI Next.js',
      projectPortfolioNextDesc: 'یک رابط پورتفولیوی مدرن با Next.js، TypeScript و Tailwind CSS — بخش‌های قابل استفاده مجدد، چیدمان واکنش‌گرا و ساختار کامپوننتی تمیز.',
      projectKashoobBotTitle: 'ربات کاشوب',
      projectKashoobBotDesc: 'ربات فارسی‌زبان پیام‌رسان بله که کاشوب را برای آهنگ‌ها و خواننده‌ها جست‌وجو می‌کند و موسیقی قابل دانلود را مستقیم در چت می‌فرستد.',
      tagSocial: 'کنشگری اجتماعی', tagCampaigns: 'پویش‌ها', tagLiveMap: 'نقشه زنده', tagNews: 'تجمیع خبر', tagSearch: 'جست‌وجو', tagMedia: 'رسانه',
      tagRest: 'REST API', tagMusic: 'موسیقی', tagReference: 'مرجع', tagOpenSource: 'متن‌باز', tagTypography: 'تایپوگرافی',
      altNaghshman: 'پلتفرم کنش‌های اجتماعی نقش من با فید زنده گزارش‌ها و نقشه ایران',
      altNabz: 'پلتفرم خبری نبض جهان با تیترها، ویجت بازار و دسته‌بندی اخبار',
      altClaude: 'نشان نوار بالای GNOME و پنجره مجوز ابزارهای Claude Addon برای Claude Code',
      altKashoob: 'پاسخ JSON سرویس Kashoob API در کنار رابط پخش‌کننده موسیقی',
      altPhp: 'ویرایشگر کد چیت‌شیت PHP مدرن با مثال‌های enum و match در PHP 8',
      altFontwow: 'صفحه فرود استودیوی تایپوگرافی و متن‌آرایی FontWoW',
      altNaghshmanApp: 'ماکاپ اپ موبایل نقش من با گوشی‌هایی که فید کنش‌های اجتماعی را نشان می‌دهند',
      altTimy: 'اپ مدیریت زمان Timy با تایمر تمرکز، کارها و گزارش هفتگی هوشمند',
      altHoorap: 'صفحه اسپلش اپ موبایل Hoorap داخل قاب گوشی همراه با کارت‌های وضعیت شبکه',
      altPortfolioNext: 'پروژه Portfolio UI Next.js داخل ماکاپ پنجره مرورگر',
      altKashoobBot: 'چت ربات کاشوب در پیام‌رسان بله هنگام جست‌وجو و ارسال آهنگ‌ها',
      moreTitle: 'پروژه‌های بیشتر در گیت‌هاب', moreDesc: 'باقی آزمایش‌ها، اپلیکیشن‌ها و کدهای من را در گیت‌هاب ببینید.',
      repoHeading: 'کتابخانه متن‌باز', repoSub: 'ابزارها، کتابخانه‌ها و آزمایش‌های کوچک‌تر — همه عمومی در گیت‌هاب.',
      repoAiDesc: 'پایگاه دانش فارسی مهندسی پرامپت: نکات طلایی، اشتباهات رایج و یادداشت‌های کاربردی برای کار با مدل‌های هوش مصنوعی.',
      repoKarsanjDesc: 'افزونه سبک مرورگر برای تغییر استایل و تمیزتر کردن رابط karsanj.net.',
      repoEtekafDesc: 'یک وب‌اپلیکیشن Laravel با Blade، Eloquent و معماری ساخت‌یافته MVC.',
      repoWikiDesc: 'کتابخانه PHP برای دریافت مقالات ویکی‌پدیا، تبدیل به Markdown و پشتیبانی از زبان‌های مختلف.',
      repoReligiousDesc: 'کتابخانه PHP آماده نصب با Composer برای دریافت اوقات شرعی روزانه از باحساب برای هر شهر.',
      repoPhpUrlDesc: 'پکیج کوچک Composer برای خواندن و پاک‌سازی پارامترهای URL در PHP.',
      repoBaleBotDesc: 'کلاینت PHP برای API ربات‌های پیام‌رسان بله همراه با استریم، پیام‌ها و دکمه‌های شیشه‌ای.',
      repoFileEncoderDesc: 'انکود یا دیکود فایل‌های مهم با کلید خصوصی به کمک یک ابزار ساده XOR در PHP.',
      repoEncodedRunnerDesc: 'اجراکننده فایل‌های انکودشده PHP بر پایه کلید لایسنس.',
      repoDownloaderDesc: 'اسکریپت شل برای آینه‌کردن سایت‌ها با wget، اصلاح لینک‌ها برای استفاده آفلاین و تمیز کردن نام فایل‌ها.',
      repoBinarySearchDesc: 'پیاده‌سازی آموزشی جست‌وجوی دودویی در PHP برای سیستم‌های اعداد دهدهی، هشت‌هشتی و شانزده‌شانزدهی.',
      awardsTitle: 'افتخارات <em>مسابقات</em>', awardWinner: 'برنده',
      awardSadat: 'مسابقه برنامه‌نویسی صادات ACM', awardSadatOrg: 'Sadat ACM — رتبه اول',
      awardKharazmi: 'جشنواره جوان خوارزمی', awardProvincial: 'استانی — رتبه سوم', awardDistrictFirst: 'منطقه‌ای — رتبه اول', awardDistrictThird: 'منطقه‌ای — رتبه سوم',
      faqTitle: 'سوالات <em>متداول</em>',
      faqAsideTitle: 'هنوز <span class="hl">سوالی</span> داری؟', faqAsideText: 'بگو چه چیزی می‌سازی — معمولاً ظرف یک روز پاسخ می‌دهم.', faqAsideCta: 'مستقیم بپرس',
      faq1Q: 'چه خدماتی ارائه می‌دهی؟',
      faq1A: 'پلتفرم‌های فول‌استک وب را از صفر طراحی و پیاده‌سازی می‌کنم؛ از API و دیتابیس با PHP و Laravel تا رابط‌های مدرن با React و Next.js، به‌همراه قابلیت‌های کاربردی مبتنی بر هوش مصنوعی.',
      faq2Q: 'با چه تکنولوژی‌هایی کار می‌کنی؟',
      faq2A: 'PHP، Laravel، JavaScript، React، Next.js، Tailwind CSS، Livewire، PostgreSQL، MySQL، Redis، MongoDB، Docker، Linux و Python؛ و برای پروژه‌های هوش مصنوعی از OpenCV و PyTorch استفاده می‌کنم.',
      faq3Q: 'برای پروژه فریلنس یا همکاری دورکاری در دسترس هستی؟',
      faq3A: 'بله. برای پروژه‌های فریلنس و همکاری ریموت آماده‌ام. سریع‌ترین راه ارتباط، تلگرام (@FullStackDevIR) یا ایمیل است.',
      faq4Q: 'کجا زندگی می‌کنی و به چه زبان‌هایی صحبت می‌کنی؟',
      faq4A: 'در اصفهان ایران هستم و به‌صورت دورکاری با مشتریان همکاری می‌کنم. فارسی زبان مادری‌ام است و انگلیسی را هم برای کار حرفه‌ای استفاده می‌کنم.',
      faq5Q: 'یک پروژه جدید را چطور شروع می‌کنی؟',
      faq5A: 'اول مسئله و محدودیت‌ها را دقیق بررسی می‌کنم، بعد مرحله‌به‌مرحله تحویل می‌دهم: معماری تمیز، عملکرد قابل اندازه‌گیری، سئوی کامل و رابطی در دسترس برای همه کاربران.',
      contactTitle: 'ارتباط با <em>من</em>',
      contactHeadline: 'بیایید چیزی <span class="hl">عالی</span> بسازیم.',
      contactSub: 'پروژه‌ای در ذهن دارید؟ آماده‌ام وب‌سایتی فنی، سریع و لذت‌بخش برای استفاده طراحی و منتشر کنم. یک راه ارتباطی را انتخاب کنید:',
      contactGithub: 'گیت‌هاب', contactTelegram: 'تلگرام', contactEmail: 'ایمیل', contactPhone: 'تلفن / پیامک',
      copyGithub: 'کپی لینک گیت‌هاب', copyTelegram: 'کپی لینک تلگرام', copyEmail: 'کپی آدرس ایمیل', copyPhone: 'کپی شماره تلفن',
      copied: 'در کلیپ‌بورد کپی شد',
      formName: 'نام', formNamePh: 'نام شما', formEmail: 'ایمیل', formEmailPh: 'you@example.com',
      formMessage: 'پیام', formMessagePh: 'درباره پروژه‌ات بنویس…', formSubmit: 'ارسال پیام',
      formNote: 'ایمیل‌خوان تو با متن آماده باز می‌شود.',
      formErrName: 'لطفاً نامت را وارد کن.', formErrEmail: 'لطفاً یک ایمیل معتبر وارد کن.', formErrMessage: 'کمی درباره پروژه‌ات بنویس.',
      formOpening: 'در حال باز کردن ایمیل‌خوان…', mailSubject: 'درخواست پروژه جدید از', mailBodyName: 'نام', mailBodyEmail: 'ایمیل',
      footerTagline: 'توسعه‌دهنده فول‌استک وب، سازنده تجربه‌های سریع و فکرشده از اصفهان، ایران.',
      footerBuilt: 'طراحی و توسعه با من', footerHint: 'هر جا <kbd>⌘K</kbd> را بزن', toTop: 'بازگشت به بالا',
      modalClose: 'بستن پنجره', modalHighlights: 'نکات برجسته', modalVisit: 'مشاهده پروژه', modalPrev: 'پروژه قبلی', modalNext: 'پروژه بعدی',
      pageTitle: 'محمد محمد سلطانی | توسعه‌دهنده فول‌استک وب',
      pageDescription: 'محمد محمد سلطانی، توسعه‌دهنده فول‌استک وب است که پلتفرم‌های مدرن وب، اپ‌های موبایل و محصولات مبتنی بر هوش مصنوعی را با PHP، Laravel، React، Next.js و React Native می‌سازد؛ مستقر در اصفهان، ایران.'
    }
  };

  /* ---------------- project case-study data ---------------- */
  const projectsData = {
    naghshman: {
      image: 'assets/projects/naghshman.webp', year: '2025', url: 'https://naghshman.ir', cat: 'catPlatform',
      tags: ['tagSocial', 'tagCampaigns', 'tagLiveMap'],
      en: {
        title: 'Naghshman',
        alt: 'Naghshman social action platform showing a live feed of reports and a map of Iran',
        desc: 'A nationwide social action network for documenting and sharing people-led movements, local campaigns, media stories, and live activity across Iran.',
        highlights: [
          'Nationwide social action network for documenting people-led movements',
          'Local campaigns, media stories and live map coverage across Iran',
          'Fast, responsive Persian-first interface built for high-traffic public events'
        ]
      },
      fa: {
        title: 'نقش من',
        alt: 'پلتفرم کنش‌های اجتماعی نقش من با فید زنده گزارش‌ها و نقشه ایران',
        desc: 'شبکه‌ای سراسری برای ثبت و روایت کنش‌های مردمی، پویش‌های محلی، پوشش رسانه‌ای و فعالیت‌های اجتماعی در سراسر ایران.',
        highlights: [
          'شبکه سراسری کنش‌های مردمی برای ثبت و روایت حرکت‌های اجتماعی',
          'پویش‌های محلی، روایت‌های رسانه‌ای و نقشه زنده در سراسر ایران',
          'رابط کاربری سریع و فارسی‌محور، مناسب رویدادهای پرترافیک عمومی'
        ]
      }
    },
    nabz: {
      image: 'assets/projects/nabz-jahan.webp', year: '2025', url: 'https://nabzjahan.ir/', cat: 'catPlatform',
      tags: ['tagNews', 'tagSearch', 'tagMedia'],
      en: {
        title: 'Nabz Jahan',
        alt: 'Nabz Jahan Persian news platform with headlines, market widget and category navigation',
        desc: 'A Persian news platform bringing together updates and analysis about Iran, the region, and the world from multiple newsrooms.',
        highlights: [
          'Multi-newsroom Persian news aggregation with topic-based feeds',
          'Instant search across headlines, analysis and sources',
          'Live widgets for markets and trending topics with a clean reading view'
        ]
      },
      fa: {
        title: 'نبض جهان',
        alt: 'پلتفرم خبری نبض جهان با تیترها، ویجت بازار و دسته‌بندی اخبار',
        desc: 'پلتفرم خبری فارسی‌زبان برای گردآوری خبر و تحلیل درباره ایران، منطقه و جهان از چندین رسانه.',
        highlights: [
          'تجمیع خبر از چندین تحریریه فارسی‌زبان با دسته‌بندی موضوعی',
          'جست‌وجوی سریع در تیترها، تحلیل‌ها و منابع خبری',
          'ویجت‌های زنده بازار و ترندها همراه با تجربه مطالعه تمیز'
        ]
      }
    },
    claude: {
      image: 'assets/projects/claude-addon-tools.webp', year: '2025', url: 'https://github.com/mohammad-mohammad-soltani/ClaudeAddonTools', cat: 'catTool',
      tags: ['GNOME Shell', 'Python', 'Claude Code'],
      en: {
        title: 'Claude Addon Tools',
        alt: 'Claude Addon Tools GNOME top-bar badge and permission popover for Claude Code',
        desc: 'A GNOME Shell companion for Claude Code with real-time session status, top-bar permission controls, Persian translation, and IP-based safety management.',
        highlights: [
          'Real-time Claude Code session status in the GNOME top bar',
          'Approve, deny or always-allow tool calls without leaving the desktop',
          'Persian translation via Claude Haiku and IP-based safety auto-pause',
          'GNOME 45–49 support with a graphical installer'
        ]
      },
      fa: {
        title: 'ابزارهای Claude Addon',
        alt: 'نشان نوار بالای GNOME و پنجره مجوز ابزارهای Claude Addon برای Claude Code',
        desc: 'همراهی برای Claude Code در GNOME Shell با نمایش وضعیت نشست‌ها، کنترل مجوزها از نوار بالایی، ترجمه‌ی فارسی و مدیریت ایمنی مبتنی بر IP.',
        highlights: [
          'نمایش زنده وضعیت نشست Claude Code در نوار بالای GNOME',
          'تأیید، رد یا مجوز دائمی ابزارها بدون خروج از دسکتاپ',
          'ترجمه فارسی با Claude Haiku و توقف خودکار امنیتی بر اساس IP',
          'پشتیبانی از GNOME 45 تا 49 همراه با نصب‌کننده گرافیکی'
        ]
      }
    },
    kashoob: {
      image: 'assets/projects/kashoob-api.webp', year: '2024', url: 'https://github.com/mohammad-mohammad-soltani/Kashoob-API', cat: 'catApi',
      tags: ['PHP 8', 'tagRest', 'tagMusic'],
      en: {
        title: 'Kashoob API',
        alt: 'Kashoob API JSON response next to a music player interface',
        desc: 'A lightweight PHP web service that exposes Kashoob music data through a clean JSON API for easy integration in apps and bots.',
        highlights: [
          'Simple PHP REST endpoint returning clean JSON responses',
          'Searchable track data with stream links ready for integration',
          'Lightweight architecture designed for bots, apps and quick prototypes'
        ]
      },
      fa: {
        title: 'Kashoob API',
        alt: 'پاسخ JSON سرویس Kashoob API در کنار رابط پخش‌کننده موسیقی',
        desc: 'یک سرویس وب سبک با PHP که داده‌های موسیقی کاشوب را از طریق یک API تمیز JSON برای استفاده در اپ‌ها و ربات‌ها ارائه می‌دهد.',
        highlights: [
          'اندپوینت ساده REST با PHP و پاسخ‌های JSON تمیز',
          'داده‌های قابل جست‌وجوی موسیقی همراه با لینک پخش برای ادغام سریع',
          'معماری سبک، مناسب ربات‌ها، اپلیکیشن‌ها و پروتوتایپ‌های سریع'
        ]
      }
    },
    php: {
      image: 'assets/projects/php-cheatsheet.webp', year: '2024', url: 'https://github.com/mohammad-mohammad-soltani/modern-php-cheatsheet', cat: 'catOpenSource',
      tags: ['PHP 8+', 'tagReference', 'tagOpenSource'],
      en: {
        title: 'Modern PHP Cheatsheet',
        alt: 'Modern PHP Cheatsheet code editor showing PHP 8 enum and match examples',
        desc: 'A practical reference for modern PHP patterns — enums, match expressions, readonly properties, named arguments and more — written for everyday projects.',
        highlights: [
          'Clear, copy-ready examples of modern PHP 8+ features',
          'Covers enums, match, readonly classes, named arguments and more',
          'Open-source reference built for real everyday projects'
        ]
      },
      fa: {
        title: 'چیت‌شیت PHP مدرن',
        alt: 'ویرایشگر کد چیت‌شیت PHP مدرن با مثال‌های enum و match در PHP 8',
        desc: 'مرجعی کاربردی برای الگوهای PHP مدرن — enumها، match، پراپرتی‌های readonly، آرگومان‌های نام‌دار و بیشتر — برای پروژه‌های روزمره.',
        highlights: [
          'مثال‌های شفاف و آماده کپی از قابلیت‌های PHP 8+',
          'پوشش enum، match، کلاس‌های readonly، آرگومان‌های نام‌دار و بیشتر',
          'مرجع متن‌باز، ساخته‌شده برای پروژه‌های واقعی روزمره'
        ]
      }
    },
    fontwow: {
      image: 'assets/projects/fontwow.webp', year: '2026', url: 'https://fontwow.github.io/', cat: 'catWebApp',
      tags: ['tagTypography', 'Canvas', 'PWA'],
      en: {
        title: 'FontWoW',
        alt: 'FontWoW Persian typography and text styling studio landing page',
        desc: 'An online typography and text-styling studio — write, style, capture, animate and share Persian and Latin text right in the browser.',
        highlights: [
          'Browser-based typography studio with live styling controls',
          'Export static images and animated text compositions',
          'Client-side processing — no account required, installable as an app'
        ]
      },
      fa: {
        title: 'FontWoW',
        alt: 'صفحه فرود استودیوی تایپوگرافی و متن‌آرایی FontWoW',
        desc: 'استودیوی آنلاین تایپوگرافی و متن‌آرایی — بنویس، استایل بده، عکس بگیر، انیمیشن بساز و متن‌های فارسی و لاتین را در مرورگر به اشتراک بگذار.',
        highlights: [
          'استودیوی تایپوگرافی مبتنی بر مرورگر با کنترل‌های زنده استایل',
          'خروجی تصویر ثابت و ترکیب‌های متحرک متنی',
          'پردازش سمت کلاینت — بدون نیاز به حساب کاربری، قابل نصب به‌عنوان اپ'
        ]
      }
    },
    'naghshman-app': {
      image: 'assets/projects/naghshman-app.webp', year: '2026', url: 'https://github.com/mohammad-mohammad-soltani/naghshman-apk', cat: 'catMobile',
      tags: ['React Native', 'Expo', 'TypeScript'],
      en: {
        title: 'Naghshman App',
        alt: 'Naghshman mobile app mockup with phones showing the social action feed',
        desc: 'A cross-platform mobile client for Naghshman built with Expo, React Native and TypeScript — featuring native media picking and a focused mobile experience.',
        highlights: [
          'Expo + React Native app with TypeScript',
          'Custom native media chooser module for fast uploads',
          'Shares the same social-action platform and identity as Naghshman'
        ]
      },
      fa: {
        title: 'اپ نقش من',
        alt: 'ماکاپ اپ موبایل نقش من با گوشی‌هایی که فید کنش‌های اجتماعی را نشان می‌دهند',
        desc: 'نسخه موبایلی چندسکویی نقش من با Expo، React Native و TypeScript — همراه با انتخابگر رسانه نیتیو و تجربه‌ای متمرکز برای موبایل.',
        highlights: [
          'اپلیکیشن Expo و React Native با TypeScript',
          'ماژول اختصاصی انتخابگر رسانه نیتیو برای آپلود سریع',
          'هم‌هویت با پلتفرم کنش‌های اجتماعی نقش من'
        ]
      }
    },
    timy: {
      image: 'assets/projects/timy.webp', year: '2026', url: 'https://github.com/mohammad-mohammad-soltani/Timy', cat: 'catMobile',
      tags: ['Expo', 'React Native', 'AI'],
      en: {
        title: 'Timy',
        alt: 'Timy mobile time management app with focus timer, tasks and AI weekly report',
        desc: 'A cross-platform time-management app built with Expo and React Native — plan tasks, track focus sessions and review AI-powered reports.',
        highlights: [
          'Task planning and focus tracking in a clean mobile UI',
          'AI report view that summarizes how your time was spent',
          'Built with Expo, React Native, TypeScript and NativeWind'
        ]
      },
      fa: {
        title: 'Timy',
        alt: 'اپ مدیریت زمان Timy با تایمر تمرکز، کارها و گزارش هفتگی هوشمند',
        desc: 'اپلیکیشن مدیریت زمان چندسکویی با Expo و React Native — برنامه‌ریزی کارها، ثبت جلسات تمرکز و مرور گزارش‌های هوشمند مبتنی بر AI.',
        highlights: [
          'برنامه‌ریزی کارها و پیگیری تمرکز در رابطی تمیز و موبایلی',
          'نمای گزارش هوشمند که خلاصه‌ای از نحوه گذر زمان می‌دهد',
          'ساخته‌شده با Expo، React Native، TypeScript و NativeWind'
        ]
      }
    },
    hoorap: {
      image: 'assets/projects/hoorap.webp', year: '2026', url: 'https://github.com/mohammad-mohammad-soltani/Hoorap', cat: 'catMobile',
      tags: ['React Native', 'Expo', 'WebView'],
      en: {
        title: 'Hoorap',
        alt: 'Hoorap mobile app splash screen inside a phone frame with network status cards',
        desc: 'A polished Expo/React Native wrapper app for Hoorap with a branded splash screen, offline detection, retry flow and seamless WebView experience.',
        highlights: [
          'Native splash, error and offline states with retry',
          'Network-aware WebView container built with Expo',
          'Clean React Native architecture ready for EAS builds'
        ]
      },
      fa: {
        title: 'Hoorap',
        alt: 'صفحه اسپلش اپ موبایل Hoorap داخل قاب گوشی همراه با کارت‌های وضعیت شبکه',
        desc: 'اپلیکیشن رپر Expo/React Native برای حوراپ با اسپلش اختصاصی، تشخیص آفلاین بودن، جریان تلاش مجدد و تجربه‌ای روان داخل WebView.',
        highlights: [
          'اسپلش نیتیو، حالت خطا و آفلاین همراه با تلاش مجدد',
          'پوسته WebView هوشمند نسبت به شبکه با Expo',
          'معماری تمیز React Native آماده برای بیلد با EAS'
        ]
      }
    },
    'portfolio-next': {
      image: 'assets/projects/portfolio-next.webp', year: '2026', url: 'https://github.com/mohammad-mohammad-soltani/PortfolioUiNextJS', cat: 'catOpenSource',
      tags: ['Next.js', 'TypeScript', 'Tailwind'],
      en: {
        title: 'Portfolio UI Next.js',
        alt: 'Portfolio UI Next.js project shown inside a browser window mockup',
        desc: 'A modern portfolio interface built with Next.js, TypeScript and Tailwind CSS — reusable sections, responsive layouts and a clean component structure.',
        highlights: [
          'Next.js App Router with TypeScript and Tailwind CSS',
          'Modular portfolio sections ready to customize',
          'Responsive, accessible UI foundation for personal sites'
        ]
      },
      fa: {
        title: 'Portfolio UI Next.js',
        alt: 'پروژه Portfolio UI Next.js داخل ماکاپ پنجره مرورگر',
        desc: 'یک رابط پورتفولیوی مدرن با Next.js، TypeScript و Tailwind CSS — بخش‌های قابل استفاده مجدد، چیدمان واکنش‌گرا و ساختار کامپوننتی تمیز.',
        highlights: [
          'Next.js App Router همراه با TypeScript و Tailwind CSS',
          'بخش‌های ماژولار پورتفولیو آماده شخصی‌سازی',
          'پایه رابط واکنش‌گرا و در دسترس برای سایت‌های شخصی'
        ]
      }
    },
    'kashoob-bot': {
      image: 'assets/projects/kashoob-bot.webp', year: '2025', url: 'https://github.com/mohammad-mohammad-soltani/Kashoob-Bot', cat: 'catBot',
      tags: ['PHP', 'Bale Bot', 'tagMusic'],
      en: {
        title: 'Kashoob Bot',
        alt: 'Kashoob Bot Persian Bale messenger chat searching and sharing music tracks',
        desc: 'A Persian Bale messenger bot that searches Kashoob for songs and artists and sends back downloadable music right in the chat.',
        highlights: [
          'Search songs and artists from Bale chat',
          'Downloads and returns tracks through a simple PHP bot',
          'Companion to the Kashoob API project'
        ]
      },
      fa: {
        title: 'ربات کاشوب',
        alt: 'چت ربات کاشوب در پیام‌رسان بله هنگام جست‌وجو و ارسال آهنگ‌ها',
        desc: 'ربات فارسی‌زبان پیام‌رسان بله که کاشوب را برای آهنگ‌ها و خواننده‌ها جست‌وجو می‌کند و موسیقی قابل دانلود را مستقیم در چت می‌فرستد.',
        highlights: [
          'جست‌وجوی آهنگ و خواننده از داخل چت بله',
          'دانلود و ارسال آهنگ‌ها با یک ربات ساده PHP',
          'مکمل پروژه Kashoob API'
        ]
      }
    }
  };
  const projectOrder = ['naghshman', 'nabz', 'fontwow', 'claude', 'naghshman-app', 'timy', 'hoorap', 'portfolio-next', 'kashoob', 'php', 'kashoob-bot'];

  /* ---------------- terminal outputs ---------------- */
  const terminalOutputs = {
    whoami: [
      '<span class="p">$</span><span class="cmd">whoami</span>',
      '<span class="cmt">// Full-stack developer &amp; competitive programmer</span>',
      '<span class="k">const</span> <span class="cmd">mohammad</span> = {',
      '  role: <span class="s">"Full-Stack Web Developer"</span>,',
      '  learning: [<span class="s">"Networking"</span>, <span class="s">"Machine Learning"</span>],',
      '  web: [<span class="s">"PHP"</span>, <span class="s">"Laravel"</span>, <span class="s">"HTML"</span>, <span class="s">"CSS"</span>, <span class="s">"JavaScript"</span>],',
      '  modernWeb: [<span class="s">"Tailwind"</span>, <span class="s">"React"</span>, <span class="s">"Next.js"</span>, <span class="s">"Bootstrap"</span>, <span class="s">"Livewire"</span>],',
      '  systems: [<span class="s">"Docker"</span>, <span class="s">"Linux"</span>, <span class="s">"Networking"</span>, <span class="s">"Python"</span>],',
      '  databases: [<span class="s">"PostgreSQL"</span>, <span class="s">"SQL"</span>, <span class="s">"Redis"</span>, <span class="s">"MySQL"</span>, <span class="s">"MongoDB"</span>],',
      '  ai: [<span class="s">"OpenCV"</span>, <span class="s">"PyTorch"</span>, <span class="s">"Anything with AI"</span>],',
      '  mission: <span class="s">"build useful things and keep learning"</span>',
      '};',
      '<span class="p">$</span><span class="cmd">status</span> <span class="cmt"># ready for new projects</span>'
    ],
    stack: [
      '<span class="p">$</span><span class="cmd">stack --list</span>',
      '<span class="cmt">// tools I use to design, build and ship</span>',
      '<span class="violet">frontend</span>  <span class="s">HTML</span> · <span class="s">CSS</span> · <span class="s">JavaScript</span> · <span class="s">Tailwind</span> · <span class="s">React</span> · <span class="s">Next.js</span> · <span class="s">Bootstrap</span>',
      '<span class="violet">backend</span>   <span class="s">PHP</span> · <span class="s">Laravel</span> · <span class="s">Livewire</span> · <span class="s">REST APIs</span>',
      '<span class="violet">data</span>      <span class="s">PostgreSQL</span> · <span class="s">MySQL</span> · <span class="s">SQL</span> · <span class="s">Redis</span> · <span class="s">MongoDB</span>',
      '<span class="violet">systems</span>   <span class="s">Docker</span> · <span class="s">Linux</span> · <span class="s">Networking</span> · <span class="s">Python</span>',
      '<span class="violet">ai</span>        <span class="s">OpenCV</span> · <span class="s">PyTorch</span> · <span class="s">Claude Code</span>',
      '',
      '<span class="p">$</span><span class="cmd">cat</span> currently-learning.txt',
      '  → <span class="cyan">networking fundamentals</span>',
      '  → <span class="cyan">machine learning &amp; deep learning</span>',
      '  → <span class="cyan">applied AI for real products</span>',
      '',
      '<span class="p">$</span><span class="cmd">status</span> <span class="cmt"># always shipping, always learning</span>'
    ],
    awards: [
      '<span class="p">$</span><span class="cmd">awards --list</span>',
      '<span class="cmt">// programming contest honors</span>',
      '<span class="num">2025</span>  <span class="cyan">●</span>  <span class="cmd">Sadat ACM Programming Contest</span>  <span class="s">— 1st place</span>',
      '<span class="num">2024</span>  <span class="cyan">●</span>  <span class="cmd">Kharazmi Youth Festival</span>  <span class="s">— Provincial, 3rd place</span>',
      '<span class="num">2024</span>  <span class="cyan">●</span>  <span class="cmd">Kharazmi Youth Festival</span>  <span class="s">— District, 1st place</span>',
      '<span class="num">2023</span>  <span class="cyan">●</span>  <span class="cmd">Kharazmi Youth Festival</span>  <span class="s">— District, 3rd place</span>',
      '',
      '<span class="cmt">// contests sharpened my problem-solving mindset</span>',
      '<span class="cmt">// and fast-learning habits under pressure.</span>',
      '',
      '<span class="p">$</span><span class="cmd">status</span> <span class="cmt"># 1 national rank · 4+ awards</span>'
    ],
    contact: [
      '<span class="p">$</span><span class="cmd">contact --open</span>',
      '<span class="cmt">// pick a channel, I usually reply within a day</span>',
      '<span class="violet">github</span>    <span class="s">github.com/mohammad-mohammad-soltani</span>',
      '<span class="violet">telegram</span>  <span class="s">@FullStackDevIR</span>',
      '<span class="violet">email</span>     <span class="s">mypc264fm@gmail.com</span>',
      '<span class="violet">phone</span>     <span class="s">+98 914 027 5311</span>',
      '',
      '<span class="cmt">// based in Isfahan, Iran · working remotely</span>',
      '<span class="cmt">// Persian (native) · English (professional)</span>',
      '',
      '<span class="p">$</span><span class="cmd">status</span> <span class="cmt"># open to freelance &amp; remote projects</span>'
    ]
  };

  /* ---------------- helpers ---------------- */
  const pad2 = n => String(n).padStart(2, '0');
  const toFaDigits = str => String(str).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const setMeta = (attr, name, content) => {
    const el = document.querySelector(`meta[${attr}="${name}"]`);
    if (el) el.setAttribute('content', content);
  };

  /* ---------------- marquee ---------------- */
  const marqueeTrack = document.getElementById('marqueeTrack');
  const marqueeGroup = marqueeTrack?.querySelector('.marquee-group');
  function syncMarquee() {
    if (!marqueeTrack || !marqueeGroup) return;
    const width = marqueeGroup.getBoundingClientRect().width;
    if (!width) return;
    marqueeTrack.style.setProperty('--marquee-shift', `${width}px`);
    marqueeTrack.style.setProperty('--marquee-duration', `${Math.max(9, width / 100)}s`);
  }
  window.addEventListener('resize', syncMarquee, { passive: true });
  document.fonts?.ready.then(syncMarquee);
  syncMarquee();

  /* ---------------- DOM refs ---------------- */
  const langToggle = document.getElementById('langToggle');
  const progress = document.getElementById('progress');
  const scrollHint = document.querySelector('.scroll-hint');
  const topbar = document.querySelector('.topbar');
  const cursor = document.getElementById('cursor');
  const pointerGlow = document.getElementById('pointerGlow');
  const heroClock = document.getElementById('heroClock');
  const roleRotator = document.getElementById('roleRotator');
  const terminalBody = document.getElementById('terminalBody');
  const termTabs = [...document.querySelectorAll('.term-tab')];
  const projectDialog = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCat = document.getElementById('modalCat');
  const modalYear = document.getElementById('modalYear');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalLink = document.getElementById('modalLink');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const filterButtons = [...document.querySelectorAll('.filter')];
  const projectCells = [...document.querySelectorAll('.project-cell')];
  const workCount = document.getElementById('workCount');
  const toast = document.getElementById('toast');
  const toTop = document.getElementById('toTop');
  const contactForm = document.getElementById('contactForm');
  const cmdk = document.getElementById('cmdk');
  const cmdTrigger = document.getElementById('cmdTrigger');
  const cmdkInput = document.getElementById('cmdkInput');
  const cmdkList = document.getElementById('cmdkList');
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');

  let currentLang = 'en';
  let activeProjectId = null;
  let lastModalTrigger = null;
  let activeFilter = 'all';
  let toastTimer = null;

  /* ---------------- language ---------------- */
  function setLanguage(lang) {
    lang = lang === 'fa' ? 'fa' : 'en';
    currentLang = lang;
    const dict = language[lang];
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-fa', lang === 'fa');
    document.body.classList.toggle('is-en', lang !== 'fa');
    document.body.classList.add('language-ready');

    document.title = dict.pageTitle;
    setMeta('name', 'description', dict.pageDescription);
    setMeta('property', 'og:title', dict.pageTitle);
    setMeta('property', 'og:description', dict.pageDescription);
    const isFa = lang === 'fa';
    const ogImage = BASE_URL + (isFa ? 'assets/og-cover-fa.jpg' : 'assets/og-cover.jpg');
    const ogImageAlt = isFa ? 'محمد محمد سلطانی — توسعه‌دهنده فول‌استک وب' : 'Mohammad Mohammad Soltani — Full-Stack Web Developer';
    setMeta('property', 'og:locale', isFa ? 'fa_IR' : 'en_US');
    setMeta('property', 'og:url', PAGE_URL);
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:image:secure_url', ogImage);
    setMeta('property', 'og:image:alt', ogImageAlt);
    setMeta('name', 'twitter:title', dict.pageTitle);
    setMeta('name', 'twitter:description', dict.pageDescription);
    setMeta('name', 'twitter:image', ogImage);
    setMeta('name', 'twitter:image:alt', ogImageAlt);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = PAGE_URL;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const value = dict[el.dataset.i18nAria];
      if (value !== undefined) el.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value !== undefined) el.setAttribute('placeholder', value);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const value = dict[el.dataset.i18nAlt];
      if (value !== undefined) el.setAttribute('alt', value);
    });

    if (langToggle) {
      langToggle.removeAttribute('aria-pressed');
      langToggle.setAttribute('href', isFa ? '../' : 'fa/');
      langToggle.setAttribute('hreflang', isFa ? 'en' : 'fa');
      langToggle.setAttribute('aria-label', isFa ? 'Switch to English' : 'Switch to Persian');
      langToggle.innerHTML = isFa
        ? '<span>EN</span><span class="lang-divider">/</span><span class="lang-active">FA</span>'
        : '<span class="lang-active">EN</span><span class="lang-divider">/</span><span>FA</span>';
    }

    syncMarquee();
    document.fonts?.ready.then(syncMarquee);
    startRoles();
    updateWorkCount();
    if (activeProjectId && projectDialog?.open) renderProject(activeProjectId);
    if (cmdkOpen) { cmdActive = 0; renderCmdList(); }
    document.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
    document.querySelectorAll('#contactForm [aria-invalid]').forEach(el => el.setAttribute('aria-invalid', 'false'));
  }

  langToggle?.addEventListener('click', () => {
    // Static pages: remember the explicit choice, then let the link navigate.
    store.set('lang_pref', currentLang === 'fa' ? 'en' : 'fa');
  });

  /* ---------------- mobile nav ---------------- */
  function closeNav() {
    nav?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }
  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') !== 'true';
    navToggle.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) {
      closeNav();
      navToggle?.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeNav();
  }, { passive: true });

  /* ---------------- hero clock ---------------- */
  function updateClock() {
    if (!heroClock) return;
    try {
      const time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date());
      heroClock.textContent = `${time} IRST`;
    } catch {
      heroClock.textContent = 'IRST';
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  /* ---------------- role rotator ---------------- */
  let roleIndex = 0;
  let roleTimer = null;
  let roleSwapTimer = null;
  function startRoles() {
    if (!roleRotator) return;
    window.clearInterval(roleTimer);
    window.clearTimeout(roleSwapTimer);
    const roles = (language[currentLang] || language.en).roles || [];
    roleIndex = 0;
    roleRotator.textContent = roles[0] || '';
    roleRotator.classList.remove('swap');
    if (reduceMotion || roles.length < 2) return;
    roleTimer = window.setInterval(() => {
      if (document.hidden) return;
      roleRotator.classList.add('swap');
      roleSwapTimer = window.setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleRotator.textContent = roles[roleIndex];
        roleRotator.classList.remove('swap');
      }, 330);
    }, 2800);
  }

  /* ---------------- interactive terminal ---------------- */
  function renderTerminal(cmd) {
    if (!terminalBody || !terminalOutputs[cmd]) return;
    terminalBody.innerHTML = terminalOutputs[cmd]
      .map((line, i) => `<p class="ln term-line" style="--i:${i}">${line || '&nbsp;'}${i === terminalOutputs[cmd].length - 1 ? ' <span class="cursor-block"></span>' : ''}</p>`)
      .join('');
  }
  function selectTermTab(tab) {
    termTabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    renderTerminal(tab.dataset.cmd);
  }
  termTabs.forEach(tab => {
    tab.addEventListener('click', () => selectTermTab(tab));
    tab.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const idx = termTabs.indexOf(tab);
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = termTabs[(idx + dir + termTabs.length) % termTabs.length];
      next.focus();
      selectTermTab(next);
    });
  });

  /* ---------------- project filters ---------------- */
  function updateWorkCount() {
    if (!workCount) return;
    const visible = projectCells.filter(c => !c.hidden).length;
    const dict = language[currentLang] || language.en;
    const num = currentLang === 'fa' ? toFaDigits(pad2(visible)) : pad2(visible);
    workCount.textContent = `${num} ${dict.workCountLabel}`;
  }
  function applyFilter(filter) {
    activeFilter = filter;
    filterButtons.forEach(btn => {
      const on = btn.dataset.filter === filter;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    projectCells.forEach(cell => {
      const show = filter === 'all' || cell.dataset.category === filter;
      cell.hidden = !show;
      const card = cell.querySelector('.project-card');
      if (show && card) {
        card.classList.remove('card-in');
        void card.offsetWidth;
        card.classList.add('card-in');
      }
    });
    updateWorkCount();
  }
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  /* ---------------- project dialog ---------------- */
  function renderProject(id) {
    const project = projectsData[id];
    if (!project || !projectDialog) return;
    const dict = language[currentLang] || language.en;
    const data = project[currentLang] || project.en;
    activeProjectId = id;
    if (modalImage) {
      modalImage.src = (onFaPage ? '../' : '') + project.image;
      modalImage.alt = data.alt;
    }
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;
    if (modalCat) modalCat.textContent = dict[project.cat] || '';
    if (modalYear) modalYear.textContent = project.year;
    if (modalHighlights) modalHighlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
    if (modalTags) {
      modalTags.innerHTML = project.tags.map(tag => `<span>${dict[tag] ?? tag}</span>`).join('');
    }
    if (modalLink) modalLink.href = project.url;
  }
  function openProject(id, trigger) {
    if (!projectDialog) return;
    lastModalTrigger = trigger || document.activeElement;
    renderProject(id);
    if (typeof projectDialog.showModal === 'function') projectDialog.showModal();
    else projectDialog.setAttribute('open', '');
    document.body.classList.add('modal-open');
  }
  function closeProject() {
    if (!projectDialog) return;
    if (typeof projectDialog.close === 'function') projectDialog.close();
    else {
      projectDialog.removeAttribute('open');
      document.body.classList.remove('modal-open');
    }
  }
  function stepProject(dir) {
    if (!activeProjectId) return;
    const idx = projectOrder.indexOf(activeProjectId);
    const next = projectOrder[(idx + dir + projectOrder.length) % projectOrder.length];
    renderProject(next);
  }
  document.querySelectorAll('[data-open-project]').forEach(btn => {
    btn.addEventListener('click', () => openProject(btn.dataset.openProject, btn));
  });
  projectDialog?.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeProject);
  });
  projectDialog?.addEventListener('click', e => {
    if (e.target === projectDialog) closeProject();
  });
  projectDialog?.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    activeProjectId = null;
    if (lastModalTrigger instanceof HTMLElement) lastModalTrigger.focus();
  });
  modalPrev?.addEventListener('click', () => stepProject(-1));
  modalNext?.addEventListener('click', () => stepProject(1));
  projectDialog?.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stepProject(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepProject(-1); }
  });

  /* ---------------- copy to clipboard + toast ---------------- */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch { /* fallback below */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy);
      if (!ok) return;
      btn.classList.add('copied');
      window.setTimeout(() => btn.classList.remove('copied'), 1600);
      showToast((language[currentLang] || language.en).copied);
    });
  });

  /* ---------------- contact form ---------------- */
  if (contactForm) {
    const fields = [
      { el: document.getElementById('cfName'), err: document.getElementById('cfNameErr'), key: 'formErrName', valid: v => v.trim().length >= 2 },
      { el: document.getElementById('cfEmail'), err: document.getElementById('cfEmailErr'), key: 'formErrEmail', valid: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) },
      { el: document.getElementById('cfMessage'), err: document.getElementById('cfMessageErr'), key: 'formErrMessage', valid: v => v.trim().length >= 10 }
    ];
    const setFieldError = (field, message) => {
      if (!field.el || !field.err) return;
      field.err.textContent = message || '';
      field.el.setAttribute('aria-invalid', message ? 'true' : 'false');
    };
    fields.forEach(field => {
      field.el?.addEventListener('input', () => setFieldError(field, ''));
    });
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const dict = language[currentLang] || language.en;
      let firstInvalid = null;
      fields.forEach(field => {
        if (!field.el) return;
        if (!field.valid(field.el.value)) {
          setFieldError(field, dict[field.key]);
          if (!firstInvalid) firstInvalid = field.el;
        } else {
          setFieldError(field, '');
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      const name = fields[0].el.value.trim();
      const email = fields[1].el.value.trim();
      const message = fields[2].el.value.trim();
      const subject = `${dict.mailSubject} ${name}`;
      const body = `${dict.mailBodyName}: ${name}\n${dict.mailBodyEmail}: ${email}\n\n${message}`;
      window.location.href = `mailto:mypc264fm@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast(dict.formOpening);
    });
  }

  /* ---------------- FAQ accordion ---------------- */
  const faqItems = [...document.querySelectorAll('.faq-item')];
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach(other => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------------- command palette ---------------- */
  let cmdItems = [];
  let cmdActive = 0;
  let cmdkOpen = false;
  let lastCmdTrigger = null;

  function buildCmdData() {
    const dict = language[currentLang] || language.en;
    const sections = [
      { label: dict.navHome, href: '#top', icon: '◆', hint: '00' },
      { label: dict.navAbout, href: '#about', icon: '01', hint: '01' },
      { label: dict.navServices, href: '#services', icon: '02', hint: '02' },
      { label: dict.navWork, href: '#work', icon: '03', hint: '03' },
      { label: dict.navAwards, href: '#awards', icon: '04', hint: '04' },
      { label: dict.navFaq, href: '#faq', icon: '05', hint: '05' },
      { label: dict.navContact, href: '#contact', icon: '06', hint: '06' }
    ];
    const actions = [
      {
        label: currentLang === 'fa' ? dict.cmdToggleToEn : dict.cmdToggleToFa,
        icon: 'FA', hint: '↵',
        action: () => {
          store.set('lang_pref', currentLang === 'fa' ? 'en' : 'fa');
          window.location.href = currentLang === 'fa' ? '../' : 'fa/';
        }
      },
      {
        label: dict.cmdCopyEmail, icon: '✉', hint: '↵',
        action: async () => {
          const ok = await copyText('mypc264fm@gmail.com');
          if (ok) showToast(dict.copied);
        }
      },
      {
        label: dict.cmdGithub, icon: 'GH', hint: '↗',
        action: () => window.open('https://github.com/mohammad-mohammad-soltani', '_blank', 'noopener,noreferrer')
      },
      {
        label: dict.cmdTelegram, icon: 'TG', hint: '↗',
        action: () => window.open('https://t.me/FullStackDevIR', '_blank', 'noopener,noreferrer')
      }
    ];
    return { sections, actions };
  }

  function renderCmdList() {
    if (!cmdkList) return;
    const dict = language[currentLang] || language.en;
    const { sections, actions } = buildCmdData();
    const query = (cmdkInput?.value || '').trim().toLowerCase();
    const match = item => !query || item.label.toLowerCase().includes(query);
    const filteredSections = sections.filter(match);
    const filteredActions = actions.filter(match);
    cmdItems = [...filteredSections, ...filteredActions];
    if (cmdActive >= cmdItems.length) cmdActive = Math.max(0, cmdItems.length - 1);
    let html = '';
    if (filteredSections.length) {
      html += `<li class="cmdk-group" role="presentation">${dict.cmdGroupNav}</li>`;
      filteredSections.forEach((item, i) => {
        const on = i === cmdActive;
        html += `<li class="cmdk-item${on ? ' active' : ''}" role="option" aria-selected="${on}" data-idx="${i}"><span class="ci">${item.icon}</span><span>${item.label}</span><span class="hint">${item.hint}</span></li>`;
      });
    }
    if (filteredActions.length) {
      const offset = filteredSections.length;
      html += `<li class="cmdk-group" role="presentation">${dict.cmdGroupActions}</li>`;
      filteredActions.forEach((item, i) => {
        const idx = offset + i;
        const on = idx === cmdActive;
        html += `<li class="cmdk-item${on ? ' active' : ''}" role="option" aria-selected="${on}" data-idx="${idx}"><span class="ci">${item.icon}</span><span>${item.label}</span><span class="hint">${item.hint}</span></li>`;
      });
    }
    if (!cmdItems.length) html = `<li class="cmdk-empty">${dict.cmdEmpty}</li>`;
    cmdkList.innerHTML = html;
    cmdkList.querySelector('.cmdk-item.active')?.scrollIntoView({ block: 'nearest' });
  }

  function openCmdk(trigger) {
    if (!cmdk) return;
    lastCmdTrigger = trigger || document.activeElement;
    cmdk.hidden = false;
    cmdkOpen = true;
    cmdTrigger?.setAttribute('aria-expanded', 'true');
    if (cmdkInput) cmdkInput.value = '';
    cmdActive = 0;
    renderCmdList();
    requestAnimationFrame(() => cmdkInput?.focus());
  }
  function closeCmdk() {
    if (!cmdk || cmdk.hidden) return;
    cmdk.hidden = true;
    cmdkOpen = false;
    cmdTrigger?.setAttribute('aria-expanded', 'false');
    if (lastCmdTrigger instanceof HTMLElement) lastCmdTrigger.focus();
  }
  function activateCmdItem(item) {
    if (!item) return;
    closeCmdk();
    if (item.href) {
      const target = item.href === '#top' ? document.body : document.querySelector(item.href);
      if (target) {
        const top = item.href === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
        if (item.href !== '#top') history.replaceState(null, '', item.href);
      }
    } else if (typeof item.action === 'function') {
      item.action();
    }
  }

  cmdTrigger?.addEventListener('click', () => openCmdk(cmdTrigger));
  cmdk?.querySelectorAll('[data-cmdk-close]').forEach(el => el.addEventListener('click', closeCmdk));
  cmdkInput?.addEventListener('input', () => { cmdActive = 0; renderCmdList(); });
  cmdkInput?.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdItems.length) cmdActive = (cmdActive + 1) % cmdItems.length;
      renderCmdList();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdItems.length) cmdActive = (cmdActive - 1 + cmdItems.length) % cmdItems.length;
      renderCmdList();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activateCmdItem(cmdItems[cmdActive]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeCmdk();
    } else if (e.key === 'Tab') {
      e.preventDefault();
    }
  });
  cmdkList?.addEventListener('click', e => {
    const item = e.target instanceof Element ? e.target.closest('.cmdk-item') : null;
    if (!item) return;
    const idx = Number(item.dataset.idx);
    activateCmdItem(cmdItems[idx]);
  });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkOpen) closeCmdk();
      else openCmdk(cmdTrigger);
    }
  });

  /* ---------------- custom cursor ---------------- */
  if (cursor && !isTouch && !reduceMotion) {
    let x = -100, y = -100, cx = -100, cy = -100;
    window.addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      cursor.classList.add('on');
      const target = e.target instanceof Element ? e.target : null;
      const labelEl = target?.closest('[data-cursor]');
      const hot = target?.closest('a, button, summary, input, textarea, label');
      cursor.classList.toggle('has-label', Boolean(labelEl));
      cursor.classList.toggle('hot', Boolean(hot) && !labelEl);
    }, { passive: true });
    window.addEventListener('pointerleave', () => cursor.classList.remove('on'));
    (function loop() {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- pointer glow ---------------- */
  if (pointerGlow && !isTouch && !reduceMotion) {
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let gx = tx, gy = ty;
    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      pointerGlow.classList.add('on');
    }, { passive: true });
    window.addEventListener('pointerleave', () => pointerGlow.classList.remove('on'), { passive: true });
    (function glowLoop() {
      gx += (tx - gx) * 0.075;
      gy += (ty - gy) * 0.075;
      pointerGlow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      requestAnimationFrame(glowLoop);
    })();
  }

  /* ---------------- 3D tilt ---------------- */
  document.querySelectorAll('.tilt').forEach(el => {
    if (reduceMotion || isTouch) return;
    const MAX = 12;
    let raf = null, tx = 0, ty = 0;
    const apply = () => {
      el.style.transform = `perspective(700px) rotateX(${ty}deg) rotateY(${tx}deg) translateY(0.02em)`;
      raf = null;
    };
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tx = px * MAX; ty = -py * MAX;
      el.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
      el.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  });

  /* ---------------- magnetic buttons ---------------- */
  if (!reduceMotion && !isTouch) {
    document.querySelectorAll('.magnetic').forEach(el => {
      const strength = 0.26;
      let raf = null, mx = 0, my = 0;
      const apply = () => { el.style.transform = `translate(${mx}px, ${my}px)`; raf = null; };
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        mx = (e.clientX - r.left - r.width / 2) * strength;
        my = (e.clientY - r.top - r.height / 2) * strength;
        if (!raf) raf = requestAnimationFrame(apply);
      });
      el.addEventListener('pointerleave', () => {
        mx = 0; my = 0;
        el.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)';
        if (!raf) raf = requestAnimationFrame(apply);
        window.setTimeout(() => { el.style.transition = ''; }, 500);
      });
    });
  }

  /* ---------------- spotlight cards ---------------- */
  if (!isTouch) {
    document.querySelectorAll('.spot-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver(entries => {
      for (const en of entries) {
        if (en.isIntersecting) {
          en.target.classList.add('revealed');
          ro.unobserve(en.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(el => ro.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('revealed'));
  }

  /* ---------------- animated counters ---------------- */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver(entries => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        cio.unobserve(en.target);
        const el = en.target;
        const target = parseInt(el.dataset.count, 10) || 0;
        const sup = el.querySelector('sup');
        if (reduceMotion || target === 0) {
          el.textContent = String(target);
          if (sup) el.appendChild(sup);
          continue;
        }
        const t0 = performance.now(), DUR = 1200;
        (function step(now) {
          const p = Math.min((now - t0) / DUR, 1);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 4))));
          if (sup) el.appendChild(sup);
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      }
    }, { threshold: 0.6 });
    counters.forEach(c => cio.observe(c));
  } else {
    counters.forEach(el => {
      const sup = el.querySelector('sup');
      el.textContent = el.dataset.count || '0';
      if (sup) el.appendChild(sup);
    });
  }

  /* ---------------- nav state + scroll progress ---------------- */
  const sections = ['about', 'services', 'work', 'awards', 'faq', 'contact']
    .map(id => ({ id, el: document.getElementById(id) }))
    .filter(s => s.el);
  const navLinks = document.querySelectorAll('[data-nav]');
  const setActive = id => {
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  };

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    scrollHint?.classList.toggle('gone', window.scrollY > 60);
    topbar?.classList.toggle('scrolled', window.scrollY > 8);
    toTop?.classList.toggle('show', window.scrollY > 600);

    let current = '';
    for (const s of sections) {
      if (s.el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = s.id;
    }
    setActive(current);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.querySelector('.logo')?.focus({ preventScroll: true });
  });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    if (a.classList.contains('skip-link')) return;
    a.addEventListener('click', e => {
      const hash = a.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = hash === '#top' ? document.body : document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      const top = hash === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (hash !== '#top') history.replaceState(null, '', hash);
      closeNav();
    });
  });

  /* ---------------- IP / preference routing ---------------- */
  const BOT_RE = /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|discordbot|applebot|googlebot|yandex/i;

  async function detectCountry() {
    try {
      const cached = sessionStorage.getItem('geo_country');
      if (cached) return cached;
    } catch { /* storage blocked */ }
    const endpoints = [
      { url: 'https://api.country.is/', pick: d => d && d.country },
      { url: 'https://get.geojs.io/v1/ip/country.json', pick: d => d && d.country }
    ];
    for (const endpoint of endpoints) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2600);
        const res = await fetch(endpoint.url, {
          signal: controller.signal,
          headers: { Accept: 'application/json' }
        });
        clearTimeout(timer);
        if (!res.ok) continue;
        const data = await res.json();
        const code = String(endpoint.pick(data) || '').toUpperCase();
        if (/^[A-Z]{2}$/.test(code)) {
          try { sessionStorage.setItem('geo_country', code); } catch { /* ignore */ }
          return code;
        }
      } catch { /* try next endpoint */ }
    }
    return '';
  }

  async function maybeAutoRoute() {
    if (navigator.webdriver || BOT_RE.test(navigator.userAgent)) return;
    const params = new URLSearchParams(location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'fa') {
      store.set('lang_pref', 'fa');
      if (!onFaPage) location.replace('fa/' + location.hash);
      return;
    }
    if (paramLang === 'en') {
      store.set('lang_pref', 'en');
      if (onFaPage) location.replace('../' + location.hash);
      return;
    }
    const pref = store.get('lang_pref');
    if (pref === 'fa' || pref === 'en') {
      if (pref === 'fa' && !onFaPage) location.replace('fa/' + location.hash);
      else if (pref === 'en' && onFaPage) location.replace('../' + location.hash);
      return;
    }
    const country = await detectCountry();
    if (!country) return;
    const wantsFa = country === 'IR';
    if (wantsFa && !onFaPage) location.replace('fa/' + location.hash);
    else if (!wantsFa && onFaPage) location.replace('../' + location.hash);
  }

  /* ---------------- init language ---------------- */
  const initialLang = root.lang === 'fa' ? 'fa' : 'en';
  setLanguage(initialLang);
  window.__portfolioSetLanguage = setLanguage;
  maybeAutoRoute();
})();
