import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://b-x-y.com/",
    title: "B-X-Y",
    description:
      "I write about building Unlost in Rust, turning braille into 3D prints with Python, and studying algorithms in C++.",
    author: "David",
    profile: "https://github.com/B-X-Y",
    ogImage: "og.png",
    lang: "en",
    timezone: "America/New_York",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/B-X-Y",
      linkTitle: "David on GitHub",
    },
  ],
});
