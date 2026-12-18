import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { buildClient } from "@hatch/space-sdk/build";

await buildClient();

const rootDir = path.resolve(import.meta.dir, "..");
const distDir = path.resolve(import.meta.dir, "dist");

const manifest = {
  name: "MCU Timeline 3D · Menuju Doomsday",
  short_name: "MCU 3D",
  description: "Peta timeline 3D interaktif fanmade untuk melacak tontonan MCU menuju Avengers: Doomsday.",
  start_url: "/",
  display: "standalone",
  background_color: "#020308",
  theme_color: "#020308",
  icons: [
    {
      src: "/icon-512.webp",
      sizes: "512x512",
      type: "image/webp",
      purpose: "any maskable",
    },
  ],
};

await writeFile(path.join(distDir, "manifest.webmanifest"), JSON.stringify(manifest, null, 2));
await copyFile(path.join(rootDir, "icon.webp"), path.join(distDir, "og-image.webp"));
await copyFile(path.join(rootDir, "icon.webp"), path.join(distDir, "icon-512.webp"));

const distHtmlPath = path.join(distDir, "index.html");
const distHtml = await readFile(distHtmlPath, "utf8");
const pwaTags = `<link rel="manifest" href="/manifest.webmanifest" /><link rel="apple-touch-icon" href="/icon-512.webp" />`;
await writeFile(distHtmlPath, distHtml.replace("</head>", `${pwaTags}</head>`));
