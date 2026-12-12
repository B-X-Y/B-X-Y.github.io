import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { generateOgImage } from "@/utils/generateOgImage";
import { getPostSlug } from "@/utils/getPostPaths";
import { postFilter } from "@/utils/postFilter";
import config from "@/config";

export async function getStaticPaths() {
  if (!config.features.dynamicOgImage) return [];
  const posts = await getCollection(
    "posts",
    post => postFilter(post) && !post.data.ogImage
  );
  return posts.map(post => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: post,
  }));
}

export const GET: APIRoute = ({ props, url }) =>
  generateOgImage(url, props.data.title, `By ${props.data.author}`);
