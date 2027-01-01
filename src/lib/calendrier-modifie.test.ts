import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  afficherBandeauCalendrier,
  bandeauPourAnalyse,
  CALENDRIER_BANDEAU,
  CALENDRIER_SOURCE_URL,
  mentionneAncienCalendrier,
} from './calendrier-modifie';
import { findEditorialByPath } from './editorial';
import { getAnalysis } from './analyses';
import { getSortedJournal } from './data-journal';

function pourPage(slug: string, publishedOverride?: string): boolean {
  const pathname = '/analyses/' + slug + '/';
  const post = findEditorialByPath(pathname);
  expect(post, slug).toBeDefined();
  return bandeauPourAnalyse({
    pathname,
    slug: post?.slug,
    published: publishedOverride ?? post?.published,
  });
}

describe('bandeau du calendrier modifié', () => {
  it('affiche le bandeau sur une analyse publiée avant le 23/12/2026 citant l’ancien calendrier', () => {
    expect(pourPage('bataille-du-2-mai')).toBe(true);
    expect(pourPage('primaire-sans-la-gauche')).toBe(true);
    expect(pourPage('presidentielle-2027-preparation')).toBe(true);
    expect(pourPage('programmes-comparateur')).toBe(true);
  });

  it('n’affiche pas le bandeau sur une analyse récente, même si elle cite l’ancien calendrier', () => {
    expect(pourPage('bataille-du-2-mai', '2026-12-22')).toBe(true);
    expect(pourPage('bataille-du-2-mai', '2026-12-23')).toBe(false);
    expect(pourPage('bataille-du-2-mai', '2026-12-29')).toBe(false);
    expect(
      afficherBandeauCalendrier({
        pathname: '/analyses/recente/',
        published: '2027-01-05',
        html: '<p>Le premier tour était prévu le 18 avril 2027.</p>',
      }),
    ).toBe(false);
  });

  it('exclut la Une du 10/12/2026 corrigée, même si elle rappelle l’ancien calendrier', () => {
    const slug = 'dates-presidentielle-macron-rouvre-les-consultations';
    const contenu = 'Anciennes dates : 18 avril et 2 mai 2027. Nouvelles dates : 11 avril et 25 avril 2027.';
    const root = mkdtempSync(path.join(tmpdir(), 'lmdpt-bandeau-'));
    try {
      mkdirSync(path.join(root, 'src/data/analyses'), { recursive: true });
      for (const name of [slug, 'autre-analyse']) {
        writeFileSync(
          path.join(root, 'src/data/analyses', name + '.json'),
          JSON.stringify({ text: contenu }),
        );
      }
      for (const pathname of ['/analyses/' + slug + '/', '/analyses/' + slug]) {
        expect(
          bandeauPourAnalyse({ pathname, slug, published: '2026-12-10' }, root),
        ).toBe(false);
        expect(
          afficherBandeauCalendrier({ pathname, published: '2026-12-10', html: contenu }),
        ).toBe(false);
      }
      expect(
        bandeauPourAnalyse(
          {
            pathname: '/analyses/autre-analyse/',
            slug: 'autre-analyse',
            published: '2026-12-10',
          },
          root,
        ),
      ).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('n’affiche pas le bandeau sans mention de l’ancien calendrier, ni hors des analyses', () => {
    expect(pourPage('logement-roussel-philippe-pas-les-memes-chemins')).toBe(false);
    expect(
      afficherBandeauCalendrier({
        pathname: '/analyses/',
        published: '2026-07-01',
        html: '<p>18 avril 2027</p>',
      }),
    ).toBe(false);
    expect(
      afficherBandeauCalendrier({
        pathname: '/',
        published: '2026-07-01',
        html: '<p>18 avril 2027</p>',
      }),
    ).toBe(false);
    expect(
      afficherBandeauCalendrier({
        pathname: '/analyses/sans-date/',
        published: undefined,
        html: '<p>18 avril 2027</p>',
      }),
    ).toBe(false);
  });

  it('reconnaît les anciennes dates sans confondre avec d’autres années ou le nouveau calendrier', () => {
    expect(mentionneAncienCalendrier('Premier tour le 18&nbsp;avril 2027')).toBe(true);
    expect(mentionneAncienCalendrier('Second tour le <strong>2</strong> mai')).toBe(true);
    expect(mentionneAncienCalendrier('<time datetime="2027-04-18">ce jour</time>')).toBe(true);
    expect(mentionneAncienCalendrier('Parrainages jusqu’au 12 mars 2027')).toBe(true);
    expect(mentionneAncienCalendrier('2 mai 2024, 22 mai 2026, 12 mai 2026')).toBe(false);
    expect(mentionneAncienCalendrier('11 avril 2027 et 25 avril 2027')).toBe(false);
    expect(mentionneAncienCalendrier('<script>const d = "18 avril 2027";<\/script>')).toBe(false);
  });

  it('intègre un seul bandeau dans le layout commun, avec le lien info.gouv.fr', () => {
    const layout = readFileSync(path.join(process.cwd(), 'src/layouts/BaseLayout.astro'), 'utf8');
    expect(layout.match(/data-calendrier-modifie/g)).toHaveLength(1);
    expect(layout).toContain('bandeauPourAnalyse');
    expect(CALENDRIER_BANDEAU).toBe(
      "Dates annoncées par l'Élysée le 23/12/2026 : 1er tour le 11 avril, 2nd tour le 25 avril",
    );
    expect(layout).toContain('href={CALENDRIER_SOURCE_URL}');
    expect(CALENDRIER_SOURCE_URL).toBe(
      'https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles',
    );
  });

  it('présente les nouvelles dates sur les pages de référence', () => {
    const description = getAnalysis('presidentielle-2027-preparation')?.description ?? '';
    const entry = getSortedJournal().find(
      (e) => e.label === 'Présidentielle 2027 — calendrier et veille candidatures',
    );
    for (const text of [description, entry?.licenseNote ?? '']) {
      expect(text).toContain('11 avril 2027');
      expect(text).toContain('25 avril 2027');
      expect(text).toMatch(/dates annoncées par l['’]Élysée le 23\/12\/2026/);
      expect(text).not.toMatch(/18 avril|2 mai 2027/);
    }
    expect(entry?.datasetUrl).toBe(CALENDRIER_SOURCE_URL);
    const index = readFileSync(path.join(process.cwd(), 'src/pages/analyses/index.astro'), 'utf8');
    expect(index).toContain('href={CALENDRIER_SOURCE_URL}');
  });
});
