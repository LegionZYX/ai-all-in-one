const DEFAULT_DATA = {
    topWarning: "⚠️ 核心申明：本站代充业务为一次性消耗资源，一经售出，概不售后。建议仅供熟手及工作室使用。",
    siteLogo: 'Crypto<span class="text-[#00ff41]">JHK</span>',
    navLinks: [
        { id: 'index.html', label: '首页/认证' },
        { id: 'hardware.html', label: '实体卡' },
        { id: 'topup.html', label: '代充专区' },
        { id: 'guide.html', label: '实战指南' },
        { id: 'agent.html', label: '代理加盟' }
    ],
    home: {
        title: "Claude 稳定使用与认证指南",
        subtitle: "提供从\"纯净网络搭建\"到\"真人证件核验\"的全流程工业化方案。",
        features: [
            { icon: 'fa-shield-halved', color: '#00ff41', title: '官方合规核验', desc: '对接海外真人工作室，完美通过 Persona KYC 证件+自拍审核。' },
            { icon: 'fa-network-wired', color: '#0070f3', title: '原生环境支撑', desc: '全方位防风控建议，包含 IP 筛选、IPv6 禁用及 DNS 加密指导。' },
            { icon: 'fa-bolt', color: '#fbbf24', title: '极速交付响应', desc: '真人操作，通常在 5 分钟内出结果。通过后直接返回原账号界面。' }
        ]
    },
    kycSectionTitle: "KYC 认证服务定价",
    kycCards: [
        { title: "基础区认证", subtitle: "肯尼亚 / 孟加拉 / 尼日利亚 / 菲律宾", price: "¥188", priceUnit: "/ 次", priceColor: "#00ff41", borderClass: "hover:border-[#00ff41]/50", badge: null, features: ["海外真人模特实拍", "支持身份证/护照", "赠送防风控手册"], featureColor: "text-green-500", btnText: "立即联系", btnColor: "bg-[#00ff41]", btnHover: "hover:bg-green-400", btnTextColor: "text-black" },
        { title: "美区官方认证", subtitle: "全球通用性最强，开发者首选", price: "¥288", priceUnit: "/ 次", priceColor: "#0070f3", borderClass: "border-2 border-[#0070f3] shadow-2xl shadow-blue-900/20 transform scale-105 relative", badge: { text: "最高权重", color: "bg-[#0070f3]" }, features: ["美国真人实体验证", "最稳定 API 调用权限", "专属技术客服支持"], featureColor: "text-blue-500", btnText: "立即预约", btnColor: "bg-[#0070f3]", btnHover: "hover:bg-blue-600", btnTextColor: "text-white" },
        { title: "拉美/其他区", subtitle: "阿根廷 / 墨西哥 / 智利等", price: "¥250", priceUnit: "/ 次", priceColor: "text-gray-500", borderClass: "opacity-80", badge: null, features: [], note: "该区域稳定性略低，不建议主推。", btnText: "暂不建议", btnColor: "border border-white/10", btnHover: "", btnTextColor: "text-gray-500", disabled: true }
    ],
    hardware: {
        title: '<i class="fas fa-sim-card mr-4 text-[#00ff41]"></i>英国 Giffgaff 实体卡',
        description: "拒绝虚拟号封号风险，从源头降低风控。英国 Giffgaff 是目前中国用户注册 Claude/ChatGPT 最优的海外原生实体通讯方案。",
        features: [
            { icon: 'fa-microchip', text: '英国原生实体卡' },
            { icon: 'fa-qrcode', text: '支持转换成 eSIM' },
            { icon: 'fa-globe-europe', text: '原生权重，注册秒过' }
        ],
        cards: [
            { title: "原生白卡（泰迪熊版）", price: "¥69", priceColor: "text-[#00ff41]", desc: "纯净未激活，由用户自主充值激活，完美掌控注册环境。适合追求极致干净权重的用户。", items: ["每6个月发一条短信即可长期持有", "全球漫游，接收验证码免费", "代理底价：50元/张"], borderColor: "border-white/5" },
            { title: "已激活版（绅士雨伞）", price: "已激活", priceColor: "text-blue-400", desc: "内含 10 英镑话费并已激活。到手插卡即用，省去繁琐操作，一步到位直接注册账号。", items: ["自带话费，即买即用", "适合急于注册的高效用户", "支持国内大部分手机终端"], borderColor: "border-blue-500/20" }
        ]
    },
    topup: {
        warning: '<i class="fas fa-exclamation-triangle text-red-500 mr-4 text-2xl"></i><div class="text-red-400 text-sm"><strong>严格申明：</strong> 本页业务为工业化特价资源，因利润空间极低且平台风控波动频繁，<strong>下单即默认不含任何售后支持。</strong></div>',
        claudeFinished: {
            title: '<i class="fas fa-id-badge mr-2"></i>Claude 成品号专区',
            badge: "现货秒发",
            items: [
                { name: "Claude MAX 5X", price: "¥400", highlight: false },
                { name: "Claude MAX 20X", price: "¥750", highlight: true },
                { name: "Claude Pro", price: "¥120", highlight: false },
                { name: "Claude Pro (1年)", price: "¥1100", highlight: false }
            ]
        },
        chatgpt: {
            title: '<i class="fas fa-robot mr-2"></i>ChatGPT 系列 (Codex 驱动)',
            items: [
                { name: "ChatGPT Plus", desc: "标准版订阅", price: "¥20" },
                { name: "ChatGPT Pro 5X", desc: "5 倍额度增强", price: "¥180" },
                { name: "ChatGPT Pro 20X", desc: "20 倍极致限额", price: "¥250", highlight: true }
            ]
        },
        claudeTopup: {
            title: '<i class="fas fa-brain mr-2"></i>Claude 尊享版代充',
            items: [
                { name: "Claude 5X", agentPrice: "¥385", retailPrice: "¥430" },
                { name: "Claude 20X", agentPrice: "¥550", retailPrice: "¥650", highlight: true }
            ],
            note: "* 充值需提供账号 Session 内容。请确认您的账号已完成基础验证。"
        },
        sessionTitle: "交付指南：获取您的 Session",
        sessionMethods: [
            { title: "方法 A：ChatGPT 用户 (URL 提取法)", color: "text-blue-400", steps: ["1. 正常登录 chatgpt.com。", '2. 在当前浏览器新开标签页，访问：<br><code class="text-xs bg-zinc-800 p-1 text-white select-all">https://chatgpt.com/api/auth/session</code>', "3. 全选并复制页面显示的全部 JSON 内容提交给客服。"] },
            { title: "方法 B：Claude 用户 (开发者工具提取法)", color: "text-blue-400", steps: ['1. 正常登录 claude.ai。', '2. 右键点击页面选"检查"或按 <span class="bg-zinc-800 px-2 py-0.5 rounded text-white">F12</span>。', '3. 点击顶部导航的 <strong>Application (应用程序)</strong> 选项。', '4. 左侧菜单选 <strong>Cookies</strong> -> <code>https://claude.ai</code>。', '5. 找到列表中的 <strong>sessionKey</strong>，复制下方以 <code class="text-white">sk-ant-sid02...</code> 开头的长字符串。'] }
        ]
    },
    guide: {
        antiTitle: "防风控与环境基建",
        antiItems: [
            { title: "1. 严筛 IP 质量", desc: "严禁使用 AWS、GCP、Azure 等公有云数据中心 IP。首选住宅(ISP)或家宽 IP。欺诈分(Fraud Score)必须控制在 40 以下。" },
            { title: "2. 强制禁用 IPv6", desc: "IPv6 极易绕过代理导致真实地理位置泄露。请在电脑系统网络设置或代理软件中彻底禁用 IPv6。" },
            { title: "3. DNS 泄露防护", desc: "开启加密 DNS (DoH)，确保浏览器查询不被运营商截获。保持系统时区与浏览器语言为 en-US。" }
        ],
        kycTitle: "KYC 状态自助检测",
        kycContent: '<div class="bg-zinc-900 p-5 rounded-xl mb-6"><h4 class="font-bold text-yellow-500 mb-2">查询接口：</h4><code class="block text-xs bg-black p-3 rounded text-gray-400 break-all">https://claude.ai/api/organizations/{org_id}/kyc_status</code><p class="text-xs text-gray-500 mt-2 italic">返回 JSON 里的 status 字段即为您的账号状态：</p><div class="mt-4 space-y-2"><div class="flex justify-between text-xs border-b border-white/5 pb-1"><span class="mono text-white">not_required</span><span class="text-gray-400">无需 KYC，可直接升级</span></div><div class="flex justify-between text-xs border-b border-white/5 pb-1"><span class="mono text-white">pending</span><span class="text-gray-400">正在审核中</span></div><div class="flex justify-between text-xs border-b border-white/5 pb-1"><span class="mono text-white">approved</span><span class="text-gray-400">KYC 已通过，可以升级</span></div><div class="flex justify-between text-xs border-b border-white/5 pb-1"><span class="mono text-white">denied</span><span class="text-red-400">KYC 被拒，无法升级</span></div></div></div><div class="bg-zinc-900 p-5 rounded-xl"><h4 class="font-bold text-white mb-4">如何获取您的 org_id？</h4><ol class="space-y-4 text-xs text-gray-400"><li class="flex items-start"><span class="bg-zinc-800 px-2 rounded mr-2 text-white">1</span> 打开 <span class="text-white">claude.ai</span> 并登录。</li><li class="flex items-start"><span class="bg-zinc-800 px-2 rounded mr-2 text-white">2</span> 按 <span class="text-white">F12</span> 打开开发者工具。</li><li class="flex items-start"><span class="bg-zinc-800 px-2 rounded mr-2 text-white">3</span> 切换到 <span class="text-white">Network (网络)</span> 标签。</li><li class="flex items-start"><span class="bg-zinc-800 px-2 rounded mr-2 text-white">4</span> 刷新页面，随便点开一个网络请求，在 <span class="text-white">Request Headers</span> 或响应数据中搜索 <span class="text-[#00ff41]">org_id</span>。</li></ol></div>'
    },
    agent: {
        title: "Claude 认证红利期，正式开启招募",
        pricing: '前 50 名：<del class="text-gray-600">¥1000</del> &nbsp; <span class="text-white font-bold underline decoration-[#00ff41]">正在开放</span>',
        pricing2: "后 50 名：¥1500",
        benefits: {
            title: '<i class="fas fa-gift text-[#00ff41] mr-3"></i>代理核心权益',
            items: [
                { icon: 'fa-star', text: '<strong>专属底价：</strong>KYC认证代理底价 88 元/单。' },
                { icon: 'fa-star', text: '<strong>全线产品：</strong>包含美/欧认证、实体卡等全业务。' },
                { icon: 'fa-star', text: '<strong>流量支持：</strong>协助 Twitter 建群、小红书引流话术指导。' },
                { icon: 'fa-star', text: '<strong>运营赋能：</strong>全套标准话术及业务指导手册。' }
            ]
        },
        process: {
            title: "入伙流程",
            steps: ["联系群主/官方支付入伙费。", '提供微信号，备注"代理"，拉入专属群。', "代理自行建群，官方协助引入种子用户。", "按代理底价下单，差价利润全拿。"],
            btnText: "立即扫码加入代理"
        }
    },
    footer: {
        logo: 'Crypto<span class="text-[#00ff41]">JHK</span>',
        desc: "针对 Claude 开发者与工作室的全球化赋能平台。<br>所有数据处理符合合规流程，真人实拍，通过率有保障。",
        copyright: "© 2024 CryptoJHK Solutions. Professional Use Only."
    },
    modal: {
        title: "获取极速服务",
        subtitle: "扫码进入 CryptoJHK 官方认证群",
        qrcode: null
    }
};

function loadData() {
    const saved = localStorage.getItem('siteData');
    if (saved) { try { return JSON.parse(saved); } catch (e) { return DEFAULT_DATA; } }
    return DEFAULT_DATA;
}

function renderCommon(data) {
    document.getElementById('top-warning').innerHTML = data.topWarning;
    document.getElementById('site-logo').innerHTML = data.siteLogo;
    document.getElementById('footer-logo').innerHTML = data.footer.logo;
    document.getElementById('footer-desc').innerHTML = data.footer.desc;
    document.getElementById('footer-copyright').innerHTML = data.footer.copyright;
    const navLinks = document.getElementById('nav-links');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.innerHTML = data.navLinks.map(link =>
        `<a href="${link.id}" class="nav-item px-3 py-2 text-sm font-medium hover:text-white ${link.id === currentPage ? 'nav-active' : ''}">${link.label}</a>`
    ).join('');
    document.getElementById('modal-title').textContent = data.modal.title;
    document.getElementById('modal-subtitle').textContent = data.modal.subtitle;
    if (data.modal.qrcode) {
        document.getElementById('modal-qrcode').innerHTML = `<img src="${data.modal.qrcode}" class="qrcode-img" alt="二维码">`;
    } else {
        document.getElementById('modal-qrcode').innerHTML = `<div class="bg-white p-4 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center text-black font-bold">[微信二维码占位]</div>`;
    }
    const floatItems = document.querySelectorAll('.float-nav-item');
    floatItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function toggleModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.toggle('hidden');
    modal.classList.toggle('flex');
}

document.addEventListener('DOMContentLoaded', function() {
    const data = loadData();
    renderCommon(data);
    const mainContent = document.getElementById('main-content');
    if (mainContent && window.renderPage) {
        window.renderPage(data, mainContent);
    }
    const mobileBtn = document.getElementById('mobile-menu-button');
    if (mobileBtn) {
        mobileBtn.onclick = () => { alert("请使用电脑端查看以获得最佳体验。"); };
    }
});
