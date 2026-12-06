import type { APIRoute } from 'astro';

const getRobotsTxt = (sitemapIndexUrl: URL, sitemapXmlUrl: URL) =>
  `User-agent: *
Allow: /
Disallow: /404
Disallow: /500
Disallow: /hi/404

Sitemap: ${sitemapIndexUrl.href}
Sitemap: ${sitemapXmlUrl.href}
`;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL('https://kbdclasses.com');
  const sitemapIndexUrl = new URL('sitemap-index.xml', baseUrl);
  const sitemapXmlUrl = new URL('sitemap.xml', baseUrl);

  return new Response(getRobotsTxt(sitemapIndexUrl, sitemapXmlUrl), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
