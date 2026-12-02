/**
 * End-to-end check for the admin panel, driven over Chrome DevTools Protocol.
 *
 *   node rea/admin-e2e.mjs
 *
 * Requires a production server on :3211 and Chrome started with
 * --remote-debugging-port=9333. Walks: unauthenticated redirect, login,
 * photo upload, create, public visibility, delete, public disappearance.
 */
const CDP = "http://127.0.0.1:9333";
const BASE = "http://localhost:3211";
const PASSWORD = process.env.ADMIN_TEST_PASSWORD ?? "Sri@VijayNagar#2026";
const PHOTO = new URL("../public/images/product-chain.jpg", import.meta.url).pathname.replace(
  /^\/([A-Za-z]:)/,
  "$1",
);

const log = (...args) => console.log(...args);
const fail = (message) => {
  console.error("FAIL:", message);
  process.exitCode = 1;
};

async function connect() {
  const list = await (await fetch(`${CDP}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  if (!page) throw new Error("no page target");

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(JSON.stringify(message.error)));
      else resolve(message.result);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };

  return { ws, send, evaluate };
}

async function waitFor(evaluate, expression, label, timeoutMs = 15000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await evaluate(expression)) return true;
    await new Promise((r) => setTimeout(r, 250));
  }
  fail(`timed out waiting for ${label}`);
  return false;
}

const setValue = `
function setValue(el, value) {
  if (!el) return false;
  const proto = el instanceof HTMLTextAreaElement
    ? HTMLTextAreaElement.prototype
    : el instanceof HTMLSelectElement
      ? HTMLSelectElement.prototype
      : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
  setter.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}
`;

async function main() {
  const { ws, send, evaluate } = await connect();
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Network.clearBrowserCookies");
  await send("Storage.clearDataForOrigin", { origin: BASE, storageTypes: "all" });

  const goto = async (path) => {
    await send("Page.navigate", { url: BASE + path });
    await waitFor(evaluate, "document.readyState === 'complete'", `load ${path}`);
    await new Promise((r) => setTimeout(r, 400));
  };

  // 1. Unauthenticated /admin must land on the login page.
  await goto("/admin");
  const gatePath = await evaluate("location.pathname");
  log("1. /admin unauth ->", gatePath);
  if (gatePath !== "/admin/login") fail(`expected /admin/login, got ${gatePath}`);
  const leaked = await evaluate("document.body.innerText.includes('Temple Motif')");
  if (leaked) fail("product data leaked on the unauthenticated admin page");

  // 2. Wrong password is rejected.
  await goto("/admin/login");
  await evaluate(`${setValue}; setValue(document.querySelector('#password'), 'definitely-wrong')`);
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await new Promise((r) => setTimeout(r, 1200));
  const stillLogin = await evaluate("location.pathname");
  if (stillLogin !== "/admin/login") fail("wrong password was accepted");
  log("2. wrong password rejected");

  // 3. Correct password signs in.
  await evaluate(`${setValue}; setValue(document.querySelector('#password'), ${JSON.stringify(PASSWORD)})`);
  await evaluate("document.querySelector('form button[type=submit]').click()");
  await waitFor(evaluate, "location.pathname === '/admin'", "redirect to /admin");
  const shelf = await evaluate("document.body.innerText");
  if (!shelf.includes("The shelf")) fail("admin home did not render");
  log("3. signed in, admin home rendered");

  // 4. Create a piece through the real form, including a Blob upload.
  await goto("/admin/products/new");
  const name = `E2E Test Kada ${Date.now()}`;
  const slug = `e2e-test-kada-${Date.now()}`;

  const doc = await send("DOM.getDocument", { depth: -1 });
  const fileInput = await send("DOM.querySelector", {
    nodeId: doc.root.nodeId,
    selector: 'input[type="file"]',
  });
  if (!fileInput.nodeId) fail("file input not found");
  await send("DOM.setFileInputFiles", { nodeId: fileInput.nodeId, files: [PHOTO] });

  const uploaded = await waitFor(
    evaluate,
    `((document.querySelector('input[name=imageUrl]')||{}).value||'').startsWith('https://')`,
    "photo upload",
    30000,
  );
  if (!uploaded) fail("photo did not upload");
  log("4. photo uploaded to Blob");

  await evaluate(`${setValue};
    setValue(document.querySelector('input[name=name]'), ${JSON.stringify(name)});
    setValue(document.querySelector('input[name=slug]'), ${JSON.stringify(slug)});
    setValue(document.querySelector('select[name=category]'), 'bangles');
    setValue(document.querySelector('select[name=karat]'), '22K');
    setValue(document.querySelector('input[name=metal]'), '22K yellow gold');
    setValue(document.querySelector('input[name=netWeight]'), '12.5');
    setValue(document.querySelector('input[name=grossWeight]'), '12.7');
    setValue(document.querySelector('input[name=makingValue]'), '390');
    setValue(document.querySelector('input[name=alt]'), 'E2E test gold kada on an ivory surface');
    setValue(document.querySelector('textarea[name=story]'), 'A test piece created by the automated check to prove the admin panel works end to end.');
    setValue(document.querySelector('input[name=pieces]'), '2');
  `);

  const preview = await evaluate("document.body.innerText");
  log("   price preview shows:", (preview.match(/₹[\d,]+/) ?? ["none"])[0]);

  await evaluate("(() => { const f = [...document.querySelectorAll('form')].find(f => f.querySelector('input[name=name]')); f.querySelector('button[type=submit]').click(); })()");
  const saved = await waitFor(
    evaluate,
    "location.pathname === '/admin' && document.body.innerText.includes('Saved')",
    "save redirect",
    20000,
  );
  if (!saved) fail("save did not complete");
  const listed = await evaluate(`document.body.innerText.includes(${JSON.stringify(name)})`);
  if (!listed) fail("new piece is not in the admin list");
  log("5. created and listed in admin");

  // 5. It must be live on the public shelf.
  await goto("/collections/bangles");
  const publicListed = await evaluate(`document.body.innerText.includes(${JSON.stringify(name)})`);
  if (!publicListed) fail("new piece did not appear on /collections/bangles");
  log("6. visible on the public shelf");

  await goto(`/product/${slug}`);
  const pdp = await evaluate("document.body.innerText");
  if (!pdp.includes(name)) fail("PDP did not render the new piece");
  log("7. PDP renders:", (pdp.match(/₹[\d,]+/) ?? ["no price"])[0]);

  // 6. Delete it again.
  await goto("/admin");
  await evaluate("window.confirm = () => true");
  await evaluate(`(() => {
    const items = [...document.querySelectorAll('li')];
    const row = items.find((li) => li.innerText.includes(${JSON.stringify(name)}));
    row.querySelector('button').click();
  })()`);
  await waitFor(
    evaluate,
    "document.body.innerText.includes('Piece deleted')",
    "delete redirect",
    20000,
  );
  const gone = await evaluate(`!document.body.innerText.includes(${JSON.stringify(name)})`);
  if (!gone) fail("deleted piece still in the admin list");
  log("8. deleted");

  await goto("/collections/bangles");
  const publicGone = await evaluate(`!document.body.innerText.includes(${JSON.stringify(name)})`);
  if (!publicGone) fail("deleted piece still visible publicly");
  log("9. gone from the public shelf");

  ws.close();
  log(process.exitCode ? "\nE2E FAILED" : "\nE2E PASSED");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
