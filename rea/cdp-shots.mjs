const TARGET = process.argv[2];
const OUT = process.argv[3] || "sri-jewellery/rea";
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync(OUT, { recursive: true });
const ws = new WebSocket(TARGET);
let id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => {
  const i = ++id; pending.set(i, { res, rej });
  ws.send(JSON.stringify({ id: i, method, params }));
  setTimeout(() => { if (pending.has(i)) { pending.delete(i); rej(new Error("timeout " + method)); } }, 90000);
});
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); }
});
ws.addEventListener("open", async () => {
  try {
    await send("Page.enable");
    const m = await send("Page.getLayoutMetrics");
    const W = Math.ceil(m.cssContentSize.width) || 1440;
    const H = Math.ceil(m.cssContentSize.height) || 8008;
    const SLICE = 1600, SCALE = 0.5;
    const n = Math.ceil(H / SLICE);
    for (let k = 0; k < n; k++) {
      const y = k * SLICE;
      const h = Math.min(SLICE, H - y);
      const shot = await send("Page.captureScreenshot", {
        format: "jpeg", quality: 82, captureBeyondViewport: true,
        clip: { x: 0, y, width: W, height: h, scale: SCALE },
      });
      const f = `${OUT}/tq-slice-${String(k).padStart(2, "0")}.jpg`;
      writeFileSync(f, Buffer.from(shot.data, "base64"));
      console.log("wrote", f, `${Math.round(W*SCALE)}x${Math.round(h*SCALE)}`);
    }
  } catch (e) { console.error("ERR", e.message); process.exitCode = 1; }
  finally { ws.close(); }
});
