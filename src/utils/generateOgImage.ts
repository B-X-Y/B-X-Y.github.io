import { readFile } from "node:fs/promises";
import { experimental_getFontFileURL, fontData } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import config from "@/config";
import { getFontPathByWeight } from "./getFontPathByWeight";

async function loadFont(weight: 400 | 700, url: URL) {
  const path = getFontPathByWeight(fontData["--font-google-sans-code"], weight);
  if (!path) throw new Error(`Missing Google Sans Code ${weight}`);
  const response = await fetch(experimental_getFontFileURL(path, url));
  return {
    name: "Google Sans Code",
    weight,
    data: await response.arrayBuffer(),
  };
}

export async function generateOgImage(
  url: URL,
  title: string,
  subtitle: string
) {
  const [regular, bold, skyline] = await Promise.all([
    loadFont(400, url),
    loadFont(700, url),
    readFile("public/skyline.svg", "base64"),
  ]);

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#101639",
          color: "white",
          textAlign: "center",
          alignItems: "center",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: 1050,
                height: 390,
                gap: 24,
              },
              children: [
                {
                  type: "span",
                  props: {
                    style: { fontSize: 30, color: "#85edff" },
                    children: new URL(config.site.url).hostname,
                  },
                },
                {
                  type: "span",
                  props: {
                    style: {
                      fontSize: title.length > 50 ? 52 : 70,
                      fontWeight: 700,
                      lineHeight: 1.15,
                      lineClamp: 3,
                    },
                    children: title,
                  },
                },
                {
                  type: "span",
                  props: {
                    style: { fontSize: 28, color: "#e2e4fc" },
                    children: subtitle,
                  },
                },
              ],
            },
          },
          {
            type: "img",
            props: {
              src: `data:image/svg+xml;base64,${skyline}`,
              width: 1200,
              height: 240,
            },
          },
        ],
      },
    },
    { width: 1200, height: 630, fonts: [regular, bold] }
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
