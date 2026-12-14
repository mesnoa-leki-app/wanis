const puppeteer = require("/home/sandbox/apps/wanis-app/node_modules/puppeteer-core");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const BASE = "https://mesnoa-leki-app.github.io/wanis/";
const screens = ["splash", "onboarding", "home", "chat", "progress", "tips", "session", "profile"];
(async () => {
  const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"], headless: "new" });
  for (const w of [390, 320]) {
    for (const theme of ["dark", "light"]) {
      const p = await b.newPage();
      await p.setViewport({ width: w, height: 800, deviceScaleFactor: 2 });
      const errs = [];
      p.on("pageerror", (e) => errs.push(e.message.slice(0, 60)));
      const res = await p.goto(BASE, { waitUntil: "networkidle2", timeout: 60000 });
      await p.evaluate((t) => { const s = JSON.parse(localStorage.getItem("wanis_v2") || "null"); if (s) { s.theme = t; s.onboarded = true; localStorage.setItem("wanis_v2", JSON.stringify(s)); } else { localStorage.setItem("wanis_v2", JSON.stringify({ theme: t, lang: "ar", onboarded: true, session: null, user: { name: "محمد", mood: null, streak: 7, sessions: 12, goals: [], chat: [], moodHistory: [3,2,4,3,5,4,4] } })); } }, theme);
      await p.evaluate(() => location.reload());
      await wait(700);
      const out = [];
      for (const s of screens) {
        await p.evaluate((h) => { location.hash = "#/" + h; }, s);
        await wait(s === "splash" ? 120 : 240);
        const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
        out.push(s + (over ? "!OVER" : ""));
        await p.screenshot({ path: `/downloads/stage2/v2live-${w}-${theme}-${s}.png` });
      }
      console.log(w, theme, res.status(), out.join(" "), "errs:", errs.length);
      await p.close();
    }
  }
  await b.close();
})();
