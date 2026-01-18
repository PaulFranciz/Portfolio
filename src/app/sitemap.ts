import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getBlogPosts();

    const routes = [
        {
            url: `${DATA.url}`,
            lastModified: new Date().toISOString(),
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${DATA.url}/blog`,
            lastModified: new Date().toISOString(),
            changeFrequency: "weekly",
            priority: 0.8,
        },
    ];

    const blogs = posts.map((post) => ({
        url: `${DATA.url}/blog/${post.slug}`,
        lastModified: new Date(post.metadata.publishedAt).toISOString(),
        changeFrequency: "monthly",
        priority: 0.5,
    }));

    return [...routes, ...blogs] as MetadataRoute.Sitemap;
}
