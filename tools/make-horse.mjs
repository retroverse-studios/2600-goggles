// Cuts the eleven galloping frames out of Muybridge's plate, lines them up on the rider's cap
// and the ground, and converts each one with Picture Cart's own converter.
// Writes two strips the page plays: site/img/horse.jpg and site/img/horse-2600.png.
// Needs ../picture-cart beside this folder, and ffmpeg and ImageMagick.
import { execFileSync as run } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const top = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { convert } = await import(path.join(top, '../picture-cart/src/core/convert.js'));
const { screen } = await import(path.join(top, '../picture-cart/src/core/cart.js'));

// Rider's cap (x) and ground (y), measured on the plate shrunk to 1400 wide
const CAPS = [[224, 563, 906, 1243], [229, 565, 905, 1236], [224, 562, 897]], GROUND = [222, 444, 662];
const SCALE = 5694 / 1400, W = 274, H = 192;
const plate = path.join(top, 'source/horse-in-motion.jpg'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'goggles-')), n = (v) => Math.round(v * SCALE);
// The sky and ground, a colour for each band of lines, top to bottom, as 2600 colour numbers.
// The photographs are grey: these colours are ours.
const SKY = [66, 68, 70, 54, 56, 40, 42, 26, 28, 30], GRASS = [218, 216, 214, 212], HORIZON = 150;
const band = (list, y, from, to) => list[Math.min(list.length - 1, Math.floor(((y - from) * list.length) / (to - from)))];
// Each line keeps its shape and gets black for the dark dots and one band colour for the rest.
function paint(pic) {
  const bright = (c) => c & 14;
  for (let y = 0; y < 192; y++) {
    const flip = bright(pic.ink[y]) > bright(pic.paper[y]), dark = Math.min(bright(pic.ink[y]), bright(pic.paper[y])) < 7;
    for (let x = 0; x < pic.wide; x++) { const i = y * pic.wide + x; pic.bits[i] = dark && (flip ? !pic.bits[i] : pic.bits[i]) ? 1 : 0; }
    pic.ink[y] = 0; pic.paper[y] = y < HORIZON ? band(SKY, y, 0, HORIZON) : band(GRASS, y, HORIZON, 192);
  }
  return pic;
}
const photos = [], screens = [];
CAPS.forEach((row, r) => row.forEach((cap) => {
  const name = path.join(tmp, String(photos.length).padStart(2, '0'));
  run('magick', [plate, '-crop', `${n(W)}x${n(H)}+${n(cap - 161)}+${n(GROUND[r] - 175)}`, '+repage', '-resize', '548x384!', name + '.png']);
  const data = run('magick', [name + '.png', '-depth', '8', 'rgba:-'], { maxBuffer: 1 << 26 });
  const rgba = screen(paint(convert({ width: 548, height: 384, data }, { kind: 'full', colours: 0, dither: 'none', sharpen: 0, shape: 'stretch' })));
  fs.writeFileSync(name + '.rgba', rgba);
  run('magick', ['-size', '160x192', '-depth', '8', 'rgba:' + name + '.rgba', name + '-2600.png']);
  photos.push(name + '.png'); screens.push(name + '-2600.png');
}));
run('magick', [...photos, '+append', '-quality', '80', path.join(top, 'site/img/horse.jpg')]);
run('magick', [...screens, '+append', path.join(top, 'site/img/horse-2600.png')]);
fs.rmSync(tmp, { recursive: true });
console.log(photos.length, 'frames');
