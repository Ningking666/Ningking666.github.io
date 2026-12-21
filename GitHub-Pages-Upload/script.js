const translations = {
  en: {},
  zh: {
    gentelName:"君同未来",
    projectDetails:"点击查看详情",
    supervisorsLabel:"指导老师：",mentorJoin:"、",roleDetails:"点击查看详情",
    ntuDates:"2026.11 — 至今",melbourneDates:"2024.02 — 2026.08",koreaDates:"2024.12 — 2025.01",zjuStudyDates:"2025.12 — 2026.01",zjuStudyStudy:"复变函数",
    teleaiDate:'2026.07 – 2026.11',zjuDate:'2024.11 – 2026.01',glodonDate:'2024.11 – 2025.03',browserDate:'2026.07 – 2026.09',ragDate:'2024.11 – 2024.12',supervisorLabel:"指导老师：",patentsTitle:'专利',patentTitle:"基于亲属关系与文本特征匹配的模型版权保护方法和装置",patentRole:"学生第一发明人 · 已授权",patentContext:'与大语言模型指纹研究相关。',interestsLabel:'研究兴趣：',interestsText:"大语言模型安全、模型溯源、自适应智能体、具身智能。",demoRepo:'演示代码',skip:'跳转到正文',navAbout:'关于',navProjects:'项目',navPatents:'专利',navResearch:'论文',navExperience:'科研与实习',navEducation:'教育',navContact:'联系我',
    heroEyebrow:"个人主页",heroStatement:"南洋理工大学硕士研究生",heroIntro:"关注大语言模型安全、模型溯源与智能体系统。",downloadCV:'邮件联系',affiliationDetail:'数学与物理学院 · 新加坡',
    aboutLabel:'关于我',aboutTitle:"关于我",aboutText:"我目前就读于南洋理工大学数学与物理学院，攻读精密科学仪器硕士，主要关注跨学科人工智能研究。本科毕业于墨尔本大学数学与统计学专业。我的研究兴趣集中在大语言模型安全、模型溯源，以及能够从实践中不断改进的智能体系统。",aboutText2:"此前，我在浙江大学滨江研究院数智融合研究中心从事大模型指纹与鲁棒性研究，随后在中国电信人工智能研究院 TeleAI 实习，研究生成式智能传输中的潜变量水印安全与溯源问题。在广联达的实习则主要围绕目标检测、文字识别等实际应用展开。",aboutText3:"在智能体方向，我参与了中国移动“梧桐·鸿鹄”研学夏令营，围绕网页任务中的失败恢复，探索反思、经验记忆和独立验证机制。目前，我也在淼翰数字科技工程智能 Mini-PhD Program 中开展多智能体建筑合规审查研究。接下来，我计划于 2027 年 1 月 4 日在 A*STAR CFAR 开始兼职研究，进一步探索具身智能体的决策与任务规划。",
    researchLabel:'代表研究',researchTitle:'论文',cofirst:'共同第一作者',firstAuthor:'第一作者',
    kinguardSummary:"面向大语言模型的版权验证与来源追踪，研究基于亲属关系知识的模型指纹。",cite:'引用',
    experienceLabel:'探索历程',experienceTitle:'科研与实习经历',upcoming:"2027年1月",planned:"即将开始",astar:'新加坡 A*STAR 科技研究局',astarRole:"具身智能研究 · CFAR · 兼职",astarText:"计划开展具身智能体决策与任务规划研究，具体课题待确定。",teleai:'中国电信人工智能研究院 · TeleAI',teleaiRole:"AI 治理算法研究实习生 · 北京",teleaiText:"研究生成式智能传输中的潜变量水印安全与溯源问题，重点评估重建和后处理对水印鲁棒性的影响。",zju:'浙江大学滨江研究院',zjuRole:'数智融合研究中心 · 科研',zjuText:"参与大语言模型指纹研究，开展模型训练、鲁棒性实验与评估。",glodon:'广联达科技股份有限公司',glodonRole:'助理算法工程师 · 北京',glodonText:"参与安全帽与反光衣检测、手写体识别和发票 OCR，负责数据整理、模型微调与实验评估。",
    projectsLabel:'从想法到系统',projectsTitle:'项目经历',visitGithub:'访问我的 GitHub',browserCategory:"浏览器智能体 · 中国移动“梧桐·鸿鹄”研学夏令营",browserText:"围绕网页任务中的执行失败与错误恢复，设计结合反思、经验记忆、独立验证和重试的智能体优化流程。",bimCategory:"工程智能 · Mini-PhD Program",bimTitle:'多智能体建筑合规审查',bimText:"基于 BIM-RDF 知识图谱，设计涵盖规则转换、违规场景生成、合规检查与反馈优化的多智能体流程。",bimDate:"2026年11月 · 淼翰数字科技",ragCategory:"企业知识库 · 易速鲜花",ragTitle:"企业知识库与客服智能体",ragText:"基于 LangChain、Qdrant 和 RAG 开发电商客服智能体，支持文档检索、知识问答与价格计算。",
    photoLabel:"照片预留位置",korea:"高丽大学（KU）",koreaStudy:'人工智能与深度学习',zjuStudy:"浙江大学（ZJU）",zjuStudySubject:'复变函数',educationLabel:'学术基础',educationTitle:"教育经历",ntu:"南洋理工大学",ntuDegree:"精密科学仪器硕士",ntuFocus:"数学与物理学院 · 跨学科人工智能方向",melbourne:'墨尔本大学',melbourneDegree:"数学与统计学本科",melbourneFocus:"理学院",additionalStudy:"交换与研修",extraStudyText:'高丽大学 · 人工智能与深度学习<br>浙江大学 · 复变函数',toolkitLabel:'技术与工具',
    contactEyebrow:'欢迎交流',contactTitle:'联系方式',contactText:'欢迎通过邮件交流研究与合作。',viewCV:'查看简历',footerNote:'更新于 2026 年 12 月',backTop:'回到顶部',citationTitle:'引用 KinGuard',copyCitation:'复制 BibTeX'
  }
};

const translatedElements = [...document.querySelectorAll('[data-i18n]')];
for (const element of translatedElements) translations.en[element.dataset.i18n] = element.innerHTML;
let language = 'en';
try { language = localStorage.getItem('xt-language') === 'zh' ? 'zh' : 'en'; } catch (_) {}

const languageButton = document.getElementById('language-switch');
const menuButton = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
const dialog = document.getElementById('citation-dialog');
const copyStatus = document.getElementById('copy-status');

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  translatedElements.forEach(element => {
    const text = translations[language][element.dataset.i18n];
    if (text !== undefined) element.innerHTML = text;
  });
  languageButton.textContent = language === 'zh' ? 'EN' : '中文';
  languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换到中文');
  document.title = language === 'zh' ? '田笑宁 · 人工智能安全与智能体系统' : 'Xiaoning Tian · AI Security & Agent Systems';
  document.querySelector('.dialog-close').setAttribute('aria-label', language === 'zh' ? '关闭引用' : 'Close citation');
  nav.setAttribute('aria-label', language === 'zh' ? '主导航' : 'Main navigation');
  document.querySelector('.profile-sidebar').setAttribute('aria-label', language === 'zh' ? '个人资料与教育背景' : 'Profile and education');
  document.querySelector('.profile-photo img').setAttribute('alt', language === 'zh' ? '田笑宁' : 'Xiaoning Tian');
  updateMenuLabel();
  copyStatus.textContent = '';
  try { localStorage.setItem('xt-language', language); } catch (_) {}
}
function updateMenuLabel() {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-label', language === 'zh' ? (isOpen ? '收起导航' : '展开导航') : (isOpen ? 'Close navigation' : 'Open navigation'));
}
function closeMenu() { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); updateMenuLabel(); }
languageButton.addEventListener('click', () => setLanguage(language === 'en' ? 'zh' : 'en'));
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  nav.classList.toggle('open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  updateMenuLabel();
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });


document.getElementById('cite-button').addEventListener('click', () => { copyStatus.textContent = ''; dialog.showModal(); });
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close(); } });
document.getElementById('copy-citation').addEventListener('click', async () => {
  const text = document.getElementById('citation-text').textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = language === 'zh' ? '已复制引用。' : 'Citation copied.';
  } catch (_) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('citation-text'));
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = language === 'zh' ? '已选中引用，请使用系统复制快捷键。' : 'Citation selected. Use your system copy shortcut.';
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) nav.querySelectorAll('a').forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('#about,#research,#experience,#projects,#patents,#education').forEach(section => observer.observe(section));
}
setLanguage(language);
