import type { APIRoute } from "astro";
import { generateOgImage } from "@/utils/generateOgImage";
import config from "@/config";

export const GET: APIRoute = ({ url }) =>
  generateOgImage(
    url,
    `Hi, I’m ${config.site.author}.`,
    config.site.description
  );
