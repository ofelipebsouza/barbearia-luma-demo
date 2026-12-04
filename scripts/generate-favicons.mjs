// Gera os favicons PNG a partir dos SVGs da logo.
// Roda automaticamente antes do build (script "prebuild") — os PNGs são
// artefatos de build e não vão para o repositório.
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const DARK = "#0c0a09";

async function main() {
  // Chapéu da logo (favicon.svg) em 32 e 16 px
  await sharp(path.join(pub, "favicon.svg")).resize(32, 32).png().toFile(path.join(pub, "favicon-32x32.png"));
  await sharp(path.join(pub, "favicon.svg")).resize(16, 16).png().toFile(path.join(pub, "favicon-16x16.png"));

  // Logo completa branca sobre transparente
  await sharp(path.join(pub, "logo.svg")).resize(1200, 1200).png().toFile(path.join(pub, "logo.png"));

  // Apple touch icon: logo 150 px centralizada num quadrado escuro de 180 px
  const logo = await sharp(path.join(pub, "logo.svg"))
    .resize(150, 150)
    .png()
    .toBuffer();
  await sharp({
    create: { width: 180, height: 180, channels: 4, background: DARK },
  })
    .composite([{ input: logo, left: 15, top: 15 }])
    .png()
    .toFile(path.join(pub, "apple-touch-icon.png"));

  console.log("favicons gerados em public/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
