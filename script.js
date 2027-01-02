const translations = {
  en: {
    navHome:"Home",navJournal:"Journal",navContact:"Contact",eyebrow:"A STUDENT'S FIELD NOTES",
    journalPageTitle:'The <em>journal.</em>',journalPageIntro:"Notes on words, learning, and the meanings we make together.",
    contactEyebrow:"SAY HELLO",contactPageTitle:"Let's stay in <em>conversation.</em>",contactPageIntro:"A small note, a question, or an idea is always welcome.",
    contactHeading:'<span class="greeting-highlight">Greetings!</span>',resumeLabel:"RESUME",resumeLink:"Here is my resume",contactText:"Feel free to get in touch about language, learning, or anything you found interesting in the journal.",
    emailLabel:"EMAIL",contactFootnote:"Thank you for reading. I look forward to hearing from you.",
    homeExploreTitle:'A little <em>exploration.</em>',homeExploreNote:"Browse the notes or<br>send a message.",
    homeJournalTitle:'Read the journal <span aria-hidden="true">↗</span>',homeJournalText:"Small observations on language, learning, and culture.",
    homeContactTitle:'Get in touch <span aria-hidden="true">↗</span>',homeContactText:"Questions, ideas, and thoughtful conversations are welcome.",
    heroTitle:'Words are little<br><em>worlds.</em>',heroIntro:"A bilingual notebook exploring linguistics, language learning, and the curious ways we make meaning.",explore:"Explore the journal",
    sectionOne:"THE NOTEBOOK",journalTitle:'Recent <em>entries</em>',journalNote:"Small observations, collected<br>one word at a time.",
    quote:"To have another language is to possess a second soul.",sectionTwo:"THE PERSON BEHIND THE NOTES",
    aboutTitle:'Curious about<br><em>how we mean.</em>',aboutText:"Hello! I'm an applied linguistics student interested in language, meaning, and everyday communication. Here I collect small observations and questions about how we use language.",
    aboutTip:"Currently reading, noticing, and collecting interesting sentences.",sayHello:"Say hello",
    closingTitle:'Stay curious.<br><em>Keep noticing.</em>',closingText:"Thanks for stopping by this little corner of the internet.",
    footerText:"Made slowly, with curiosity and too much coffee."
  },
  zh: {
    navHome:"首页",navJournal:"日志",navContact:"联络方式",eyebrow:"一位学生的语言观察手记",
    journalPageTitle:'语言<em>日志。</em>',journalPageIntro:"记录词语、学习，以及我们共同创造的意义。",
    contactEyebrow:"欢迎联系",contactPageTitle:'保持<em>交流。</em>',contactPageIntro:"一封简短的邮件、一个问题，或一个想法，都欢迎你告诉我。",
    contactHeading:'<span class="greeting-highlight">Greetings!</span>',resumeLabel:"简历",resumeLink:"这是我的简历",contactText:"欢迎来信交流语言、学习，或分享你在日志中读到的有趣内容。",
    emailLabel:"电子邮箱",contactFootnote:"感谢你的阅读，期待收到你的来信。",
    homeExploreTitle:'从这里<em>开始。</em>',homeExploreNote:"阅读日志，或<br>与我取得联系。",
    homeJournalTitle:'阅读日志 <span aria-hidden="true">↗</span>',homeJournalText:"关于语言、学习与文化的细微观察。",
    homeContactTitle:'联络方式 <span aria-hidden="true">↗</span>',homeContactText:"欢迎提出问题、分享想法，开启一段交流。",
    heroTitle:'词语，是微小的<br><em>世界。</em>',heroIntro:"一份关于语言学、语言学习，以及日常表达中微妙意义的双语手记。",explore:"翻阅手记",
    sectionOne:"语言笔记",journalTitle:'近期<em>文章</em>',journalNote:"收集细微的观察，<br>从一个词开始。",
    quote:"掌握另一种语言，就仿佛拥有了第二个灵魂。",sectionTwo:"关于笔记背后的人",
    aboutTitle:'好奇于<br><em>我们如何表达。</em>',aboutText:"你好！我是一名对语言学感兴趣的学生。这里记录我对语言、思维与日常交流的观察与思考。",
    aboutTip:"最近在阅读、观察，并收集有趣的句子。",sayHello:"来打个招呼",
    closingTitle:'保持好奇。<br><em>继续观察。</em>',closingText:"谢谢你来到互联网这个小小角落。",
    footerText:"慢慢制作，带着好奇心，还有喝不完的咖啡。"
  }
};

let posts = [];

// Load editable journal entries from content/posts. The embedded entries above remain
// as a compatibility fallback for local previews or temporary network failures.
async function loadPosts(){
  const manifestResponse = await fetch("content/posts-index.json");
  if (!manifestResponse.ok) {
    throw new Error(`Could not load journal index: ${manifestResponse.status}`);
  }

  const manifest = await manifestResponse.json();
  if (!manifest || !Array.isArray(manifest.posts)) {
    throw new Error("Journal index must contain a posts array.");
  }

  const filenames = manifest.posts;
  if (filenames.some(name =>
    typeof name !== "string" ||
    name !== name.split("/").pop() ||
    !name.toLowerCase().endsWith(".json") ||
    name.startsWith(".")
  )) {
    throw new Error("Journal index contains an invalid post filename.");
  }
  if (new Set(filenames).size !== filenames.length) {
    throw new Error("Journal index contains duplicate post filenames.");
  }

  const entries = await Promise.all(filenames.map(async filename => {
    const path = `content/posts/${encodeURIComponent(filename)}`;
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Could not load ${filename}: ${response.status}`);
    return response.json();
  }));

  if (entries.some(post =>
    !post || !Number.isInteger(post.id) ||
    !post.title || !post.title.en || !post.title.zh ||
    !post.desc || !post.desc.en || !post.desc.zh ||
    !post.body || !Array.isArray(post.body.en) || !Array.isArray(post.body.zh)
  )) {
    throw new Error("A journal post is missing required bilingual fields.");
  }

  posts = entries.sort((a, b) => a.id - b.id);
}

let language = "en";
let currentFilter = "all";
const grid = document.getElementById("postGrid");
const dialog = document.getElementById("postDialog");

function escapeHtml(value){
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderPosts(){
  if (!grid) return;
  const visible = posts.filter(p => currentFilter === "all" || p.cat === currentFilter);
  grid.innerHTML = visible.map(p => `<article class="post-card" tabindex="0" role="button" data-id="${escapeHtml(p.id)}" aria-label="${escapeHtml(p.title[language])}">
    <div class="post-visual ${escapeHtml(p.visual)}"><span class="visual-symbol">${escapeHtml(p.symbol)}</span><span class="visual-note">${escapeHtml(p.date)}</span></div>
    <span class="post-category">${escapeHtml(({linguistics:"LINGUISTICS",learning:"LEARNING LOG",culture:"LANGUAGE & CULTURE"})[p.cat] || "NOTE")}</span>
    <h3>${escapeHtml(p.title[language])}</h3><p>${escapeHtml(p.desc[language])}</p>
  </article>`).join("");
  grid.querySelectorAll(".post-card").forEach(card=>{
    card.addEventListener("click",()=>openPost(Number(card.dataset.id)));
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openPost(Number(card.dataset.id));}});
  });
}
function openPost(id){
  if (!dialog) return;
  const p=posts.find(x=>x.id===id);
  if (!p) return;
  document.getElementById("dialogMeta").textContent=p.date+"  /  "+p.cat.toUpperCase();
  document.getElementById("dialogTitle").textContent=p.title[language];
  document.getElementById("dialogBody").innerHTML=p.body[language].map(x=>`<p>${escapeHtml(x)}</p>`).join("");
  dialog.showModal();
}
function setLanguage(next){
  language=next;document.documentElement.lang=next==="zh"?"zh-CN":"en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[next][key])el.innerHTML=translations[next][key];});
  document.querySelectorAll(".filter").forEach(b=>b.textContent=b.dataset[next]);
  renderPosts();
  document.getElementById("langSwitch").textContent=next==="en"?"中 / EN":"EN / 中";
}
const languageButton = document.getElementById("langSwitch");
if (languageButton) {
  languageButton.addEventListener("click",()=>setLanguage(language==="en"?"zh":"en"));
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
  currentFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderPosts();
}));
if (dialog) {
  const closeButton = document.getElementById("dialogClose");
  if (closeButton) closeButton.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
}
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent=new Date().getFullYear();

// Apply the default English interface on every page before users interact.
setLanguage(language);

if (grid) {
  renderPosts(); // Render the fallback immediately; replace it when JSON is ready.
  loadPosts().then(renderPosts).catch(error => {
    console.warn("Using embedded journal fallback:", error);
  });
}
