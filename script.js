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

let posts = [
 {id:1,cat:"linguistics",date:"FIELD NOTE  /  01",symbol:"/ə/",visual:"visual-1",title:{en:"The quiet life of the schwa",zh:"/ə/：一个不起眼元音的日常"},desc:{en:"Why the most common vowel in English is also the one we barely notice.",zh:"为什么英语中最常见的元音，恰恰也是最容易被忽略的那个？"},body:{en:["The schwa /ə/ is often described as the most common vowel in English. It appears in unstressed syllables, quietly keeping the rhythm of words such as about, teacher, and support.","What fascinates me is how it reminds us that speech is not a sequence of carefully pronounced dictionary forms. In natural conversation, sounds are reduced, reshaped, and adapted to rhythm. The schwa is a tiny reminder that language is alive."],zh:["弱读元音 /ə/ 常被称为英语中最常见的元音。它出现在非重读音节中，悄悄维持着 about、teacher 和 support 等词的节奏。","有趣的是，它提醒我们：真实的口语并不是一连串按照词典发音的单词。在自然对话中，语音会弱化、变化，并适应节奏。/ə/ 是语言鲜活流动的一个小小证据。"]}},
 {id:2,cat:"learning",date:"STUDY LOG  /  02",symbol:"言",visual:"visual-2",title:{en:"A word I can't translate",zh:"一个无法直接翻译的词"},desc:{en:"Keeping a small collection of words that carry more than their definitions.",zh:"收集那些承载着词典释义之外更多意味的词。"},body:{en:["Some words travel badly between languages. Not because they are impossible to explain, but because their associations, histories, and emotional textures do not fit neatly into one equivalent.","My current habit: when I meet one, I write down its context instead of searching for a one-word translation. Meaning often lives in the company a word keeps."],zh:["有些词很难在语言之间顺畅地旅行。这并不是因为它们无法解释，而是因为它们的联想、历史和情感质地，很难被一个对应词完整装下。","我最近养成了一个习惯：遇到这样的词时，先记下它出现的语境，而不是急着寻找一个词对词的翻译。意义往往存在于一个词所处的关系之中。"]}},
 {id:3,cat:"culture",date:"MARGIN NOTE  /  03",symbol:"…",visual:"visual-3",title:{en:"What silence says",zh:"沉默也在表达什么"},desc:{en:"A tiny thought on pauses, politeness, and what goes unsaid.",zh:"关于停顿、礼貌，以及那些没有说出口的话的一点思考。"},body:{en:["A pause can mean hesitation, respect, disagreement, or simply the time needed to think. Its meaning depends on who is speaking, who is listening, and what both people expect.","Pragmatics makes everyday silence feel newly interesting: not an absence of communication, but sometimes a meaningful part of it."],zh:["一次停顿可能意味着犹豫、尊重、不同意，也可能只是思考所需要的时间。它的意义取决于说话者、听话者，以及双方的预期。","语用学让日常中的沉默变得有趣起来：它并不总是交流的缺席，有时恰恰是交流中有意义的一部分。"]}},
 {id:4,cat:"linguistics",date:"FIELD NOTE  /  04",symbol:"→",visual:"visual-4",title:{en:"Meaning in the margins",zh:"字里行间的意义"},desc:{en:"How context quietly changes what a sentence can mean.",zh:"语境如何悄悄改变一句话可能表达的意思。"},body:{en:["The sentence 'It's cold in here' can be a weather report, a complaint, or an indirect request to close a window. The words stay the same; the situation changes their force.","This is one reason I love pragmatics: meaning is not stored in sentences alone. It is built between people, in context."],zh:["“这里有点冷”可以是一句天气描述、一种抱怨，也可以是一个希望别人关窗的间接请求。词语没有变化，变化的是它们在具体情境中的作用。","这也是我喜欢语用学的原因之一：意义并不只储存在句子里，它是在具体语境中、在人与人之间共同建构的。"]}},
 {id:5,cat:"learning",date:"STUDY LOG  /  05",symbol:"A—Z",visual:"visual-5",title:{en:"Learning to listen again",zh:"重新学习倾听"},desc:{en:"Moving beyond words to rhythm, stress, and the music of speech.",zh:"越过单词本身，听见节奏、重音与言语的韵律。"},body:{en:["When listening practice feels difficult, I try shifting my attention away from individual words. Rhythm, stress, and intonation often reveal the shape of a sentence before every word becomes clear.","Listening is not only decoding. It is learning what to expect, and noticing when the speaker surprises you."],zh:["当听力练习变得困难时，我会试着把注意力从单个单词上移开。节奏、重音和语调，往往能在每个词都听清之前，先让我们感知句子的轮廓。","倾听不只是解码，也是学习建立预期，并留意说话者何时带来了意料之外的信息。"]}},
 {id:6,cat:"culture",date:"MARGIN NOTE  /  06",symbol:"?",visual:"visual-6",title:{en:"The many lives of 'please'",zh:"Please 的不同面貌"},desc:{en:"A polite word is never just a polite word.",zh:"一个表示礼貌的词，从来不只是礼貌本身。"},body:{en:["'Please' can soften a request, signal impatience, or sound surprisingly formal depending on tone and context. Politeness is not a fixed property attached to a word.","I want to keep noticing these tiny shifts: the distance between what a phrase literally says and what it does in a conversation."],zh:["Please 可以让请求听起来更委婉，也可能在特定语气中显得不耐烦，或带有意外的正式感。礼貌并不是固定附着在某个词上的属性。","我想继续观察这些细微变化：一句话字面上说了什么，与它在对话中实际完成了什么之间，往往存在着有趣的距离。"]}}
];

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
