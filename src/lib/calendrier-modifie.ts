import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export const CALENDRIER_MODIFIE_LE = '2026-12-23';
export const CALENDRIER_SOURCE_URL =
  'https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles';
export const CALENDRIER_BANDEAU =
  "Dates annoncées par l'Élysée le 23/12/2026 : 1er tour le 11 avril, 2nd tour le 25 avril";

/**
 * Ancien calendrier : 1er tour le 18 avril 2027, 2nd tour le 2 mai 2027,
 * clôture des parrainages le 12 mars 2027. Une autre année explicite est ignorée.
 */
const ANCIEN_CALENDRIER =
  /(?:^|[^\d])(?:(?:18[\s\u00a0\u202f]+avril|2[\s\u00a0\u202f]+mai|12[\s\u00a0\u202f]+mars)(?![\p{L}])(?:[\s\u00a0\u202f]+(\d{4}))?|2027-04-18|2027-05-02|2027-03-12|(?:18\/04|0?2\/05|12\/03)\/2027)/giu;

export function analyseAncienne(pathname: string, published: string | undefined): boolean {
  const path = pathname.replace(/\/+$/, '');
  if (!path.startsWith('/analyses/') || !published) return false;
  const day = published.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(day) && day < CALENDRIER_MODIFIE_LE;
}

export function mentionneAncienCalendrier(html: string): boolean {
  const text = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;|&#xa0;/gi, ' ')
    .replace(/&#8239;|&#x202f;/gi, ' ');
  for (const m of text.matchAll(ANCIEN_CALENDRIER)) {
    if (!m[1] || m[1] === '2027') return true;
  }
  // Les dates peuvent aussi figurer dans un attribut datetime.
  return /datetime=["']2027-(?:04-18|05-02|03-12)/i.test(html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' '));
}

function cheminExclu(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '');
  return [...SLUGS_EXCLUS].some((slug) => path === '/analyses/' + slug);
}

export function afficherBandeauCalendrier(opts: {
  pathname: string;
  published: string | undefined;
  html: string;
}): boolean {
  return (
    !cheminExclu(opts.pathname) &&
    analyseAncienne(opts.pathname, opts.published) &&
    mentionneAncienCalendrier(opts.html)
  );
}

/** Une du 10/12/2026 corrigée : elle donne déjà les nouvelles dates. */
const SLUGS_EXCLUS = new Set(['dates-presidentielle-macron-rouvre-les-consultations']);

/** Analyses dont l'ancien calendrier vient de données partagées (programmes). */
const SLUGS_COMPLEMENTAIRES = new Set(['programmes-comparateur']);

/** Lit la page de l'analyse et ses données propres, sans rerendre les slots du layout. */
export function contenuSourceAnalyse(slug: string, root = process.cwd()): string {
  const parts: string[] = [];
  const page = path.join(root, 'src/pages/analyses', slug + '.astro');
  const files = new Set<string>([
    page,
    path.join(root, 'src/data/analyses', slug + '.json'),
  ]);
  for (const file of files) {
    if (existsSync(file)) parts.push(readFileSync(file, 'utf8'));
  }
  return parts.join('\n');
}

export function bandeauPourAnalyse(
  opts: { pathname: string; slug: string | undefined; published: string | undefined },
  root = process.cwd(),
): boolean {
  const { pathname, slug, published } = opts;
  if (!slug || SLUGS_EXCLUS.has(slug) || cheminExclu(pathname)) return false;
  if (!analyseAncienne(pathname, published)) return false;
  return (
    SLUGS_COMPLEMENTAIRES.has(slug) ||
    mentionneAncienCalendrier(contenuSourceAnalyse(slug, root))
  );
}
