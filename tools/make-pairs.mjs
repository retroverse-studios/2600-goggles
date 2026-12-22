// The pictures that change when the goggles come off, apart from the horse and the film stills.
// Writes the Earth as Picture Cart draws it and the same part of NASA's photo, the frame of
// A Trip to the Moon behind the picture house's moon, and Ode to Joy as written music.
// Needs ../picture-cart and ../picture-house (with its films) beside this folder, ffmpeg and ImageMagick.
import { execFileSync as run } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const top = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), img = (f) => path.join(top, 'site/img', f);
const { convert, frame, DEFAULTS } = await import(path.join(top, '../picture-cart/src/core/convert.js'));
const { screen, KINDS } = await import(path.join(top, '../picture-cart/src/core/cart.js'));

// The Earth, close up, as one of Picture Cart's full-screen pictures
const photo = path.join(top, '../picture-cart/page/earthrise.jpg'), W = 390, H = 196, cut = [photo, '-crop', `${W}x${H}+64+18`, '+repage'];
const data = run('magick', [...cut, '-depth', '8', 'rgba:-'], { maxBuffer: 1 << 26 }), look = { ...DEFAULTS, kind: 'full', dither: 'none', colour: 1.5 };
const { left, dot, wide } = KINDS.full, f = frame(W, H, look), pic = convert({ width: W, height: H, data }, look);
run('magick', ['-size', '160x192', '-depth', '8', 'rgba:-', '-crop', `${wide * dot}x${f.lines}+${left}+${(192 - f.lines) / 2}`, '+repage', '-sample', '640x448!', img('picture-cart.png')], { input: Buffer.from(screen(pic)) });
run('magick', [...cut, '-crop', `${Math.round(f.w)}x${Math.round(f.h)}+${Math.round(f.x)}+${Math.round(f.y)}`, '+repage', '-resize', '640x448!', '-quality', '85', img('picture-cart-off.jpg')]);

// The moon: 169 pictures into the scene, at 12 a second
run('ffmpeg', ['-v', 'error', '-y', '-ss', String(352.5 + 169 / 12), '-i', path.join(top, '../picture-house/films/moon.mp4'), '-frames:v', '1', '-vf', "crop='min(iw,ih*10/7)':'min(ih,iw*7/10)',scale=640:448:flags=lanczos", '-q:v', '4', img('picture-house-off.jpg')]);

// Ode to Joy, its first four bars. Steps count up from the bottom line, E.
const BARS = [[[0, 1], [0, 1], [1, 1], [2, 1]], [[2, 1], [1, 1], [0, 1], [-1, 1]], [[-2, 1], [-2, 1], [-1, 1], [0, 1]], [[0, 1.5], [-1, 0.5], [-1, 2]]];
const BASE = 262, GAP = 24, y = (step) => BASE - (step * GAP) / 2, out = []; let x = 60;
for (let i = 0; i < 5; i++) out.push(`<path d="M20 ${BASE - i * GAP}H620"/>`);
for (const [b, bar] of BARS.entries()) {
  for (const [step, beats] of bar) {
    const h = y(step), open = beats === 2;
    out.push(`<ellipse cx="${x}" cy="${h}" rx="14" ry="10" transform="rotate(-20 ${x} ${h})" fill="${open ? 'none' : '#26231d'}"${open ? ' stroke-width="4"' : ''}/><path d="M${x + 13} ${h - 4}V${h - 82}"/>`);
    if (step === -2) out.push(`<path d="M${x - 24} ${h}H${x + 24}"/>`);
    if (beats === 1.5) out.push(`<circle cx="${x + 25}" cy="${h - 6}" r="4" fill="#26231d" stroke="none"/>`);
    if (beats === 0.5) out.push(`<path d="M${x + 13} ${h - 82}c2 20 22 24 14 46" fill="none"/>`);
    x += beats === 1.5 ? 42 : 32;
  }
  const line = b < 3 ? 40 + (b + 1) * 145 : 620; if (b < 3) out.push(`<path d="M${line} ${BASE}V${BASE - 4 * GAP}"/>`); x = line + 25;
}
out.push(`<path d="M611 ${BASE}V${BASE - 4 * GAP}"/><path d="M618 ${BASE}V${BASE - 4 * GAP}" stroke-width="6"/>`);
fs.writeFileSync(img('song-to-atari-off.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 424"><path fill="#fffdf7" d="M0 0h640v424H0z"/><g stroke="#26231d" stroke-width="2.5" fill="none">${out.join('')}</g></svg>\n`);

// Film stills, each beside its own frame, from Film to Atari
for (const [from, to] of [['train', 'film-clip'], ['dance', 'film-to-atari']]) for (const [a, b] of [['.png', '.png'], ['-film.jpg', '-off.jpg']]) fs.copyFileSync(path.join(top, '../film-to-atari/site/img', from + a), img(to + b));
// The bytes card: the photo of the horse it reads
run('magick', [img('horse.jpg'), '-crop', '548x384+0+0', '+repage', '-resize', '640x424^', '-gravity', 'center', '-extent', '640x424', '-quality', '85', img('binary-to-atari-off.jpg')]);
