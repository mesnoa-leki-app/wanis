/* ونيس — نسخة تجريبية ثابتة. كل البيانات في المتصفح، والذكاء الاصطناعي مش متوصل. */
const KEY = "wanis_v2";
const D = window.DICT || { ar: {}, en: {}, activities: [] };
const t = (k, fb) => (D.ar && D.ar[k]) || fb || k;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const now = () => new Date().toISOString();

const MOODS = [["low", "😢", "حزين"], ["anxious", "😰", "قلق"], ["ok", "🙂", "عادي"], ["good", "😄", "جيد"], ["great", "😎", "ممتاز"]];

// خمس مجالات للأهداف، بنفس الترتيب واللون في كل شاشة.
const CATS = [
  { id: "comfort", label: "راحتي", icon: "heart" },
  { id: "success", label: "موفقتي", icon: "target" },
  { id: "growth", label: "وعي ذاتي وتطويري", icon: "bulb" },
  { id: "friends", label: "علاقاتي وصحابي", icon: "users" },
  { id: "crisis", label: "أزمة نفسية", icon: "shield" },
];
const catOf = (id) => CATS.find((c) => c.id === id) || null;
const catVar = (id) => "var(--cat-" + (id || "comfort") + ")";
const catChip = (id) => {
  const c = catOf(id);
  if (!c) return "";
  return `<span class="cat-chip" style="--cat:${catVar(id)}">${ART.ico[c.icon](12)}${esc(c.label)}</span>`;
};

function seed() {
  return {
    theme: "dark", lang: "ar", onboarded: false, session: null,
    user: {
      name: "محمد", mood: null, streak: 7, sessions: 12,
      goals: [
        { id: uid(), title: "تحسين المزاج", cat: "comfort", done: true },
        { id: uid(), title: "تقليل التوتر والقلق", cat: "growth", done: true },
        { id: uid(), title: "النوم بشكل أفضل", cat: "comfort", done: false },
      ],
      chat: [
        { role: "them", text: "مرحبًا محمد 👋 كيف حالك اليوم؟" },
        { role: "them", text: "أنا هنا للاستماع إليك دائمًا ❤️" },
      ],
      moodHistory: [3, 2, 4, 3, 5, 4, 4],
    },
  };
}
let ST = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) return saved;
  } catch {}
  const fresh = seed();
  const pref = localStorage.getItem(KEY + "_theme");
  if (pref === "light" || pref === "dark") fresh.theme = pref;
  return fresh;
})();
const save = () => localStorage.setItem(KEY, JSON.stringify(ST));
const user = () => ST.user;

const CRISIS = [/suicid/i, /kill\s+my\s*self/i, /hurt\s+my\s*self/i, /self[\s-]?harm/i, /want\s+to\s+die/i, /أنهي\s*حياتي/, /انتحار/, /أقتل\s*نفسي/, /أموت/, /مش\s*عايز\s*أعيش/, /مش\s*عاوز\s*أعيش/, /أجرح\s*نفسي/, /أذي\s*نفسي/];
const isCrisis = (s) => CRISIS.some((r) => r.test(s));

/* ---------- shared ---------- */
function topbar({ title, back, menu, bell, gear, heart } = {}) {
  const left = back
    ? `<button class="icon-btn" onclick="go('${back}')" aria-label="رجوع">${ART.ico.back(18)}</button>`
    : menu ? `<button class="icon-btn" onclick="go('#/profile')" aria-label="القائمة">${ART.ico.menu(18)}</button>` : "";
  const right = bell
    ? `<button class="icon-btn" aria-label="تنبيهات">${ART.ico.bell(18)}</button>`
    : gear ? `<button class="icon-btn" onclick="toggleTheme()" aria-label="الوضع">${ST.theme === "dark" ? ART.ico.sun(18) : ART.ico.moon(18)}</button>` : "";
  const mid = title
    ? `<div class="title">${esc(title)}${heart ? ' <span style="color:var(--accent)">♥</span>' : ""}</div>`
    : `<div class="title">${esc(t("brand", "ونيس"))} <span style="color:var(--accent)">♥</span></div>`;
  return `<div class="topbar">${left}<div style="flex:1;text-align:center">${mid}</div>${right}</div>`;
}

function nav(active) {
  const items = [["#/home", "الرئيسية", ART.ico.home(19)], ["#/chat", "محادثاتي", ART.ico.chat(19)], ["#/tips", "نصائح", ART.ico.bulb(19)], ["#/profile", "الملف", ART.ico.user(19)]];
  return `<nav class="nav"><ul>${items.map(([href, label, ico]) => `<li><a href="${href}" class="${active === href ? "on" : ""}"><span class="ico">${ico}</span><span>${label}</span></a></li>`).join("")}</ul></nav>`;
}

function demoStrip() {
  return `<div class="tiny" style="margin:2px 0 10px;display:flex;gap:6px;align-items:center"><span style="color:var(--accent)">●</span> نسخة تجريبية بحسابات خيالية، والذكاء الاصطناعي مش متوصل.</div>`;
}

/* ---------- screens ---------- */
function splash() {
  return `<div class="screen full" style="align-items:center;text-align:center;justify-content:center">
    <div class="hero" style="margin-bottom:8px">${ART.logo(132)}</div>
    <h1 class="big" style="margin-top:14px">${esc(t("brand", "ونيس"))} <span style="color:var(--accent)">♥</span></h1>
    <p class="muted" style="margin-top:6px;font-size:15px">مساحتك الهادية</p>
    <p class="muted" style="margin-top:26px;font-size:14px">معاك دايمًا..<br>لأنك تستحق تكون بخير</p>
    <div class="progressbar" style="width:70%"><i id="bar"></i></div>
  </div>`;
}

function onboarding() {
  const slides = [
    { art: () => ART.boy(220), title: "مرحبًا بيك في " + t("brand", "ونيس"), sub: "مساحة كلام هادية للمراهقين، تسألك وتسمعك من غير حكم.", checks: ["اتكلم بحرية عن مشاعرك", "أنشطة تعرّفك على نفسك", "حقّق أهدافك خطوة بخطوة"] },
    { art: () => ART.bubbles(210), title: "اتكلم بكل راحة", sub: "محادثة سرية مع ونيس بتفهمك، وبتقدم لك الدعم المناسب في وقتك.", checks: [] },
    { art: () => ART.podium(210), title: "طوّر نفسك", sub: "أهداف صغيرة، خطوات واضحة، وتقدّم تشوفه قدامك كل أسبوع.", checks: [] },
  ];
  const i = Math.min(ST.slide || 0, slides.length - 1);
  const sl = slides[i];
  const last = i === slides.length - 1;
  return `<div class="screen full" style="text-align:center;justify-content:center">
    <div class="hero">${sl.art()}</div>
    <h1 class="big" style="margin-top:10px">${esc(sl.title)}</h1>
    <p class="muted" style="margin-top:8px;font-size:15px">${esc(sl.sub)}</p>
    ${sl.checks.length ? `<div class="checks" style="text-align:start;margin-top:20px">${sl.checks.map((c) => `<div class="check"><span class="mark">${ART.ico.check(13)}</span><span>${esc(c)}</span></div>`).join("")}</div>` : ""}
    <div class="dots">${slides.map((_, n) => `<i class="${n === i ? "on" : ""}"></i>`).join("")}</div>
    <button class="btn" onclick="${last ? "startApp()" : "nextSlide()"}">${last ? "ابدأ الآن ←" : "التالي ←"}</button>
    <button class="tiny" style="margin-top:14px" onclick="startApp()">تخطي</button>
  </div>`;
}

function nextSlide() { ST.slide = Math.min((ST.slide || 0) + 1, 2); save(); render(); }

function home() {
  const u = user();
  return `<div class="screen">
    ${topbar({ menu: true, bell: true })}
    ${demoStrip()}
    <div class="greet">
      <span class="av">${esc((u.name || "و").trim().charAt(0))}</span>
      <div style="flex:1;min-width:0">
        <p class="tiny">أهلاً بيك تاني</p>
        <p style="font-size:15.5px;font-weight:600;margin-top:1px">${esc(u.name || "صاحبي")}</p>
      </div>
      <span class="tiny">${u.streak || 0} يوم</span>
    </div>
    <div class="card">
      <h2 style="font-size:16px">كيف تشعر اليوم؟</h2>
      <p class="tiny" style="margin-top:2px">اختر ما يعبّر عن حالتك الحالية</p>
      <div class="moods">
        ${MOODS.map(([k, e, label]) => `<button class="mood ${u.mood === k ? "on" : ""}" onclick="setMood('${k}')"><span class="e">${ART.face(k, 34)}</span><span>${label}</span></button>`).join("")}
      </div>
    </div>
    <div class="card" style="margin-top:12px;display:flex;align-items:center;gap:12px">
      <div style="flex:1">
        <p style="font-weight:600;font-size:15px">جلسة سريعة مع الونيس</p>
        <p class="tiny" style="margin-top:4px">تحدّث الآن واحصل على دعم فوري</p>
      </div>
      <button class="icon-btn" onclick="go('#/chat')" aria-label="ابدأ جلسة" style="background:linear-gradient(135deg,var(--accent),var(--accent-2));border:0">${ART.bot(26)}</button>
    </div>
    <div class="between" style="margin-top:18px"><h2 style="font-size:16px">خدماتنا</h2><a class="tiny" href="#/tips">الكل</a></div>
    <div class="grid4">
      <a class="tile" href="#/tips"><span class="ico">${ART.ico.bulb(20)}</span>نصائح نفسية</a>
      <a class="tile" href="#/progress"><span class="ico">${ART.ico.target(20)}</span>أهدافي</a>
      <a class="tile" href="#/progress"><span class="ico">${ART.ico.chart(20)}</span>تقدّمي</a>
      <a class="tile" href="#/profile"><span class="ico">${ART.ico.smile(20)}</span>حالتي</a>
    </div>
    <div class="card" style="margin-top:14px;border-color:var(--line-2)">
      <p style="font-size:14px;font-weight:600">لو في خطر دلوقتي</p>
      <p class="tiny" style="margin-top:4px">التطبيق مش بيعرف يتعامل مع الطوارئ. كلم حد كبير تثق فيه، أو متخصص في مكانك، ولو في خطر على حياتك اتصل برقم الطوارئ في بلدك.</p>
    </div>
  </div>${nav("#/home")}`;
}

function chat() {
  const u = user();
  return `<div class="screen">
    <div class="topbar">
      <button class="icon-btn" onclick="go('#/home')" aria-label="رجوع">›</button>
      <div class="hdr-avatar" style="flex:1;justify-content:center"><span class="title">${esc(t("brand", "ونيس"))}</span> <span style="color:var(--accent)">♥</span></div>
      <button class="icon-btn" onclick="toggleTheme()" aria-label="الوضع">${ST.theme === "dark" ? ART.ico.sun(18) : ART.ico.moon(18)}</button>
    </div>
    <div class="card flat" style="padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:10px">
      ${ART.bot(28)}<p class="tiny">الذكاء الاصطناعي مش متوصل في النسخة دي، فمفيش رد من موديل. الكلام بيتحفظ في متصفحك.</p>
    </div>
    <div style="display:grid;gap:10px">
      ${u.chat.map((m) => `<div class="bubble ${m.role === "me" ? "me" : "them"}">${esc(m.text)}</div>`).join("")}
    </div>
    <div style="flex:1"></div>
    <div class="inputbar">
      <button class="icon-btn" style="width:36px;height:36px" onclick="go('#/session')" aria-label="خيارات">${ART.ico.plus(18)}</button>
      <input id="msg" placeholder="اكتب رسالتك هنا..." onkeydown="if(event.key==='Enter')sendMsg()">
      <button class="send" onclick="sendMsg()" aria-label="إرسال">${ART.ico.send(18)}</button>
    </div>
  </div>${nav("#/chat")}`;
}

function progress() {
  const u = user();
  const done = u.goals.filter((g) => g.done).length;
  const pct = u.goals.length ? Math.round((done / u.goals.length) * 100) : 0;
  const r = 66, c = 2 * Math.PI * r;
  return `<div class="screen">
    ${topbar({ title: "تطورك", back: "#/home", gear: true })}
    <div class="card">
      <div class="ring" role="img" aria-label="${pct}%">
        <svg width="176" height="176" viewBox="0 0 176 176">
          <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--accent-2)"/><stop offset="100%" stop-color="var(--accent)"/></linearGradient></defs>
          <circle cx="88" cy="88" r="${r}" fill="none" stroke="var(--line)" stroke-width="13"/>
          <circle cx="88" cy="88" r="${r}" fill="none" stroke="url(#rg)" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(pct / 100) * c} ${c}" transform="rotate(-90 88 88)"/>
        </svg>
        <b>${pct}%</b>
      </div>
      <p class="tiny" style="text-align:center;margin-top:6px">من أهدافك مكتملة</p>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="between"><h2 style="font-size:16px">أهدافك الحالية</h2><span class="tiny">${done}/${u.goals.length}</span></div>
      <div class="list">
        ${u.goals.length === 0 ? `<p class="tiny">لسه مفيش أهداف. أضف أول هدف وهتلاقي التقدّم بيتحسب لوحده.</p>` : ""}
        ${u.goals.map((g) => `<button class="listrow" onclick="toggleGoal('${g.id}')" style="width:100%">
          <span class="lead">${g.done ? "✓" : "○"}</span>
          <span style="flex:1;text-align:start;${g.done ? "opacity:.75" : ""}">${esc(g.title)}${g.cat ? `<span style="display:block;margin-top:4px">${catChip(g.cat)}</span>` : ""}</span>
          ${g.done ? '<span class="tiny" style="color:var(--accent)">تم</span>' : ""}
        </button>`).join("")}
      </div>
      <button class="btn ghost sm" style="margin-top:12px;width:100%" onclick="addGoal()">${ART.ico.plus(16)} إضافة هدف جديد</button>
    </div>
    <div class="card" style="margin-top:12px;display:flex;align-items:center;gap:10px">
      <span style="font-size:20px">⭐</span>
      <div><p style="font-size:14px;font-weight:600">أنت تتقدم بثبات</p><p class="tiny">استمر في التقدم ❤️</p></div>
    </div>
  </div>${nav("#/home")}`;
}

function tips() {
  const rows = CATS.map((c) => [ART.ico[c.icon](18), c.label, c.id, catVar(c.id)]);
  return `<div class="screen">
    ${topbar({ title: "نصائح نفسية", back: "#/home", gear: true })}
    <div class="card" style="text-align:center">
      <div class="hero">${ART.plant(190)}</div>
      <p style="font-weight:700;font-size:16px;margin-top:6px">تذكّر دائمًا...</p>
      <p class="muted" style="font-size:14px;margin-top:6px">"مشاعرك طبيعية، وأنت لست وحدك."</p>
      <div class="dots"><i class="on"></i><i></i><i></i></div>
    </div>
    <h2 style="font-size:16px;margin-top:16px">مواضيع أخرى</h2>
    <div class="list">
      ${rows.map(([e, label, id, col]) => `<a class="listrow" href="#/session" style="--cat:${col}"><span class="lead" style="color:${col}">${e}</span><span style="flex:1">${esc(label)}</span><span class="tiny">${ART.ico.back(16)}</span></a>`).join("")}
    </div>
  </div>${nav("#/tips")}`;
}

function session() {
  const u = user();
  return `<div class="screen">
    ${topbar({ title: "جلسة دعم نفسي", back: "#/chat", gear: true })}
    <div style="display:grid;gap:10px;margin-top:6px">
      <div class="bubble them" style="max-width:100%">ما الذي يزعجك الآن؟</div>
      ${u.chat.filter((m) => m.role === "me").slice(-2).map((m) => `<div class="bubble me">${esc(m.text)}</div>`).join("")}
      <div class="bubble them">${isCrisis(u.chat.filter((m) => m.role === "me").slice(-1)[0]?.text || "") ? "اللي كتبته مهم، ومش هعديه. أنا مش بعرف أتعامل مع الخطر. كلم حالًا حد كبير تثق فيه أو متخصص في مكانك، ولو في خطر على حياتك اتصل برقم الطوارئ في بلدك." : "مفيش موديل متوصل في النسخة دي، فمفيش رد من ذكاء اصطناعي. لو في حاجة مهمة، كلم حد كبير تثق فيه."}</div>
    </div>
    <div style="flex:1"></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:10px">
      ${["الدراسة", "المستقبل", "العلاقات", "أخرى"].map((c) => `<button class="chip" onclick="pickTopic('${c}')">${c}</button>`).join("")}
    </div>
    <div class="inputbar" style="position:static;margin-bottom:12px">
      <button class="icon-btn" style="width:36px;height:36px" onclick="go('#/chat')" aria-label="رجوع">${ART.ico.plus(18)}</button>
      <input id="msg2" placeholder="اكتب ردك..." onkeydown="if(event.key==='Enter')sendFromSession()">
      <button class="send" onclick="sendFromSession()" aria-label="إرسال">${ART.ico.send(18)}</button>
    </div>
  </div>${nav("#/chat")}`;
}

function profile() {
  const u = user();
  const max = Math.max(1, ...u.moodHistory);
  return `<div class="screen">
    ${topbar({ gear: true })}
    <div style="display:grid;place-items:center;text-align:center;margin-top:6px">
      <div style="border-radius:999px;box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 18%,transparent)">${ART.avatar(96)}</div>
      <p style="font-size:18px;font-weight:700;margin-top:10px">${esc(u.name)}</p>
      <p class="tiny" style="color:var(--accent)">♥ أنت أقوى مما تظن</p>
    </div>
    <div class="stats">
      <div class="stat"><b>${u.streak}</b><span>يوم متتالي</span></div>
      <div class="stat"><b>${Math.round((u.goals.filter((g) => g.done).length / Math.max(1, u.goals.length)) * 100)}%</b><span>تحسن ملحوظ</span></div>
      <div class="stat"><b>${u.sessions}</b><span>جلسة</span></div>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="between"><h2 style="font-size:15px">رحلتك النفسية</h2><span class="tiny" style="color:var(--accent)">↑ تحسن كبير</span></div>
      <div class="chart">${u.moodHistory.map((v) => `<i style="height:${Math.round((v / max) * 100)}%"></i>`).join("")}</div>
    </div>
    <button class="signout" onclick="signOut()"><span>تسجيل الخروج</span>${ART.ico.logout(18)}</button>
    <p class="tiny" style="text-align:center;margin-top:14px">ونيس اسم مبدئي · نسخة تجريبية بحسابات خيالية</p>
  </div>${nav("#/profile")}`;
}

/* ---------- actions ---------- */
function setMood(k) { user().mood = k; user().moodHistory.push(MOODS.findIndex((m) => m[0] === k) + 1); save(); render(); }
function toggleGoal(id) { const g = user().goals.find((x) => x.id === id); g.done = !g.done; save(); render(); }
function addGoal() {
  const host = document.createElement("div");
  host.className = "sheet-wrap";
  host.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="هدف جديد">
    <h2 style="font-size:17px">هدف جديد</h2>
    <p class="tiny" style="margin-top:4px">اختار المجال الأول، وبعدين اكتب الهدف.</p>
    <div class="cat-pick" id="goalCats">
      ${CATS.map((c, i) => `<button type="button" data-cat="${c.id}" style="--cat:${catVar(c.id)}" aria-pressed="${i === 0 ? "true" : "false"}">${ART.ico[c.icon](14)}${esc(c.label)}</button>`).join("")}
    </div>
    <input class="input" id="goalTitle" placeholder="اسم الهدف" style="margin-top:12px" />
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn sm" style="flex:1" id="goalSave">احفظ</button>
      <button class="btn ghost sm" id="goalCancel">إلغاء</button>
    </div>
  </div>`;
  document.body.appendChild(host);
  let picked = CATS[0].id;
  host.querySelectorAll("#goalCats button").forEach((b) => {
    b.onclick = () => {
      picked = b.dataset.cat;
      host.querySelectorAll("#goalCats button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    };
  });
  const close = () => host.remove();
  host.querySelector("#goalCancel").onclick = close;
  host.onclick = (e) => { if (e.target === host) close(); };
  host.querySelector("#goalSave").onclick = () => {
    const el = host.querySelector("#goalTitle");
    const title = (el.value || "").trim();
    if (!title) { el.focus(); return; }
    user().goals.push({ id: uid(), title, cat: picked, done: false });
    save(); close(); render();
  };
  setTimeout(() => host.querySelector("#goalTitle").focus(), 40);
}
function toggleTheme() { ST.theme = ST.theme === "dark" ? "light" : "dark"; save(); render(); }
function startApp() { ST.onboarded = true; save(); go("#/home"); }
function signOut() { ST.onboarded = false; save(); go("#/splash"); }
function go(hash) { location.hash = hash; }
function sendMsg() {
  const el = document.getElementById("msg"); const text = (el.value || "").trim(); if (!text) return;
  const u = user(); u.chat.push({ role: "me", text }); u.sessions += 1;
  u.chat.push({ role: "them", text: isCrisis(text)
    ? "اللي كتبته مهم، ومش هعديه. أنا مش بعرف أتعامل مع الخطر. كلم حالًا حد كبير تثق فيه أو متخصص في مكانك، ولو في خطر على حياتك اتصل برقم الطوارئ في بلدك."
    : "مفيش موديل متوصل في النسخة دي، فمفيش رد من ذكاء اصطناعي. الكلام اللي كتبته اتحفظ في متصفحك. لو في حاجة مهمة، كلم حد كبير تثق فيه." });
  save(); render();
  setTimeout(() => { const i = document.getElementById("msg"); if (i) i.focus(); }, 30);
}
function sendFromSession() {
  const el = document.getElementById("msg2"); const text = (el.value || "").trim(); if (!text) return;
  user().chat.push({ role: "me", text }); save(); go("#/session"); render();
}
function pickTopic(c) { const el = document.getElementById("msg2"); if (el) { el.value = c + ": "; el.focus(); } }

/* ---------- router ---------- */
function render() {
  document.documentElement.dataset.theme = ST.theme;
  const h = location.hash.replace(/^#/, "") || (ST.onboarded ? "/home" : "/splash");
  const map = { "/splash": splash, "/onboarding": onboarding, "/home": home, "/chat": chat, "/progress": progress, "/tips": tips, "/session": session, "/profile": profile };
  const fn = map[h] || home;
  document.getElementById("root").innerHTML = fn();
  window.scrollTo(0, 0);
  if (h === "/splash") {
    const bar = document.getElementById("bar");
    if (bar) setTimeout(() => { bar.style.transition = "width 1.4s ease"; bar.style.width = "100%"; }, 60);
    setTimeout(() => { if (location.hash === "#/splash" || !location.hash) go(ST.onboarded ? "#/home" : "#/onboarding"); }, 1700);
  }
  if (h === "/session" || h === "/chat") setTimeout(() => { const i = document.getElementById("msg2") || document.getElementById("msg"); if (i) i.focus(); }, 50);
}
window.addEventListener("hashchange", render);
render();
