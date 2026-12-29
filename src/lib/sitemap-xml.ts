import { formatNewsPublicationDate } from './news-publication-date';

export interface SitemapArticle {
  href: string;
  title: string;
  date: string;
  published?: string;
  updated?: string;
  preparation?: boolean;
}

export const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000;

export function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function sitemapPath(p: string): string {
  const clean = p.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}` : '/';
}

export function sitemapUrl(site: string, p: string): string {
  const origin = site.replace(/\/+$/, '');
  const clean = sitemapPath(p);
  return escapeXml(clean === '/' ? `${origin}/` : `${origin}${clean}/`);
}

/** Heure de Paris pour les dates sans fuseau, comme l’édition française du site. */
export function sitemapTime(raw: string | undefined): number | null {
  if (!raw) return null;
  const value = formatNewsPublicationDate(raw);
  if (!value) return null;
  if (/(?:T.*(?:Z|[+-][0-9]{2}:[0-9]{2}))$/.test(value)) {
    const time = Date.parse(value);
    return Number.isFinite(time) ? time : null;
  }
  const local = Date.parse(value.length === 10 ? value + 'T00:00:00Z' : value + 'Z');
  const part = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Paris',
    timeZoneName: 'longOffset',
  }).formatToParts(new Date(local)).find((p) => p.type === 'timeZoneName')?.value;
  const match = part?.match(/GMT([+-])([0-9]{2}):([0-9]{2})/);
  if (!match) return local;
  const offset = (Number(match[2]) * 60 + Number(match[3])) * 60_000;
  return local - (match[1] === '-' ? -offset : offset);
}

export function latestSitemapDate(values: readonly (string | undefined)[]): string | null {
  let latest: string | null = null;
  let latestTime = -Infinity;
  for (const raw of values) {
    const time = sitemapTime(raw);
    if (time !== null && raw && time > latestTime) {
      latest = raw.trim();
      latestTime = time;
    }
  }
  return latest;
}

export function articleLastmod(article: SitemapArticle): string | null {
  return latestSitemapDate([article.updated]) ??
    latestSitemapDate([article.published]) ??
    latestSitemapDate([article.date]);
}

export function isPrivateSitemapPath(p: string): boolean {
  const clean = sitemapPath(p);
  return ['/404', '/connexion', '/compte', '/redaction', '/assemblee-influenceurs', '/moderation', '/api']
    .some((excluded) => clean === excluded || clean.startsWith(`${excluded}/`));
}

function isFuture(article: SitemapArticle, now: Date): boolean {
  const time = sitemapTime(article.published ?? article.date);
  return time !== null && time > now.getTime();
}

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>';

export function buildNewsSitemapXml(articles: readonly SitemapArticle[], now: Date, site: string): string {
  const seen = new Set<string>();
  const selected: { article: SitemapArticle; published: string; time: number }[] = [];
  for (const article of articles) {
    if (article.preparation || isPrivateSitemapPath(article.href)) continue;
    const raw = article.published ?? article.date;
    const time = sitemapTime(raw);
    if (time === null) continue;
    const age = now.getTime() - time;
    if (age < 0 || age >= NEWS_WINDOW_MS) continue;
    const key = sitemapPath(article.href);
    if (seen.has(key)) continue;
    seen.add(key);
    selected.push({ article, published: raw.trim(), time });
  }
  selected.sort((a, b) => b.time - a.time);
  const body = selected.slice(0, 1000).map(({ article, published }) => `  <url>
    <loc>${sitemapUrl(site, article.href)}</loc>
    <news:news>
      <news:publication>
        <news:name>Le Média du Premier Tour</news:name>
        <news:language>fr</news:language>
      </news:publication>
      <news:publication_date>${escapeXml(published)}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`);
  return `${XML_HEADER}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${body.length ? body.join('\n') + '\n' : ''}</urlset>
`;
}

export function buildUrlSitemapXml(
  routes: readonly { path: string; changefreq: string; priority: string }[],
  articles: readonly SitemapArticle[],
  now: Date,
  site: string,
): string {
  const future = new Set(articles.filter((a) => isFuture(a, now)).map((a) => sitemapPath(a.href)));
  const published = articles.filter((a) => !isFuture(a, now) && !isPrivateSitemapPath(a.href));
  const dates = new Map<string, string | null>();
  const all = new Map<string, { path: string; changefreq: string; priority: string }>();

  for (const route of routes) {
    const key = sitemapPath(route.path);
    if (!all.has(key)) all.set(key, { ...route, path: key });
  }
  for (const article of published) {
    const key = sitemapPath(article.href);
    if (!dates.has(key)) dates.set(key, articleLastmod(article));
    if (!all.has(key)) all.set(key, { path: key, changefreq: 'weekly', priority: '0.85' });
  }

  const latest = latestSitemapDate(published.map((a) => articleLastmod(a) ?? undefined));
  for (const listing of ['/', '/analyses']) {
    if (!dates.has(listing)) dates.set(listing, latest);
  }
  if (!dates.has('/debats')) {
    dates.set('/debats', latestSitemapDate(
      published.filter((a) => sitemapPath(a.href).startsWith('/debats/')).map((a) => articleLastmod(a) ?? undefined),
    ));
  }

  const body = [...all.values()]
    .filter((r) => !future.has(r.path) && !isPrivateSitemapPath(r.path))
    .map((r) => {
      const lastmod = dates.get(r.path);
      return `  <url>
    <loc>${sitemapUrl(site, r.path)}</loc>
${lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` : ''}    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
    });

  return `${XML_HEADER}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body.join('\n')}
</urlset>
`;
}

export function sitemapContentLastmod(xml: string): string | null {
  const values: string[] = [];
  for (const match of xml.matchAll(/<(?:lastmod|news:publication_date)>(.*?)<\/(?:lastmod|news:publication_date)>/g)) {
    if (match[1]) values.push(match[1]);
  }
  return latestSitemapDate(values);
}

export function buildSitemapIndexXml(
  maps: readonly { name: string; lastmod: string | null }[],
  site: string,
): string {
  const origin = site.replace(/\/+$/, '');
  const body = maps.map((m) => `  <sitemap>
    <loc>${escapeXml(`${origin}/${m.name}`)}</loc>
${m.lastmod ? `    <lastmod>${escapeXml(m.lastmod)}</lastmod>\n` : ''}  </sitemap>`);
  return `${XML_HEADER}
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body.join('\n')}
</sitemapindex>
`;
}
