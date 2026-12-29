import { describe, expect, it } from 'vitest';
import { listEditorialPosts } from './editorial';
import { listPublicSitemapRoutes } from './seo-sitemaps';
import {
  articleLastmod,
  buildNewsSitemapXml,
  buildSitemapIndexXml,
  buildUrlSitemapXml,
  sitemapContentLastmod,
  sitemapPath,
  sitemapUrl,
  type SitemapArticle,
} from './sitemap-xml';

const site = 'https://lemediadupremiertour.fr';
const now = new Date('2026-12-29T20:00:00Z');

function article(slug: string, published: string, extra: Partial<SitemapArticle> = {}): SitemapArticle {
  return { href: `/analyses/${slug}`, title: `Titre ${slug}`, date: published, published, ...extra };
}

describe('sitemap Google News', () => {
  it('génère news:news avec la publication, la langue, la date et le titre échappé', () => {
    const xml = buildNewsSitemapXml(
      [article('recent', '2026-12-29T10:00:00+01:00', { title: 'Unes & <actualité>' })],
      now,
      site,
    );
    expect(xml).toContain('xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"');
    expect(xml).toContain('<news:news>');
    expect(xml).toContain('<news:name>Le Média du Premier Tour</news:name>');
    expect(xml).toContain('<news:language>fr</news:language>');
    expect(xml).toContain('<news:publication_date>2026-12-29T10:00:00+01:00</news:publication_date>');
    expect(xml).toContain('<news:title>Unes &amp; &lt;actualité&gt;</news:title>');
    expect(xml).toContain('<loc>https://lemediadupremiertour.fr/analyses/recent/</loc>');
  });

  it('ne garde que les articles publiés depuis moins de 48 heures', () => {
    const xml = buildNewsSitemapXml(
      [
        article('limite-avant', '2026-12-27T20:00:01Z'),
        article('limite', '2026-12-27T20:00:00Z'),
        article('ancien', '2026-10-04', { updated: '2026-12-29' }),
        article('futur', '2026-12-29T20:00:01Z'),
        article('invalide', '2026-02-30'),
        article('jour', '2026-12-28'),
      ],
      now,
      site,
    );
    expect(xml).toContain('/analyses/limite-avant/');
    expect(xml).toContain('/analyses/jour/');
    for (const slug of ['limite', 'ancien', 'futur', 'invalide']) {
      expect(xml).not.toContain(`/analyses/${slug}/`);
    }
  });

  it('dédoublonne, exclut les routes privées et les dossiers en préparation', () => {
    const xml = buildNewsSitemapXml(
      [
        article('un', '2026-12-29'),
        article('un', '2026-12-29', { href: '/analyses/un/' }),
        article('prive', '2026-12-29', { href: '/redaction/privé' }),
        article('prep', '2026-12-29', { preparation: true }),
      ],
      now,
      site,
    );
    expect(xml.match(/<news:news>/g)).toHaveLength(1);
  });

  it('produit un sitemap vide valide sans article récent', () => {
    const xml = buildNewsSitemapXml([article('ancien', '2026-10-04')], now, site);
    expect(xml).toContain('<urlset');
    expect(xml).toContain('</urlset>');
    expect(xml).not.toContain('<url>');
    expect(sitemapContentLastmod(xml)).toBeNull();
  });
});

describe('sitemap normal et lastmod', () => {
  it('utilise la mise à jour réelle, sinon la publication', () => {
    expect(articleLastmod(article('a', '2026-11-22', { updated: '2026-11-23' }))).toBe('2026-11-23');
    expect(articleLastmod(article('b', '2026-11-22'))).toBe('2026-11-22');
    expect(articleLastmod({ href: '/analyses/c', title: 'C', date: '2026-11-20' })).toBe('2026-11-20');
    expect(articleLastmod({ href: '/analyses/d', title: 'D', date: 'invalide' })).toBeNull();
  });

  it('liste tous les articles publiés, anciens compris, sans inventer de date', () => {
    const xml = buildUrlSitemapXml(
      [
        { path: '/', changefreq: 'daily', priority: '1.0' },
        { path: '/a-propos', changefreq: 'monthly', priority: '0.8' },
        { path: '/compte', changefreq: 'monthly', priority: '0.1' },
      ],
      [
        article('ancien', '2026-10-04', { updated: '2026-10-05' }),
        article('recent', '2026-12-28'),
        article('futur', '2027-01-01'),
      ],
      now,
      site,
    );
    expect(xml).toContain(`<loc>https://lemediadupremiertour.fr/analyses/ancien/</loc>
    <lastmod>2026-10-05</lastmod>`);
    expect(xml).toContain(`<loc>https://lemediadupremiertour.fr/analyses/recent/</loc>
    <lastmod>2026-12-28</lastmod>`);
    expect(xml).toContain(`<loc>https://lemediadupremiertour.fr/</loc>
    <lastmod>2026-12-28</lastmod>`);
    expect(xml).toContain(`<loc>https://lemediadupremiertour.fr/a-propos/</loc>
    <changefreq>`);
    expect(xml).not.toContain('/analyses/futur/');
    expect(xml).not.toContain('/compte/');
    expect(xml).not.toContain('2026-12-29');
  });

  it('inclut tous les articles et toutes les Unes du catalogue avec leur date', () => {
    const posts = listEditorialPosts();
    const xml = buildUrlSitemapXml(listPublicSitemapRoutes(), posts, new Date(), site);
    const entries = xml.match(/<url>[\s\S]*?<\/url>/g) ?? [];
    for (const post of posts) {
      const loc = `<loc>${sitemapUrl(site, sitemapPath(post.href))}</loc>`;
      const found = entries.filter((entry) => entry.includes(loc));
      expect(found, post.href).toHaveLength(1);
      expect(found[0], post.href).toContain(`<lastmod>${post.updated}</lastmod>`);
    }
  });

  it('référence les sitemaps dans l’index avec leurs dates', () => {
    const news = buildNewsSitemapXml([article('a', '2026-12-29')], now, site);
    const index = buildSitemapIndexXml(
      [
        { name: 'sitemap.xml', lastmod: '2026-12-28' },
        { name: 'sitemap-news.xml', lastmod: sitemapContentLastmod(news) },
      ],
      site,
    );
    expect(index).toContain('<sitemapindex');
    expect(index).toContain('<loc>https://lemediadupremiertour.fr/sitemap.xml</loc>');
    expect(index).toContain(`<loc>https://lemediadupremiertour.fr/sitemap-news.xml</loc>
    <lastmod>2026-12-29</lastmod>`);
  });
});
