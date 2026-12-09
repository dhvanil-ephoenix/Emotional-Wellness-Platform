const sharp = require("sharp");
const path = require("path");

const WIDTH = 1200;
const HEIGHT = 630;
const LOGO_PATH = path.join(__dirname, "..", "surveyor.png");
const OUTPUT_PATH = path.join(__dirname, "..", "public", "og-image.png");

async function generateOG() {
  const logo = await sharp(LOGO_PATH).resize(140, 140).toBuffer();

  const svg = `
    <svg width="${WIDTH}" height="${HEIGHT}">
      <rect width="100%" height="100%" fill="#f5f5f5"/>

      <!-- Border frame -->
      <rect x="20" y="20" width="${WIDTH - 40}" height="${HEIGHT - 40}"
            fill="none" stroke="#000" stroke-width="2"/>

      <!-- Inner border -->
      <rect x="28" y="28" width="${WIDTH - 56}" height="${HEIGHT - 56}"
            fill="none" stroke="#000" stroke-opacity="0.15" stroke-width="1"/>

      <!-- Bottom accent bar -->
      <rect x="460" y="480" width="280" height="3" fill="#000"/>

      <!-- Title -->
      <g transform="translate(600, 270)" text-anchor="middle">
        <text x="0" y="0" font-family="system-ui, sans-serif" font-size="52"
              font-weight="700" fill="#000" letter-spacing="1">
          Spell Platform
        </text>
        <text x="0" y="68" font-family="system-ui, sans-serif" font-size="52"
              font-weight="700" fill="#000" letter-spacing="1">
          Emotional Wellness &amp; Companionship
        </text>
      </g>

      <!-- Subtitle -->
      <g transform="translate(600, 440)" text-anchor="middle">
        <text x="0" y="0" font-family="system-ui, sans-serif" font-size="18"
              fill="#666" letter-spacing="4" font-weight="600">
          COMMUNITY FEEDBACK SURVEY
        </text>
      </g>

      <!-- Bottom text -->
      <g transform="translate(600, 560)" text-anchor="middle">
        <text x="0" y="0" font-family="system-ui, sans-serif" font-size="13"
              fill="#999" letter-spacing="2">
          share your voice · shape the platform
        </text>
      </g>
    </svg>
  `;

  await sharp({
    create: { width: WIDTH, height: HEIGHT, channels: 4, background: { r: 245, g: 245, b: 245, alpha: 1 } },
  })
    .composite([
      { input: Buffer.from(svg), top: 0, left: 0 },
      { input: logo, top: 55, left: 530 },
    ])
    .png()
    .toFile(OUTPUT_PATH);

  console.log("OG image generated:", OUTPUT_PATH);
}

generateOG().catch(console.error);
