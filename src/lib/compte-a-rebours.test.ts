import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  compteARebours,
  jourParis,
  joursCalendaires,
  libelleDate,
  SOURCE_DATES_URL,
} from './compte-a-rebours';

describe('compte à rebours présidentielle 2027', () => {
  it('le 29/12/2026 affiche J-103 avant le premier tour', () => {
    const e = compteARebours(new Date('2026-12-29T12:00:00+01:00'));
    expect(e.visible).toBe(true);
    expect(e.principal).toBe('J-103 avant le premier tour (dimanche 11 avril 2027)');
    expect(e.details[0].texte).toBe('Second tour : dimanche 25 avril 2027');
    expect(e.details[1].texte).toContain('samedis 10 et 24 avril 2027');
    expect(e.echeances.map((x) => x.date)).toEqual(['2027-01-31', '2027-03-05']);
  });

  it('minuit à Paris vu depuis un autre fuseau : 23 h 30 UTC le 29/12 = 00 h 30 le 30/12 à Paris', () => {
    const instant = new Date('2026-12-29T23:30:00Z');
    expect(jourParis(instant)).toBe('2026-12-30');
    expect(compteARebours(instant).principal).toBe(
      'J-102 avant le premier tour (dimanche 11 avril 2027)',
    );
    // 22 h 30 UTC = 23 h 30 à Paris, encore le 29
    expect(jourParis(new Date('2026-12-29T22:30:00Z'))).toBe('2026-12-29');
    // Vu depuis New York ou Tokyo, même instant, même jour de Paris
    expect(compteARebours(new Date('2026-12-30T08:30:00+09:00')).principal).toMatch(/^J-102 /);
    expect(compteARebours(new Date('2026-12-29T18:30:00-05:00')).principal).toMatch(/^J-102 /);
  });

  it("changement d'heure du 28 mars 2027 : jours calendaires exacts", () => {
    expect(joursCalendaires('2027-03-27', '2027-03-29')).toBe(2);
    expect(compteARebours(new Date('2027-03-27T12:00:00+01:00')).principal).toMatch(/^J-15 /);
    // 28/03 00 h 30 heure de Paris (encore UTC+1)
    expect(jourParis(new Date('2027-03-27T23:30:00Z'))).toBe('2027-03-28');
    expect(compteARebours(new Date('2027-03-27T23:30:00Z')).principal).toMatch(/^J-14 /);
    expect(compteARebours(new Date('2027-03-29T00:30:00+02:00')).principal).toMatch(/^J-13 /);
    // 10/04 23 h 30 UTC = 11/04 01 h 30 à Paris (UTC+2)
    expect(jourParis(new Date('2027-04-10T23:30:00Z'))).toBe('2027-04-11');
  });

  it('jour du premier tour : texte du jour, sans nombre négatif', () => {
    const e = compteARebours(new Date('2027-04-11T10:00:00+02:00'));
    expect(e.phase).toBe('premier-tour');
    expect(e.principal).toBe('Jour du premier tour (dimanche 11 avril 2027)');
    expect(e.principal).not.toMatch(/J--/);
  });

  it('entre-deux-tours : le second tour est mis en avant dès le 12 avril', () => {
    const e = compteARebours(new Date('2027-04-12T09:00:00+02:00'));
    expect(e.phase).toBe('entre-deux-tours');
    expect(e.principal).toBe('J-13 avant le second tour (dimanche 25 avril 2027)');
    const veille = compteARebours(new Date('2027-04-24T09:00:00+02:00'));
    expect(veille.principal).toBe('J-1 avant le second tour (dimanche 25 avril 2027)');
  });

  it('jour du second tour', () => {
    const e = compteARebours(new Date('2027-04-25T18:00:00+02:00'));
    expect(e.visible).toBe(true);
    expect(e.principal).toBe('Jour du second tour (dimanche 25 avril 2027)');
  });

  it('lendemain du second tour : bloc masqué (dès 00 h à Paris le 26 avril)', () => {
    expect(compteARebours(new Date('2027-04-25T21:59:00Z')).visible).toBe(true);
    const e = compteARebours(new Date('2027-04-25T22:00:00Z'));
    expect(e.jourParis).toBe('2027-04-26');
    expect(e.visible).toBe(false);
    expect(compteARebours(new Date('2027-05-10T12:00:00+02:00')).visible).toBe(false);
  });

  it('échéances passées masquées à partir du lendemain', () => {
    expect(
      compteARebours(new Date('2027-01-31T12:00:00+01:00')).echeances.map((x) => x.date),
    ).toEqual(['2027-01-31', '2027-03-05']);
    expect(
      compteARebours(new Date('2027-02-01T12:00:00+01:00')).echeances.map((x) => x.date),
    ).toEqual(['2027-03-05']);
    expect(
      compteARebours(new Date('2027-03-06T12:00:00+01:00')).echeances.map((x) => x.date),
    ).toEqual([]);
  });

  it('libellés de dates en français', () => {
    expect(libelleDate('2027-04-11')).toBe('dimanche 11 avril 2027');
    expect(libelleDate('2027-01-31', false)).toBe('31 janvier 2027');
  });

  it("accueil : composant présent, source info.gouv.fr, anciennes dates corrigées", () => {
    const root = join(__dirname, '../..');
    const index = readFileSync(join(root, 'src/pages/index.astro'), 'utf8');
    const comp = readFileSync(join(root, 'src/components/CompteARebours.astro'), 'utf8');
    expect(index).toContain('<CompteARebours />');
    expect(index).not.toMatch(/18 avril/);
    expect(index).not.toMatch(/2 mai/);
    expect(index).toContain('<strong>11 avril</strong>');
    expect(index).toContain('<strong>25 avril</strong>');
    expect(index).toContain('1er tour le <strong>11 avril 2027</strong>');
    expect(comp).toContain('aria-labelledby="compte-a-rebours-title"');
    expect(comp).not.toContain('aria-live');
    expect(SOURCE_DATES_URL).toBe(
      'https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles',
    );
  });
});
