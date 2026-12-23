// Builds public/images/share.jpg, the picture shown when a page is shared on WhatsApp, Facebook etc.
// Run after prepare-images.mjs: node scripts/prepare-share-image.mjs
import sharp from "sharp";

const dir = "public/images";
const photo = (side) =>
  sharp(`${dir}/hero-${side}.webp`).resize(300, 456, { fit: "cover", position: "top" }).toBuffer();

const text = Buffer.from(`<svg width="1200" height="630" font-family="Poppins, Segoe UI, Arial, sans-serif">
  <rect x="0" y="0" width="12" height="630" fill="#0d8a70"/>
  <g fill="#0c111b" font-weight="700" font-size="50">
    <text x="60" y="318">Non-Surgical</text>
    <text x="60" y="380">Hair Replacement</text>
  </g>
  <text x="60" y="440" fill="#0d8a70" font-weight="600" font-size="30">Dahisar West, Mumbai</text>
  <text x="60" y="488" fill="#0c111b" font-size="25">Free consultation on WhatsApp</text>
  <g fill="#05624f" font-weight="600" font-size="25" text-anchor="middle">
    <text x="690" y="572">Before</text>
    <text x="1010" y="572">After</text>
  </g>
</svg>`);

await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f1f8f6" } })
  .composite([
    { input: await sharp(`${dir}/logo.png`).resize({ width: 330 }).toBuffer(), left: 56, top: 96 },
    { input: await photo("before"), left: 540, top: 74 },
    { input: await photo("after"), left: 860, top: 74 },
    { input: text, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${dir}/share.jpg`);

console.log("Share image written to", `${dir}/share.jpg`);
