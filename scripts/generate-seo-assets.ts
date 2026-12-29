/**
 * Génère sitemap.xml (+ images) pour SEO moteurs + IA.
 * Usage: npx tsx scripts/generate-seo-assets.ts
 * Branché sur `npm run build` via package.json.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ANALYSIS_CATALOG } from '../src/lib/analyses';
import { listEditorialPosts } from '../src/lib/editorial';
import {
  buildNewsSitemapXml,
  buildSitemapIndexXml,
  buildUrlSitemapXml,
  escapeXml,
  sitemapContentLastmod,
  sitemapPath,
  type SitemapArticle,
} from '../src/lib/sitemap-xml';
import {
  listPublicSitemapRoutes,
  listUneImageSitemapEntries,
} from '../src/lib/seo-sitemaps';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public');
const SITE = process.env.ASTRO_SITE?.replace(/\/$/, '') || 'https://lemediadupremiertour.fr';
const now = new Date();

const preparation = new Set(
  ANALYSIS_CATALOG.filter((a) => a.preparation).map((a) => sitemapPath(a.href)),
);
const articles: SitemapArticle[] = listEditorialPosts().map((post) => ({
  href: post.href,
  title: post.title,
  date: post.date,
  published: post.published,
  updated: post.updated,
  preparation: preparation.has(sitemapPath(post.href)),
}));

function buildImageSitemap(): string {
  const images = listUneImageSitemapEntries();

  const body = images
    .map((i) => {
      const page = i.page === '/' ? `${SITE}/` : `${SITE}${i.page.replace(/\/$/, '')}/`;
      const img = `${SITE}${i.img}`;
      return `  <url>
    <loc>${page}</loc>
    <image:image>
      <image:loc>${img}</image:loc>
      <image:title>${escapeXml(i.title)}</image:title>
    </image:image>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>
`;
}

/** robots.txt — sitemaps + crawlers Google gratuits explicites. */
function buildRobotsTxt(): string {
  const googleBots = [
    'Googlebot',
    'Googlebot-Image',
    'Googlebot-News',
    'Googlebot-Video',
    'Storebot-Google',
    'Google-InspectionTool',
    'GoogleOther',
    'Google-Extended',
    'AdsBot-Google',
    'AdsBot-Google-Mobile',
    'Mediapartners-Google',
  ];
  // Disallow: /redaction est un préfixe (RFC 9309) : /redaction/god/ est couvert.
  // Pas de ligne dédiée dans robots.txt : le sous-chemin n’y est pas nommé.
  const privateDisallows = `Disallow: /moderation
Disallow: /redaction
Disallow: /connexion
Disallow: /compte
Disallow: /assemblee-influenceurs/`;
  const aiBots = [
    'GPTBot',
    'ChatGPT-User',
    'anthropic-ai',
    'ClaudeBot',
    'Claude-Web',
    'PerplexityBot',
    'Bytespider',
    'cohere-ai',
    'meta-externalagent',
    'Applebot-Extended',
  ];
  const botBlock = (bot: string) => `User-agent: ${bot}
Allow: /
${privateDisallows}
`;
  const googleBlock = googleBots.map(botBlock).join('\n');
  const aiBlock = aiBots.map(botBlock).join('\n');

  return `# Le Média du Premier Tour — ${SITE}
# Crawlers moteurs + Google (Search / News / Discover / Inspection) bienvenus.
# Généré par npm run seo:assets — ne pas éditer à la main (sauf besoin urgent).

User-agent: *
Allow: /
Disallow: /api/
${privateDisallows}

# Sitemaps (Search Console — soumettre l’index en priorité)
Sitemap: ${SITE}/sitemap-index.xml

# --- Google (outils gratuits de référencement) ---
${googleBlock}
# AI / LLM crawlers
${aiBlock}

# Aide IA
# ${SITE}/llms.txt
# ${SITE}/ai.txt
# Doc Google SEO : docs/GOOGLE-SEO.md
`;
}

/**
 * Fichier HTML de vérification Search Console (optionnel).
 * Si PUBLIC_GOOGLE_SITE_VERIFICATION_FILE=googleXXXXXXXX.html et
 * PUBLIC_GOOGLE_SITE_VERIFICATION=token → écrit public/google….html
 */
function writeSearchConsoleVerificationFile(): void {
  const fileName = process.env.PUBLIC_GOOGLE_SITE_VERIFICATION_FILE?.trim();
  const token = process.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  if (!fileName || !token) return;
  if (!/^google[a-z0-9]+\.html$/i.test(fileName)) {
    console.warn('seo:assets: PUBLIC_GOOGLE_SITE_VERIFICATION_FILE ignoré (format googleXXXX.html attendu)');
    return;
  }
  const html = `google-site-verification: ${token}\n`;
  writeFileSync(path.join(publicDir, fileName), html, 'utf8');
  console.log(`  Search Console file: public/${fileName}`);
}

mkdirSync(publicDir, { recursive: true });
const sitemap = buildUrlSitemapXml(listPublicSitemapRoutes(), articles, now, SITE);
const imageSitemap = buildImageSitemap();
const newsSitemap = buildNewsSitemapXml(articles, now, SITE);
const sitemapIndex = buildSitemapIndexXml(
  [
    { name: 'sitemap.xml', lastmod: sitemapContentLastmod(sitemap) },
    { name: 'sitemap-images.xml', lastmod: sitemapContentLastmod(sitemap) },
    { name: 'sitemap-news.xml', lastmod: sitemapContentLastmod(newsSitemap) },
  ],
  SITE,
);
const robots = buildRobotsTxt();
writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(path.join(publicDir, 'sitemap-images.xml'), imageSitemap, 'utf8');
writeFileSync(path.join(publicDir, 'sitemap-news.xml'), newsSitemap, 'utf8');
writeFileSync(path.join(publicDir, 'sitemap-index.xml'), sitemapIndex, 'utf8');
writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf8');
writeSearchConsoleVerificationFile();

const urlCount = (sitemap.match(/<url>/g) || []).length;
const newsCount = (newsSitemap.match(/<url>/g) || []).length;
console.log(`generate-seo-assets: ${urlCount} URLs → public/sitemap.xml (+ images + news ${newsCount} + index)`);
console.log(`  site=${SITE}`);
console.log('  robots.txt + sitemaps Google (Search Console ready)');
