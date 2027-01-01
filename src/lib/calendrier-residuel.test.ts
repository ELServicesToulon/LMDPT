import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import preparation from '../data/analyses/presidentielle-2027-preparation.json';
import chain from '../data/analyses/presidentielle-legislatives-chain.json';
import { CALENDRIER_SOURCE_URL } from './calendrier-modifie';

const lire = (file: string) => readFileSync(path.join(process.cwd(), file), 'utf8');

describe('calendrier actuel des pages de référence', () => {
  it('fixe les deux tours de 2027 aux 11 et 25 avril', () => {
    expect(preparation.calendar.premier_tour_indicatif).toBe('2027-04-11');
    expect(preparation.calendar.second_tour_indicatif).toBe('2027-04-25');
    expect(preparation.calendar.officialized).toBe('2026-12-23');
    expect(chain.chains['2027-presidentielle'].presidentielle_t1).toBe('2027-04-11');
    expect(chain.chains['2027-presidentielle'].presidentielle_t2).toBe('2027-04-25');
    expect(lire('src/pages/analyses/presidentielle-2027-preparation.astro')).toContain(CALENDRIER_SOURCE_URL);
  });

  it('affiche les nouvelles dates sur l’accueil, le dossier vivant et le simulateur', () => {
    const accueil = lire('src/pages/index.astro').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
    expect(accueil).toContain('1er tour 2027 : 11 avril · 2e tour : 25 avril');
    for (const file of [
      'src/pages/analyses/presidentielle-2027-preparation.astro',
      'src/pages/analyses/assemblee-premier-tour.astro',
      'public/illustrations/2027/visual-daily-pool.json',
    ]) {
      const contenu = lire(file);
      expect(contenu, file).toContain('11 avril 2027');
      expect(contenu, file).not.toMatch(/18 avril|2027-04-18|2027-05-02/);
    }
  });
});
