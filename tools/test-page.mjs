// Opens the page in Chrome with no window: the film plays, the goggles come off and go back on,
// every picture loads, nothing scrolls sideways on a phone, and nothing outside is asked for.
// Give a folder to save screenshots in.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chrome } from '../../picture-cart/tools/chrome.mjs';

const site = path.join(path.dirname(fileURLToPath(import.meta.url)), '../site'), shots = process.argv[2];
const TYPES = { html: 'text/html', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', mp3: 'audio/mpeg' };
const server = http.createServer((q, a) => {
  const f = path.join(site, q.url === '/' ? 'index.html' : q.url.split('?')[0]);
  if (!fs.existsSync(f)) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] ?? 'text/plain' }); a.end(fs.readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const home = `http://127.0.0.1:${server.address().port}/`, bad = [], ok = (yes, what) => { console.log(yes ? 'ok  ' : 'FAIL', what); if (!yes) bad.push(what); };
const PICTURE = 'document.getElementById("tv").toDataURL()';

async function visit(name, size) {
  const c = await chrome(home, size);
  try {
    await c.js('document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; })');
    ok(await c.until('[...document.images].every((i) => i.complete && i.naturalWidth)', 10000), name + ': every picture loads');
    const a = await c.js(PICTURE); ok(await c.until(`${PICTURE} !== ${JSON.stringify(a)}`, 3000), name + ': the film plays');
    await c.js('document.getElementById("still").click()');
    const on = await c.js(PICTURE); await c.wait(300); ok(on === await c.js(PICTURE), name + ': pause holds it');
    if (shots) await c.shot(path.join(shots, name + '-on.png'), true);
    await c.js('document.getElementById("goggles").click()');
    ok(on !== await c.js(PICTURE) && await c.js('document.documentElement.dataset.goggles') === 'off', name + ': goggles off');
    if (shots) await c.shot(path.join(shots, name + '-off.png'), true);
    ok(await c.until('[...document.querySelectorAll("img[data-off]")].every((i) => i.getAttribute("src") === i.dataset.off && i.alt === i.dataset.offAlt && i.complete && i.naturalWidth)', 5000), name + ': the other pictures show what they came from');
    ok(await c.js('new Set([...document.querySelectorAll(".card img")].map((i) => Math.round(i.getBoundingClientRect().height))).size === 1'), name + ': card pictures stay one height');
    await c.js('scrollTo(0, 1500)'); ok(await c.until('!document.getElementById("flip").hidden', 3000), name + ': the button follows down the page');
    await c.js('document.getElementById("flip").click()'); ok(await c.until('[...document.querySelectorAll("img[data-off]")].every((i) => i.getAttribute("src") !== i.dataset.off && i.complete && i.naturalWidth)', 5000), name + ': and puts the goggles back on');
    await c.js('scrollTo(0, 0)'); ok(await c.until('document.getElementById("flip").hidden', 3000), name + ': and goes away at the top');
    await c.js('document.getElementById("goggles").click()');
    await c.js('document.getElementById("goggles").click()'); ok(on === await c.js(PICTURE), name + ': goggles back on');
    ok(await c.js('document.documentElement.scrollWidth <= innerWidth'), name + ': no sideways scroll');
    ok(await c.js('new Set([...document.querySelectorAll(".card img")].map((i) => Math.round(i.getBoundingClientRect().height))).size === 1'), name + ': card pictures are one height');
    const inside = await c.js('[...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")).filter((h) => !/^https?:/.test(h))');
    for (const h of new Set(inside)) ok(h[0] === '#' ? await c.js(`!!document.querySelector(${JSON.stringify(h)})`) : fs.existsSync(path.join(site, h.split('#')[0])), `${name}: link ${h}`);
    ok(c.asked.every((u) => u.startsWith(home) || u.startsWith('data:')), name + ': nothing asked for outside');
    ok(!c.errors.length, name + ': no errors ' + c.errors.join(' '));
  } finally { await c.close(); }
}
await Promise.all([visit('desk', { width: 1280, height: 900 }), visit('phone', { width: 390, height: 844, mobile: true })]);
server.close(); if (bad.length) process.exit(1);
