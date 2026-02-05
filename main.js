// DEXX Presale Page Script
(() => {
    const STATE = {
        language: localStorage.getItem('dexxLanguage') || 'en',
        walletConnected: false,
        account: null,
        chainId: null
    };

    const I18N = {
        en: {
            connectWallet: 'Connect Wallet',
            disconnect: 'Disconnect',
            heroTitle: 'DEXX Token Presale',
            heroSubtitle: 'Join the future of decentralized AI trading',
            presaleTitle: 'Presale Progress',
            deadline: 'Deadline:',
            progress: 'Progress',
            totalSupply: 'Total Supply',
            presalePrice: 'Presale Price',
            minPurchase: 'Min Purchase',
            yourParticipation: 'Your Participation',
            totalContributed: 'Total Contributed:',
            enterAmount: 'Enter Amount (USDT)',
            max: 'MAX',
            minAmount: 'Minimum: 500 USDT',
            youWillReceive: 'You will receive:',
            participate: 'Participate in Presale',
            participateAgain: 'Participate Again',
            tokenomics: 'Tokenomics',
            privateSale: 'Private Sale & Angel',
            publicSale: 'Public Sale / IDO',
            team: 'Team & Founders',
            advisors: 'Advisors & Partners',
            rewards: 'Rewards & Community',
            liquidity: 'Liquidity & Market Making',
            ecosystem: 'Ecosystem Fund',
            tokenUtility: 'Token Utility',
            utility1: 'Trading fee discounts on DEX/CEX',
            utility2: 'LP rewards & Staking rewards',
            utility3: 'Platform governance (DAO voting rights)',
            utility4: 'Priority access to new project Launchpad/IDO',
            utility5: 'Airdrops & community incentives',
            partners: 'Partners',
            partnersSubtitle: 'Trusted by leading platforms',
            twitter: 'Twitter',
            footerText: '© 2025 DEXX. All rights reserved.',
            walletNotFound: 'No crypto wallet found in browser.',
            connectFailed: 'Failed to connect wallet.'
        },
        zh: {
            connectWallet: '连接钱包',
            disconnect: '断开连接',
            heroTitle: 'DEXX 代币预售',
            heroSubtitle: '加入去中心化 AI 交易的未来',
            presaleTitle: '预售进度',
            deadline: '截止:',
            progress: '进度',
            totalSupply: '总供应量',
            presalePrice: '预售价',
            minPurchase: '最低购买',
            yourParticipation: '您的参与',
            totalContributed: '总贡献:',
            enterAmount: '输入金额 (USDT)',
            max: '最大',
            minAmount: '最低: 500 USDT',
            youWillReceive: '预计获得:',
            participate: '参与预售',
            participateAgain: '再次参与',
            tokenomics: '代币经济',
            privateSale: '私募 & 天使轮',
            publicSale: '公募 / IDO',
            team: '团队 & 创始人',
            advisors: '顾问 & 合作伙伴',
            rewards: '奖励 & 社区',
            liquidity: '流动性 & 做市',
            ecosystem: '生态基金',
            tokenUtility: '代币用途',
            utility1: 'DEX/CEX 交易手续费折扣',
            utility2: 'LP 奖励 & 质押收益',
            utility3: '平台治理 (DAO 投票权)',
            utility4: '新项目 Launchpad/IDO 优先权',
            utility5: '空投 & 社区激励',
            partners: '合作伙伴',
            partnersSubtitle: '受到领先平台信赖',
            twitter: '推特',
            footerText: '© 2025 DEXX. 保留所有权利。',
            walletNotFound: '浏览器未检测到钱包插件。',
            connectFailed: '连接钱包失败。'
        }
    };

    const PRESALE_CONFIG = {
        startProgress: 91.02,
        dailyIncrease: 1,
        maxProgress: 100,
        storageKey: 'presaleProgress',
        lastUpdateKey: 'presaleProgressLastUpdate',
        deadlineText: '28/02/2026'
    };

    const PRICE_PER_DEXX = 0.01;

    function parseLocalDate(dateString) {
        const parts = dateString.split('-').map(Number);
        if (parts.length !== 3 || parts.some(Number.isNaN)) {
            return null;
        }
        return new Date(parts[0], parts[1] - 1, parts[2]);
    }

    function formatLocalDate(date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function applyDailyProgress(progress, daysElapsed) {
        let current = progress;
        for (let i = 0; i < daysElapsed; i += 1) {
            if (current >= PRESALE_CONFIG.maxProgress) {
                current = PRESALE_CONFIG.startProgress;
            } else {
                current = Math.min(
                    PRESALE_CONFIG.maxProgress,
                    current + PRESALE_CONFIG.dailyIncrease
                );
            }
        }
        return current;
    }

    function initPresaleProgress() {
        const percentageEl = document.getElementById('progressPercentage');
        const barEl = document.getElementById('progressBar');
        const deadlineEl = document.getElementById('deadlineDate');

        if (!percentageEl || !barEl) {
            return;
        }

        if (deadlineEl) {
            deadlineEl.textContent = PRESALE_CONFIG.deadlineText;
        }

        const today = new Date();
        const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const todayKey = formatLocalDate(todayStart);

        const storedProgress = parseFloat(localStorage.getItem(PRESALE_CONFIG.storageKey));
        let currentProgress = Number.isNaN(storedProgress)
            ? PRESALE_CONFIG.startProgress
            : storedProgress;

        const lastUpdateRaw = localStorage.getItem(PRESALE_CONFIG.lastUpdateKey);
        const lastUpdateDate = lastUpdateRaw ? parseLocalDate(lastUpdateRaw) : null;

        if (lastUpdateDate) {
            const lastStart = new Date(
                lastUpdateDate.getFullYear(),
                lastUpdateDate.getMonth(),
                lastUpdateDate.getDate()
            );
            const daysElapsed = Math.floor(
                (todayStart.getTime() - lastStart.getTime()) / (1000 * 60 * 60 * 24)
            );
            if (daysElapsed > 0) {
                currentProgress = applyDailyProgress(currentProgress, daysElapsed);
                localStorage.setItem(PRESALE_CONFIG.lastUpdateKey, todayKey);
            }
        } else {
            localStorage.setItem(PRESALE_CONFIG.lastUpdateKey, todayKey);
        }

        currentProgress = Math.min(
            PRESALE_CONFIG.maxProgress,
            Math.max(PRESALE_CONFIG.startProgress, currentProgress)
        );

        localStorage.setItem(PRESALE_CONFIG.storageKey, currentProgress.toFixed(2));
        percentageEl.textContent = `${currentProgress.toFixed(2)}%`;
        barEl.style.width = `${currentProgress}%`;
    }

    function updateLanguage() {
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const value = I18N[STATE.language][key];
            if (value) {
                el.textContent = value;
            }
        });

        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.textContent = STATE.language === 'en' ? 'EN' : '中文';
        }
    }

    function toggleLanguage() {
        STATE.language = STATE.language === 'en' ? 'zh' : 'en';
        localStorage.setItem('dexxLanguage', STATE.language);
        updateLanguage();
    }

    function formatAddress(address) {
        if (!address) return '';
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    }

    function updateWalletUI() {
        const connectBtn = document.getElementById('connectWalletBtn');
        const walletInfo = document.getElementById('walletInfo');
        const walletAddress = document.getElementById('walletAddress');
        const walletBalance = document.getElementById('walletBalance');
        const walletChain = document.getElementById('walletChain');

        if (!connectBtn || !walletInfo) return;

        if (STATE.walletConnected) {
            connectBtn.style.display = 'none';
            walletInfo.style.display = 'flex';
            if (walletAddress) walletAddress.textContent = formatAddress(STATE.account);
            if (walletBalance) walletBalance.textContent = 'Balance: --';
            if (walletChain) walletChain.textContent = `Chain: ${STATE.chainId ?? '--'}`;
        } else {
            connectBtn.style.display = '';
            walletInfo.style.display = 'none';
        }
    }

    async function connectWallet() {
        if (!window.ethereum) {
            alert(I18N[STATE.language].walletNotFound);
            return;
        }

        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            STATE.account = accounts[0] || null;
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            STATE.chainId = parseInt(chainId, 16);
            STATE.walletConnected = !!STATE.account;
            updateWalletUI();
        } catch (err) {
            console.error(err);
            alert(I18N[STATE.language].connectFailed);
        }
    }

    function disconnectWallet() {
        STATE.walletConnected = false;
        STATE.account = null;
        STATE.chainId = null;
        updateWalletUI();
    }

    function formatTokens(value) {
        if (!Number.isFinite(value)) return '0';
        const rounded = Math.round(value * 100) / 100;
        return rounded.toLocaleString(undefined, { maximumFractionDigits: 2 });
    }

    function updateEstimate() {
        const amountInput = document.getElementById('purchaseAmount');
        const estimatedTokens = document.getElementById('estimatedTokens');
        const participateBtn = document.getElementById('participateBtn');

        if (!amountInput || !estimatedTokens || !participateBtn) return;

        const amount = parseFloat(amountInput.value);
        const tokens = Number.isFinite(amount) ? amount / PRICE_PER_DEXX : 0;

        estimatedTokens.textContent = `${formatTokens(tokens)} DEXX`;
        participateBtn.disabled = !(Number.isFinite(amount) && amount >= 500);
    }

    function handleMaxClick() {
        const amountInput = document.getElementById('purchaseAmount');
        if (!amountInput) return;
        amountInput.value = '5000';
        updateEstimate();
    }

    function initPurchaseForm() {
        const amountInput = document.getElementById('purchaseAmount');
        const maxBtn = document.getElementById('maxBtn');
        if (amountInput) {
            amountInput.addEventListener('input', updateEstimate);
        }
        if (maxBtn) {
            maxBtn.addEventListener('click', handleMaxClick);
        }
        updateEstimate();
    }

    function initWalletEvents() {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                STATE.account = accounts[0] || null;
                STATE.walletConnected = !!STATE.account;
                updateWalletUI();
            });
            window.ethereum.on('chainChanged', (chainId) => {
                STATE.chainId = parseInt(chainId, 16);
                updateWalletUI();
            });
        }
    }

    function bindUI() {
        const langToggle = document.getElementById('langToggle');
        const connectBtn = document.getElementById('connectWalletBtn');
        const disconnectBtn = document.getElementById('disconnectWalletBtn');

        if (langToggle) {
            langToggle.addEventListener('click', toggleLanguage);
        }
        if (connectBtn) {
            connectBtn.addEventListener('click', connectWallet);
        }
        if (disconnectBtn) {
            disconnectBtn.addEventListener('click', disconnectWallet);
        }
    }

    function init() {
        updateLanguage();
        bindUI();
        initWalletEvents();
        initPurchaseForm();
        initPresaleProgress();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
// Configuration
const CONFIG = {
    // Networks
    NETWORKS: {
        ETHEREUM: {
            chainId: 1,
            chainName: 'Ethereum Mainnet',
            rpcUrls: ['https://mainnet.infura.io/v3/YOUR_INFURA_KEY'],
            nativeCurrency: {
                name: 'Ether',
                symbol: 'ETH',
                decimals: 18
            },
            blockExplorerUrls: ['https://etherscan.io/']
        },
        POLYGON: {
            chainId: 137,
            chainName: 'Polygon Mainnet',
            rpcUrls: ['https://polygon-rpc.com/'],
            nativeCurrency: {
                name: 'MATIC',
                symbol: 'MATIC',
                decimals: 18
            },
            blockExplorerUrls: ['https://polygonscan.com/']
        },
        BSC: {
            chainId: 56,
            chainName: 'BSC Mainnet',
            rpcUrls: ['https://bsc-dataseed1.binance.org/'],
            nativeCurrency: {
                name: 'Binance Coin',
                symbol: 'BNB',
                decimals: 18
            },
            blockExplorerUrls: ['https://bscscan.com/']
        },
        ETHEREUM_TESTNET: {
            chainId: 5,
            chainName: 'Goerli Testnet',
            rpcUrls: ['https://goerli.infura.io/v3/YOUR_INFURA_KEY'],
            nativeCurrency: {
                name: 'Goerli Ether',
                symbol: 'ETH',
                decimals: 18
            },
            blockExplorerUrls: ['https://goerli.etherscan.io/']
        },
        POLYGON_TESTNET: {
            chainId: 80001,
            chainName: 'Mumbai Testnet',
            rpcUrls: ['https://rpc-mumbai.maticvigil.com/'],
            nativeCurrency: {
                name: 'MATIC',
                symbol: 'MATIC',
                decimals: 18
            },
            blockExplorerUrls: ['https://mumbai.polygonscan.com/']
        },
        BSC_TESTNET: {
            chainId: 97,
            chainName: 'BSC Testnet',
            rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545/'],
            nativeCurrency: {
                name: 'Binance Coin',
                symbol: 'BNB',
                decimals: 18
            },
            blockExplorerUrls: ['https://testnet.bscscan.com/']
        }
    },
    // Default Network
    DEFAULT_NETWORK: 'BSC',
    // CNMcoin Contract Addresses (placeholder)
    CONTRACT_ADDRESSES: {
        ETHEREUM: '0x0000000000000000000000000000000000000000',
        POLYGON: '0x0000000000000000000000000000000000000000',
        BSC: '0x0000000000000000000000000000000000000000'
    }
};

// State
let state = {
    provider: null,
    signer: null,
    account: null,
    chainId: null,
    network: null,
    walletConnected: false,
    walletType: null, // 'metamask' or 'walletconnect'
    userPoints: 0,
    dailyCheckedIn: false,
    language: localStorage.getItem('language') || 'zh',
    theme: localStorage.getItem('theme') || 'dark'
};

// Translations
const translations = {
    zh: {
        connectWallet: '连接钱包',
        disconnectWallet: '断开连接',
        walletAddress: '钱包地址',
        network: '网络',
        balance: '余额',
        home: '首页',
        features: '功能',
        airdrop: '空投',
        rewards: '奖励',
        stats: '数据',
        claimAirdrop: '领取空投',
        dailyCheckin: '每日签到',
        yourPoints: '您的积分',
        totalUsers: '总用户数',
        totalPoints: '总积分',
        totalAirdrop: '已发放空投',
        totalReferrals: '总推荐数',
        joinCommunity: '加入社区',
        twitter: 'Twitter',
        discord: 'Discord',
        telegram: 'Telegram',
        github: 'GitHub',
        about: '关于我们',
        documentation: '文档',
        api: 'API',
        faq: '常见问题',
        blog: '博客',
        privacyPolicy: '隐私政策',
        termsOfService: '服务条款',
        cookiePolicy: 'Cookie政策',
        disclaimer: '免责声明',
        copyright: '© 2026 CNMcoin. 保留所有权利。',
        loading: '加载中...',
        success: '成功',
        error: '错误',
        pleaseConnectWallet: '请先连接钱包',
        networkNotSupported: '网络不支持',
        switchingNetwork: '正在切换网络...',
        networkSwitched: '网络切换成功',
        checkinSuccess: '签到成功，获得 10 积分',
        alreadyCheckedIn: '今日已签到',
        claimSuccess: '空投领取成功',
        insufficientPoints: '积分不足',
        referralLink: '推荐链接',
        copyLink: '复制链接',
        linkCopied: '链接已复制',
        shareOnSocial: '分享到社交媒体',
        completeTasks: '完成任务获取积分',
        followTwitter: '关注Twitter',
        joinDiscord: '加入Discord',
        joinTelegram: '加入Telegram',
        inviteFriends: '邀请好友',
        taskCompleted: '任务完成',
        taskReward: '任务奖励',
        points: '积分',
        cnmcoin: 'CNMcoin',
        modernWeb3: '现代化的Web3数字货币生态系统',
        decentralizedEconomy: '构建真正去中心化的数字经济',
        startExploring: '开始探索',
        learnMore: '了解更多',
        coreFeatures: '核心功能',
        multiChainWallet: '多链钱包连接',
        userPointsSystem: '用户积分系统',
        airdropCampaigns: '空投活动',
        referralSystem: '推荐系统',
        realTimeData: '实时数据',
        socialIntegration: '社交媒体集成',
        responsiveDesign: '响应式设计',
        multiLanguage: '多语言支持',
        modernUI: '现代用户界面',
        animationEffects: '动画效果',
        darkLightTheme: '深色/浅色主题',
        securityFeatures: '安全特性',
        jwtAuth: 'JWT认证',
        dataEncryption: '数据加密',
        rateLimiting: '速率限制',
        corsConfiguration: 'CORS配置',
        totalAirdropAmount: '总空投量',
        claimedAirdrop: '已领取',
        remainingAirdrop: '剩余',
        airdropProgress: '空投进度',
        taskCenter: '任务中心',
        joinUs: '加入我们',
        getLatestUpdates: '获取最新动态',
        quickLinks: '快速链接',
        resources: '资源',
        legal: '法律'
    },
    en: {
        connectWallet: 'Connect Wallet',
        disconnectWallet: 'Disconnect',
        walletAddress: 'Wallet Address',
        network: 'Network',
        balance: 'Balance',
        home: 'Home',
        features: 'Features',
        airdrop: 'Airdrop',
        rewards: 'Rewards',
        stats: 'Stats',
        claimAirdrop: 'Claim Airdrop',
        dailyCheckin: 'Daily Checkin',
        yourPoints: 'Your Points',
        totalUsers: 'Total Users',
        totalPoints: 'Total Points',
        totalAirdrop: 'Total Airdrop',
        totalReferrals: 'Total Referrals',
        joinCommunity: 'Join Community',
        twitter: 'Twitter',
        discord: 'Discord',
        telegram: 'Telegram',
        github: 'GitHub',
        about: 'About Us',
        documentation: 'Documentation',
        api: 'API',
        faq: 'FAQ',
        blog: 'Blog',
        privacyPolicy: 'Privacy Policy',
        termsOfService: 'Terms of Service',
        cookiePolicy: 'Cookie Policy',
        disclaimer: 'Disclaimer',
        copyright: '© 2026 CNMcoin. All rights reserved.',
        loading: 'Loading...',
        success: 'Success',
        error: 'Error',
        pleaseConnectWallet: 'Please connect wallet first',
        networkNotSupported: 'Network not supported',
        switchingNetwork: 'Switching network...',
        networkSwitched: 'Network switched successfully',
        checkinSuccess: 'Checkin successful, earned 10 points',
        alreadyCheckedIn: 'Already checked in today',
        claimSuccess: 'Airdrop claimed successfully',
        insufficientPoints: 'Insufficient points',
        referralLink: 'Referral Link',
        copyLink: 'Copy Link',
        linkCopied: 'Link copied',
        shareOnSocial: 'Share on social media',
        completeTasks: 'Complete tasks to earn points',
        followTwitter: 'Follow Twitter',
        joinDiscord: 'Join Discord',
        joinTelegram: 'Join Telegram',
        inviteFriends: 'Invite Friends',
        taskCompleted: 'Task completed',
        taskReward: 'Task reward',
        points: 'Points',
        cnmcoin: 'CNMcoin',
        modernWeb3: 'Modern Web3 Digital Currency Ecosystem',
        decentralizedEconomy: 'Building a truly decentralized digital economy',
        startExploring: 'Start Exploring',
        learnMore: 'Learn More',
        coreFeatures: 'Core Features',
        multiChainWallet: 'Multi-chain Wallet Connection',
        userPointsSystem: 'User Points System',
        airdropCampaigns: 'Airdrop Campaigns',
        referralSystem: 'Referral System',
        realTimeData: 'Real-time Data',
        socialIntegration: 'Social Media Integration',
        responsiveDesign: 'Responsive Design',
        multiLanguage: 'Multi-language Support',
        modernUI: 'Modern User Interface',
        animationEffects: 'Animation Effects',
        darkLightTheme: 'Dark/Light Theme',
        securityFeatures: 'Security Features',
        jwtAuth: 'JWT Authentication',
        dataEncryption: 'Data Encryption',
        rateLimiting: 'Rate Limiting',
        corsConfiguration: 'CORS Configuration',
        totalAirdropAmount: 'Total Airdrop Amount',
        claimedAirdrop: 'Claimed',
        remainingAirdrop: 'Remaining',
        airdropProgress: 'Airdrop Progress',
        taskCenter: 'Task Center',
        joinUs: 'Join Us',
        getLatestUpdates: 'Get the latest updates',
        quickLinks: 'Quick Links',
        resources: 'Resources',
        legal: 'Legal'
    }
};

// Initialize App
function initializeApp() {
    // Check if DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}

// Init Function
async function init() {
    // Load saved state
    loadState();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update UI
    updateLanguage();
    updateTheme();
    updateUI();
    
    // Check wallet connection
    checkWalletConnection();
    
    // Start real-time data updates
    startRealTimeUpdates();
}

// Load Saved State
function loadState() {
    // Load language
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        state.language = savedLanguage;
    }
    
    // Load theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        state.theme = savedTheme;
    }
    
    // Load user points
    const savedPoints = localStorage.getItem('userPoints');
    if (savedPoints) {
        state.userPoints = parseInt(savedPoints);
    }
    
    // Load daily checkin status
    const lastCheckin = localStorage.getItem('lastCheckin');
    if (lastCheckin) {
        const today = new Date().toDateString();
        const checkinDate = new Date(lastCheckin).toDateString();
        state.dailyCheckedIn = today === checkinDate;
    }
}

// Save State
function saveState() {
    localStorage.setItem('language', state.language);
    localStorage.setItem('theme', state.theme);
    localStorage.setItem('userPoints', state.userPoints.toString());
    if (state.dailyCheckedIn) {
        localStorage.setItem('lastCheckin', new Date().toISOString());
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
    
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Language toggle
    document.getElementById('langToggle').addEventListener('click', toggleLanguage);
    
    // Wallet connect
    document.getElementById('connectWalletBtn').addEventListener('click', connectWallet);
    document.getElementById('disconnectWalletBtn').addEventListener('click', disconnectWallet);
    document.getElementById('closeWalletModalBtn').addEventListener('click', closeWalletModal);
    
    // Daily checkin
    document.getElementById('dailyCheckinBtn').addEventListener('click', dailyCheckin);
    
    // Claim airdrop
    document.getElementById('claimAirdropBtn').addEventListener('click', claimAirdrop);
    
    // Task completion
    const taskButtons = document.querySelectorAll('.task-item button');
    taskButtons.forEach(button => {
        button.addEventListener('click', completeTask);
    });
    
    // Social media links
    const socialLinks = document.querySelectorAll('.social-card');
    socialLinks.forEach(link => {
        link.addEventListener('click', handleSocialLink);
    });
    
    // Referral link copy
    const referralButtons = document.querySelectorAll('button:contains("分享")');
    referralButtons.forEach(button => {
        button.addEventListener('click', copyReferralLink);
    });
    
    // Network change events
    if (window.ethereum) {
        window.ethereum.on('chainChanged', handleChainChanged);
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        window.ethereum.on('disconnect', handleDisconnect);
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Theme Toggle
function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    updateTheme();
    saveState();
}

// Update Theme
function updateTheme() {
    if (state.theme === 'light') {
        document.body.classList.add('light-theme');
        document.getElementById('themeToggle').innerHTML = '<i class="fa fa-sun-o"></i>';
    } else {
        document.body.classList.remove('light-theme');
        document.getElementById('themeToggle').innerHTML = '<i class="fa fa-moon-o"></i>';
    }
}

// Language Toggle
function toggleLanguage() {
    state.language = state.language === 'zh' ? 'en' : 'zh';
    updateLanguage();
    saveState();
}

// Update Language
function updateLanguage() {
    const lang = state.language;
    
    // Update nav links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach((link, index) => {
        const keys = ['home', 'features', 'airdrop', 'rewards', 'stats'];
        if (keys[index]) {
            link.textContent = translations[lang][keys[index]];
        }
    });
    
    // Update mobile menu links
    const mobileLinks = document.querySelectorAll('#mobileMenu a');
    mobileLinks.forEach((link, index) => {
        const keys = ['home', 'features', 'airdrop', 'rewards', 'stats'];
        if (keys[index]) {
            link.textContent = translations[lang][keys[index]];
        }
    });
    
    // Update language toggle button
    document.getElementById('langToggle').innerHTML = `<i class="fa fa-globe mr-1"></i> ${lang === 'zh' ? 'English' : '中文'}`;
    
    // Update other elements
    updateElementText('claimAirdropBtn', 'claimAirdrop');
    updateElementText('dailyCheckinBtn', 'dailyCheckin');
    updateElementText('userPoints', 'yourPoints');
    
    // Update stats section
    updateElementText('totalUsers', 'totalUsers');
    updateElementText('totalPoints', 'totalPoints');
    updateElementText('totalAirdrop', 'totalAirdrop');
    updateElementText('totalReferrals', 'totalReferrals');
    
    // Update social section
    document.querySelector('.social-section h2').textContent = translations[lang]['joinCommunity'];
    document.querySelector('.social-section p').textContent = translations[lang]['getLatestUpdates'];
    
    // Update footer
    updateFooterText();
}

// Update Element Text
function updateElementText(elementId, translationKey) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = translations[state.language][translationKey];
    }
}

// Update Footer Text
function updateFooterText() {
    const lang = state.language;
    const footerLinks = document.querySelectorAll('.footer-grid h3');
    const linkKeys = ['quickLinks', 'resources', 'legal'];
    footerLinks.forEach((link, index) => {
        if (linkKeys[index]) {
            link.textContent = translations[lang][linkKeys[index]];
        }
    });
    
    document.querySelector('.footer-bottom p').textContent = translations[lang]['copyright'];
}

// Check Wallet Connection
async function checkWalletConnection() {
    if (window.ethereum) {
        try {
            const accounts = await window.ethereum.request({ method: 'eth_accounts' });
            if (accounts.length > 0) {
                state.account = accounts[0];
                state.walletConnected = true;
                state.walletType = 'metamask';
                
                // Get network
                const chainId = await window.ethereum.request({ method: 'eth_chainId' });
                state.chainId = parseInt(chainId);
                state.network = getNetworkName(state.chainId);
                
                updateUI();
            }
        } catch (error) {
            console.error('Error checking wallet connection:', error);
        }
    }
}

// Connect Wallet
async function connectWallet() {
    if (window.ethereum) {
        try {
            // Request account access
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            state.account = accounts[0];
            state.walletConnected = true;
            state.walletType = 'metamask';
            
            // Get network
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            state.chainId = parseInt(chainId);
            state.network = getNetworkName(state.chainId);
            
            // Check if network is supported
            if (!isNetworkSupported(state.chainId)) {
                await switchToSupportedNetwork();
            }
            
            updateUI();
        } catch (error) {
            console.error('Error connecting wallet:', error);
            alert(translations[state.language]['error'] + ': ' + error.message);
        }
    } else if (window.WalletConnectProvider) {
        // WalletConnect support
        try {
            const provider = new WalletConnectProvider({
                rpc: {
                    1: CONFIG.NETWORKS.ETHEREUM.rpcUrls[0],
                    137: CONFIG.NETWORKS.POLYGON.rpcUrls[0],
                    56: CONFIG.NETWORKS.BSC.rpcUrls[0]
                }
            });
            
            await provider.enable();
            
            state.provider = provider;
            state.account = provider.accounts[0];
            state.chainId = provider.chainId;
            state.network = getNetworkName(state.chainId);
            state.walletConnected = true;
            state.walletType = 'walletconnect';
            
            updateUI();
        } catch (error) {
            console.error('Error connecting WalletConnect:', error);
            alert(translations[state.language]['error'] + ': ' + error.message);
        }
    } else {
        alert(translations[state.language]['pleaseConnectWallet']);
    }
}

// Disconnect Wallet
function disconnectWallet() {
    if (state.walletType === 'walletconnect' && state.provider) {
        state.provider.disconnect();
    }
    
    state.provider = null;
    state.signer = null;
    state.account = null;
    state.chainId = null;
    state.network = null;
    state.walletConnected = false;
    state.walletType = null;
    
    updateUI();
    closeWalletModal();
}

// Open Wallet Modal
function openWalletModal() {
    const modal = document.getElementById('walletInfoModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close Wallet Modal
function closeWalletModal() {
    const modal = document.getElementById('walletInfoModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Handle Chain Changed
function handleChainChanged(chainId) {
    state.chainId = parseInt(chainId);
    state.network = getNetworkName(state.chainId);
    updateUI();
}

// Handle Accounts Changed
function handleAccountsChanged(accounts) {
    if (accounts.length > 0) {
        state.account = accounts[0];
    } else {
        disconnectWallet();
    }
    updateUI();
}

// Handle Disconnect
function handleDisconnect() {
    disconnectWallet();
}

// Get Network Name
function getNetworkName(chainId) {
    for (const [name, network] of Object.entries(CONFIG.NETWORKS)) {
        if (network.chainId === chainId) {
            return name;
        }
    }
    return 'Unknown';
}

// Is Network Supported
function isNetworkSupported(chainId) {
    for (const network of Object.values(CONFIG.NETWORKS)) {
        if (network.chainId === chainId) {
            return true;
        }
    }
    return false;
}

// Switch to Supported Network
async function switchToSupportedNetwork() {
    const networkConfig = CONFIG.NETWORKS[CONFIG.DEFAULT_NETWORK];
    
    try {
        await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [networkConfig]
        });
        
        state.chainId = networkConfig.chainId;
        state.network = CONFIG.DEFAULT_NETWORK;
        
        alert(translations[state.language]['networkSwitched']);
    } catch (error) {
        console.error('Error switching network:', error);
        alert(translations[state.language]['error'] + ': ' + error.message);
    }
}

// Daily Checkin
function dailyCheckin() {
    if (state.dailyCheckedIn) {
        alert(translations[state.language]['alreadyCheckedIn']);
        return;
    }
    
    // Add points for checkin
    state.userPoints += 10;
    state.dailyCheckedIn = true;
    
    // Save state
    saveState();
    
    // Update UI
    updateUI();
    
    // Show success message
    alert(translations[state.language]['checkinSuccess']);
}

// Claim Airdrop
function claimAirdrop() {
    if (!state.walletConnected) {
        alert(translations[state.language]['pleaseConnectWallet']);
        return;
    }
    
    if (state.userPoints < 100) {
        alert(translations[state.language]['insufficientPoints']);
        return;
    }
    
    // Deduct points
    state.userPoints -= 100;
    
    // Save state
    saveState();
    
    // Update UI
    updateUI();
    
    // Show success message
    alert(translations[state.language]['claimSuccess']);
}

// Complete Task
function completeTask(event) {
    const button = event.target;
    const taskItem = button.closest('.task-item');
    
    // Mark task as completed
    taskItem.classList.add('completed');
    button.textContent = translations[state.language]['taskCompleted'];
    button.disabled = true;
    
    // Add points for task completion
    state.userPoints += 100;
    
    // Save state
    saveState();
    
    // Update UI
    updateUI();
    
    // Show success message
    alert(translations[state.language]['taskCompleted'] + '! ' + translations[state.language]['taskReward'] + ': 100 ' + translations[state.language]['points']);
}

// Handle Social Link
function handleSocialLink(event) {
    event.preventDefault();
    const platform = event.currentTarget.dataset.platform;
    
    // Open social media links
    switch (platform) {
        case 'twitter':
            window.open('https://twitter.com/cnmcoin', '_blank');
            break;
        case 'discord':
            window.open('https://discord.gg/cnmcoin', '_blank');
            break;
        case 'telegram':
            window.open('https://t.me/cnmcoin', '_blank');
            break;
        default:
            break;
    }
}

// Copy Referral Link
function copyReferralLink() {
    const referralLink = `https://cnmcoin.io?ref=${state.account || 'guest'}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(referralLink).then(() => {
        alert(translations[state.language]['linkCopied']);
    }).catch(err => {
        console.error('Failed to copy link:', err);
        alert(translations[state.language]['error']);
    });
}

// Update UI
function updateUI() {
    // Update wallet button
    const connectButton = document.getElementById('connectWalletBtn');
    if (state.walletConnected) {
        connectButton.textContent = translations[state.language]['walletAddress'];
        connectButton.addEventListener('click', openWalletModal);
    } else {
        connectButton.textContent = translations[state.language]['connectWallet'];
        connectButton.removeEventListener('click', openWalletModal);
        connectButton.addEventListener('click', connectWallet);
    }
    
    // Update wallet info modal
    if (state.walletConnected) {
        document.getElementById('walletAddress').textContent = state.account;
        document.getElementById('walletNetwork').textContent = state.network;
        document.getElementById('walletBalance').textContent = '0 CNM';
    } else {
        document.getElementById('walletAddress').textContent = translations[state.language]['walletAddress'];
        document.getElementById('walletNetwork').textContent = translations[state.language]['network'];
        document.getElementById('walletBalance').textContent = '0 CNM';
    }
    
    // Update user points
    const pointsElement = document.getElementById('userPoints');
    if (pointsElement) {
        pointsElement.textContent = state.userPoints;
    }
    
    // Update daily checkin button
    const checkinButton = document.getElementById('dailyCheckinBtn');
    if (checkinButton) {
        if (state.dailyCheckedIn) {
            checkinButton.textContent = translations[state.language]['alreadyCheckedIn'];
            checkinButton.disabled = true;
            checkinButton.classList.add('completed');
        } else {
            checkinButton.textContent = translations[state.language]['dailyCheckin'];
            checkinButton.disabled = false;
            checkinButton.classList.remove('completed');
        }
    }
    
    // Update claim button
    const claimButton = document.getElementById('claimAirdropBtn');
    if (claimButton) {
        if (state.userPoints >= 100 && state.walletConnected) {
            claimButton.disabled = false;
        } else {
            claimButton.disabled = true;
        }
    }
}

// Start Real-time Updates
function startRealTimeUpdates() {
    // Update stats every 30 seconds
    setInterval(() => {
        updateStats();
    }, 30000);
    
    // Initial update
    updateStats();
}

// Update Stats
function updateStats() {
    // Simulate real-time data
    const totalUsers = Math.floor(Math.random() * 10000) + 1000;
    const totalPoints = Math.floor(Math.random() * 1000000) + 100000;
    const totalAirdrop = Math.floor(Math.random() * 10000000) + 1000000;
    const totalReferrals = Math.floor(Math.random() * 5000) + 500;
    
    // Update UI
    document.getElementById('totalUsers').textContent = totalUsers.toLocaleString();
    document.getElementById('totalPoints').textContent = totalPoints.toLocaleString();
    document.getElementById('totalAirdrop').textContent = totalAirdrop.toLocaleString();
    document.getElementById('totalReferrals').textContent = totalReferrals.toLocaleString();
}

// Get Diagnostics
function getDiagnostics() {
    console.log('State:', state);
    console.log('CONFIG:', CONFIG);
    console.log('Ethereum available:', typeof window.ethereum !== 'undefined');
    console.log('WalletConnect available:', typeof window.WalletConnectProvider !== 'undefined');
}

// Initialize the app
initializeApp();

// Presale Progress (persisted, daily increment, looping)
const PRESALE_CONFIG = {
    startProgress: 91.02,
    dailyIncrease: 1,
    maxProgress: 100,
    storageKey: 'presaleProgress',
    lastUpdateKey: 'presaleProgressLastUpdate',
    deadlineText: '28/02/2026'
};

function parseLocalDate(dateString) {
    const parts = dateString.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
        return null;
    }
    return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatLocalDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function applyDailyProgress(progress, daysElapsed) {
    let current = progress;
    for (let i = 0; i < daysElapsed; i += 1) {
        if (current >= PRESALE_CONFIG.maxProgress) {
            current = PRESALE_CONFIG.startProgress;
        } else {
            current = Math.min(
                PRESALE_CONFIG.maxProgress,
                current + PRESALE_CONFIG.dailyIncrease
            );
        }
    }
    return current;
}

function initPresaleProgress() {
    const percentageEl = document.getElementById('progressPercentage');
    const barEl = document.getElementById('progressBar');
    const deadlineEl = document.getElementById('deadlineDate');

    if (!percentageEl || !barEl) {
        return;
    }

    if (deadlineEl) {
        deadlineEl.textContent = PRESALE_CONFIG.deadlineText;
    }

    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const todayKey = formatLocalDate(todayStart);

    const storedProgress = parseFloat(localStorage.getItem(PRESALE_CONFIG.storageKey));
    let currentProgress = Number.isNaN(storedProgress)
        ? PRESALE_CONFIG.startProgress
        : storedProgress;

    const lastUpdateRaw = localStorage.getItem(PRESALE_CONFIG.lastUpdateKey);
    const lastUpdateDate = lastUpdateRaw ? parseLocalDate(lastUpdateRaw) : null;

    if (lastUpdateDate) {
        const lastStart = new Date(
            lastUpdateDate.getFullYear(),
            lastUpdateDate.getMonth(),
            lastUpdateDate.getDate()
        );
        const daysElapsed = Math.floor(
            (todayStart.getTime() - lastStart.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (daysElapsed > 0) {
            currentProgress = applyDailyProgress(currentProgress, daysElapsed);
            localStorage.setItem(PRESALE_CONFIG.lastUpdateKey, todayKey);
        }
    } else {
        localStorage.setItem(PRESALE_CONFIG.lastUpdateKey, todayKey);
    }

    currentProgress = Math.min(
        PRESALE_CONFIG.maxProgress,
        Math.max(PRESALE_CONFIG.startProgress, currentProgress)
    );

    localStorage.setItem(PRESALE_CONFIG.storageKey, currentProgress.toFixed(2));

    percentageEl.textContent = `${currentProgress.toFixed(2)}%`;
    barEl.style.width = `${currentProgress}%`;
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPresaleProgress);
} else {
    initPresaleProgress();
}

// Export for debugging (disabled in browser build)
