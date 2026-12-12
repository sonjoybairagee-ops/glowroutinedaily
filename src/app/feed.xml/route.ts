import { chartPngPath } from "@/lib/format";
import { getAllPosts } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, pillarBySlug } from "@/lib/site";

export const dynamic = "force-static";

function escXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const posts = getAllPosts();
  const lastBuildDate = posts[0]?.date
    ? new Date(`${posts[0].date}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/blog/${post.slug}`;
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
      const categoryName = pillarBySlug(post.category)?.name ?? post.category;
      const chartPng = chartPngPath(post.chartImage);
      const imageUrl = chartPng ? `${SITE_URL}${chartPng}` : undefined;
      const desc = post.pinterestDescription ?? post.description;

      return `    <item>
      <title>${escXml(post.title)}</title>
      <link>${escXml(url)}</link>
      <guid isPermaLink="true">${escXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escXml(categoryName)}</category>
      <description>${escXml(desc)}</description>${
        imageUrl
          ? `\n      <enclosure url="${escXml(imageUrl)}" type="image/png" length="0" />\n      <media:content url="${escXml(imageUrl)}" medium="image" width="1000" height="1500" />`
          : ""
      }
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escXml(SITE_NAME)}</title>
    <link>${escXml(SITE_URL)}</link>
    <description>${escXml(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
