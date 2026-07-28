import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = '/b-laban-jordan-site/';
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://Free-Palestine-4EVER.github.io';
  const urls = [`${origin}${base}`, `${origin}${base}en/`, `${origin}${base}ar/`];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
