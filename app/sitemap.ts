import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";
import { courses } from "@/lib/courses";

import { posts } from "@/lib/news";

const pages = ["", "/contact", "/faq", "/news", "/events", ...posts.map((post) => `/news/${post.id}`), ...courses.map((c) => `/courses/${c.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
      },
    }))
  );
}
