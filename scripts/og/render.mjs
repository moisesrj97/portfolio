import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const card = pathToFileURL(
	fileURLToPath(new URL("card.html", import.meta.url)),
).href;
const out = fileURLToPath(new URL("../../public/og.png", import.meta.url));
const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(
	"google-chrome",
	[
		"--headless=new",
		"--disable-gpu",
		"--hide-scrollbars",
		"--allow-file-access-from-files",
		`--remote-debugging-port=${port}`,
		`--user-data-dir=/tmp/og-chrome-${port}`,
		"about:blank",
	],
	{ stdio: "ignore" },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
	await sleep(200);
	try {
		const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
		target = targets.find((t) => t.type === "page");
	} catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener("open", resolve));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
	const message = JSON.parse(event.data);
	if (message.id && pending.has(message.id)) {
		pending.get(message.id)(message.result);
		pending.delete(message.id);
	}
});
const send = (method, params = {}) =>
	new Promise((resolve) => {
		const next = ++id;
		pending.set(next, resolve);
		ws.send(JSON.stringify({ id: next, method, params }));
	});

await send("Emulation.setDeviceMetricsOverride", {
	width: 1200,
	height: 630,
	deviceScaleFactor: 1,
	mobile: false,
});
await send("Page.enable");
await send("Page.navigate", { url: card });
await sleep(800);
await send("Runtime.evaluate", {
	expression: "document.fonts.ready",
	awaitPromise: true,
});
const shot = await send("Page.captureScreenshot", {
	format: "png",
	clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
});
writeFileSync(out, Buffer.from(shot.data, "base64"));
ws.close();
chrome.kill();
console.log(out);
