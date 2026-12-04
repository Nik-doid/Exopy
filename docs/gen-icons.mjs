// One-off generator for favicon, mark and Open Graph image from the original logo.png.
import sharp from 'sharp';
const src = 'logo.png';
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const x0 = 6, y0 = 28, x1 = 102, y1 = 140;
const w = x1 - x0, h = y1 - y0;
const out = Buffer.alloc(w * h * 4);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const sx = x + x0, sy = y + y0, si = (sy * W + sx) * 4, di = (y * w + x) * 4;
  const isText = sx >= 79 && sy >= 80;
  for (let c = 0; c < 4; c++) out[di + c] = isText && c === 3 ? 0 : data[si + c];
}
const mark = sharp(out, { raw: { width: w, height: h, channels: 4 } }).png();
await mark.clone().toFile('public/mark.png');
const markBuf = await mark.toBuffer();
async function icon(size, file, pad = 0.16) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(markBuf).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const r = Math.round(size * 0.22);
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#161B17"/></svg>`);
  await sharp(bg).composite([{ input: m, gravity: 'center' }]).png().toFile(file);
}
await icon(32, 'public/favicon-32.png', 0.1);
await icon(180, 'public/apple-touch-icon.png');
await icon(512, 'public/icon-512.png');
const logoBig = await sharp(src).resize(420).toBuffer();
const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#161B17"/>
<rect x="0" y="618" width="1200" height="12" fill="#49D257"/>
<text x="560" y="270" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="46" font-weight="700" fill="#EDEFE9">AI engines that answer</text>
<text x="560" y="330" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="46" font-weight="700" fill="#EDEFE9">from your organization's</text>
<text x="560" y="390" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="46" font-weight="700" fill="#EDEFE9">own knowledge.</text>
<text x="560" y="460" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="26" fill="#A3ABA4">RAG Engine and Slack Engine, in development.</text>
</svg>`);
await sharp(og).composite([{ input: logoBig, left: 90, top: 130 }]).png().toFile('public/og.png');
console.log('done');
