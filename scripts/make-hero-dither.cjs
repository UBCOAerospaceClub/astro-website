// Makes a red/black ordered-dither (Bayer 8x8) gradient as a tiny PNG.
// Usage (from the project folder):
//   node scripts/make-hero-dither.cjs public/media/hero-dither.png down 200
// Directions: horizontal (red on the left), up (red at the bottom), down (red at the top).
// Change `level` below to make the gradient softer or harsher.
const fs = require("fs"), zlib = require("zlib");
const [out, dir, lenArg] = process.argv.slice(2);
const L = +lenArg, T = 8;
const W = dir === "horizontal" ? L : T, H = dir === "horizontal" ? T : L;
if (!["horizontal", "up", "down"].includes(dir)) throw new Error("direction must be horizontal, up or down");
const b = [[0,32,8,40,2,34,10,42],[48,16,56,24,50,18,58,26],[12,44,4,36,14,46,6,38],[60,28,52,20,62,30,54,22],[3,35,11,43,1,33,9,41],[51,19,59,27,49,17,57,25],[15,47,7,39,13,45,5,37],[63,31,55,23,61,29,53,21]];
const red = [255, 59, 47], black = [0, 0, 0];
// Harsh curve: solid red for the first 18%, then a steep fall to black by 80%.
const level = t => { const x = Math.min(1, Math.max(0, (t - 0.18) / 0.62)); return 1 - Math.pow(x, 0.8); };
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) {
  raw[y * (W * 3 + 1)] = 0;
  for (let x = 0; x < W; x++) {
    // t runs from the red edge: left (horizontal), bottom (up) or top (down)
    const t = dir === "horizontal" ? x / (W - 1) : dir === "up" ? (H - 1 - y) / (H - 1) : y / (H - 1);
    const on = level(t) > (b[y % 8][x % 8] + 0.5) / 64;
    const c = on ? red : black, i = y * (W * 3 + 1) + 1 + x * 3;
    raw[i] = c[0]; raw[i + 1] = c[1]; raw[i + 2] = c[2];
  }
}
const crc = (buf) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = 0xffffffff; for (const v of buf) r = t[(r ^ v) & 255] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(out, Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]));
console.log(out, W + "x" + H);
