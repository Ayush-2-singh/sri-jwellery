// Minimal CDP client: full-page screenshot + computed design-token extraction.
const TARGET = process.argv[2];
const OUT = process.argv[3] || "sri-jewellery/rea";
import { writeFileSync, mkdirSync } from "node:fs";

mkdirSync(OUT, { recursive: true });

const ws = new WebSocket(TARGET);
let id = 0;
const pending = new Map();

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const msgId = ++id;
    pending.set(msgId, { resolve, reject });
    ws.send(JSON.stringify({ id: msgId, method, params }));
    setTimeout(() => {
      if (pending.has(msgId)) {
        pending.delete(msgId);
        reject(new Error("timeout: " + method));
      }
    }, 60000);
  });
}

ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  }
});

const EVAL = String.raw`
(() => {
  const out = {};
  const cs = getComputedStyle(document.documentElement);

  // 1. CSS custom properties declared anywhere in accessible stylesheets
  const vars = {};
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch (e) { continue; }
    if (!rules) continue;
    const walk = (list) => {
      for (const r of list) {
        if (r.style && r.style.length) {
          for (const p of r.style) {
            if (p.startsWith("--") && !(p in vars)) vars[p] = r.style.getPropertyValue(p).trim();
          }
        }
        if (r.cssRules) walk(r.cssRules);
      }
    };
    try { walk(rules); } catch (e) {}
  }
  out.cssVariablesCount = Object.keys(vars).length;
  const group = {};
  for (const [k, v] of Object.entries(vars)) {
    const g = k.split("-").filter(Boolean)[0] || "other";
    (group[g] ||= {})[k] = v;
  }
  out.cssVariables = group;

  // 2. Font families in use, weighted by element count
  const fontCount = {};
  const sizeCount = {};
  const weightCount = {};
  const colorCount = {};
  const bgCount = {};
  const radiusCount = {};
  const els = document.querySelectorAll("body *");
  for (const el of els) {
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden") continue;
    const txt = (el.textContent || "").trim();
    if (!txt) continue;
    fontCount[s.fontFamily] = (fontCount[s.fontFamily] || 0) + 1;
    sizeCount[s.fontSize] = (sizeCount[s.fontSize] || 0) + 1;
    weightCount[s.fontWeight] = (weightCount[s.fontWeight] || 0) + 1;
    colorCount[s.color] = (colorCount[s.color] || 0) + 1;
    if (s.backgroundColor && s.backgroundColor !== "rgba(0, 0, 0, 0)")
      bgCount[s.backgroundColor] = (bgCount[s.backgroundColor] || 0) + 1;
    if (s.borderRadius && s.borderRadius !== "0px")
      radiusCount[s.borderRadius] = (radiusCount[s.borderRadius] || 0) + 1;
  }
  const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  out.fonts = top(fontCount, 10);
  out.fontSizes = top(sizeCount, 20);
  out.fontWeights = top(weightCount, 8);
  out.textColors = top(colorCount, 15);
  out.backgrounds = top(bgCount, 15);
  out.radii = top(radiusCount, 10);

  // 3. Root font / body baseline
  const b = getComputedStyle(document.body);
  out.body = { fontFamily: b.fontFamily, fontSize: b.fontSize, color: b.color, background: b.backgroundColor, lineHeight: b.lineHeight };

  // 4. Pagetype / layout metrics
  out.layout = {
    viewport: window.innerWidth + "x" + window.innerHeight,
    docHeight: document.documentElement.scrollHeight,
    maxContentWidths: [...new Set([...document.querySelectorAll("body *")].map(e => getComputedStyle(e).maxWidth).filter(v => v && v !== "none"))].slice(0, 20),
    containerPaddings: [...new Set([...document.querySelectorAll("body *")].map(e => getComputedStyle(e).paddingLeft).filter(v => v && v !== "0px"))].slice(0, 20),
  };

  // 5. Section / module order (top-level blocks)
  const sections = [...document.querySelectorAll("main > *, body > div > section, section")].slice(0, 60)
    .map((el, i) => {
      const r = el.getBoundingClientRect();
      const h = el.querySelector("h1,h2,h3,h4");
      return {
        i,
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").toString().slice(0, 80),
        top: Math.round(r.top + window.scrollY),
        height: Math.round(r.height),
        heading: h ? h.textContent.trim().slice(0, 90) : null,
        text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 160),
      };
    });
  out.sections = sections;

  // 6. Headings inventory
  out.headings = [...document.querySelectorAll("h1,h2,h3")].slice(0, 40).map(h => {
    const s = getComputedStyle(h);
    return { tag: h.tagName, text: h.innerText.replace(/\s+/g, " ").trim().slice(0, 80), fontSize: s.fontSize, fontWeight: s.fontWeight, fontFamily: s.fontFamily.split(",")[0], letterSpacing: s.letterSpacing, textTransform: s.textTransform, color: s.color };
  });

  // 7. Buttons / CTA styling
  out.ctas = [...document.querySelectorAll("button, a[class*=btn], a[class*=button]")].slice(0, 20).map(el => {
    const s = getComputedStyle(el);
    return { text: el.innerText.replace(/\s+/g, " ").trim().slice(0, 40), bg: s.backgroundColor, color: s.color, radius: s.borderRadius, font: s.fontSize + "/" + s.fontWeight, border: s.border, padding: s.padding };
  }).filter(c => c.text);

  // 8. Header / nav structure
  const header = document.querySelector("header");
  out.header = header ? {
    height: Math.round(header.getBoundingClientRect().height),
    bg: getComputedStyle(header).backgroundColor,
    position: getComputedStyle(header).position,
    items: [...header.querySelectorAll("a,nav > *")].slice(0, 30).map(a => (a.innerText || "").replace(/\s+/g, " ").trim().slice(0, 40)).filter(Boolean),
  } : null;

  // 9. Images: count + common sizes/aspect
  const imgs = [...document.images].filter(i => i.naturalWidth > 0);
  out.images = {
    count: imgs.length,
    samples: imgs.slice(0, 12).map(i => ({ w: i.naturalWidth, h: i.naturalHeight, alt: (i.alt || "").slice(0, 60), src: i.currentSrc.split("/").pop().slice(0, 60) })),
  };

  // 10. Breakpoints present in stylesheets
  const bps = new Set();
  for (const sheet of document.styleSheets) {
    let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
    if (!rules) continue;
    for (const r of rules) {
      if (r.media && r.media.mediaText && r.media.mediaText.includes("width")) bps.add(r.media.mediaText);
    }
  }
  out.breakpoints = [...bps].slice(0, 25);

  return JSON.stringify(out);
})()
`;

ws.addEventListener("open", async () => {
  try {
    await send("Runtime.enable");
    await send("Page.enable");

    const r = await send("Runtime.evaluate", { expression: EVAL, returnByValue: true, awaitPromise: false });
    const tokens = JSON.parse(r.result.value);
    writeFileSync(`${OUT}/tanishq-tokens.json`, JSON.stringify(tokens, null, 2));
    console.log("tokens written:", `${OUT}/tanishq-tokens.json`);
    console.log("docHeight:", tokens.layout.docHeight, "sections:", tokens.sections.length);
    console.log("fonts:", JSON.stringify(tokens.fonts.slice(0, 4)));
    console.log("body:", JSON.stringify(tokens.body));

    // Scroll through the page to trigger lazy-loaded sections
    await send("Runtime.evaluate", {
      expression: `(async () => { const h = document.documentElement.scrollHeight; for (let y = 0; y < h; y += 800) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 600)); return h; })()`,
      awaitPromise: true, returnByValue: true,
    });

    const metrics = await send("Page.getLayoutMetrics");
    const w = Math.ceil(metrics.cssContentSize.width) || 1440;
    const h = Math.ceil(metrics.cssContentSize.height) || 3000;
    console.log("full page:", w + "x" + h);

    const shot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: w, height: Math.min(h, 20000), scale: 1 },
    });
    writeFileSync(`${OUT}/tanishq-home-full.png`, Buffer.from(shot.data, "base64"));
    console.log("screenshot written:", `${OUT}/tanishq-home-full.png`);
  } catch (e) {
    console.error("ERR", e.message);
    process.exitCode = 1;
  } finally {
    ws.close();
  }
});
ws.addEventListener("error", (e) => { console.error("WS error", e.message || e); process.exitCode = 1; });
