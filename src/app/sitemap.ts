import { MetadataRoute } from "next";
import { getAllBlogPosts, getAllCaseStudies } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/constants";

/** Generate XML sitemap from all published content */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const [blogs, caseStudies] = await Promise.all([
    getAllBlogPosts(),
    getAllCaseStudies(),
  ]);

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    { url: `${baseUrl}/case-studies`, lastModified: new Date() },
    ...blogs.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated || post.date),
    })),
    ...caseStudies.map((cs) => ({
      url: `${baseUrl}/case-studies/${cs.slug}`,
      lastModified: new Date(cs.date),
    })),
  ];
}
