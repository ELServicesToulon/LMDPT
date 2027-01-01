/**
 * Compte à rebours de la présidentielle 2027 (accueil).
 * Dates annoncées par l'Élysée le 23/12/2026 :
 * https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles
 * Date limite des parrainages et de l'inscription sur les listes : 5 mars 2027 :
 * https://www.info.gouv.fr/grand-dossier/chacun-pour-tous/election-presidentielle-2027-comment-participer-au-vote
 * Calcul en jours calendaires Europe/Paris, quel que soit le fuseau du visiteur ou du serveur.
 */

export const SOURCE_DATES_URL =
  'https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles';
export const SOURCE_DATES_LABEL = "info.gouv.fr, dates annoncées par l'Élysée le 23/12/2026";
export const SOURCE_PARRAINAGES_URL =
  'https://www.info.gouv.fr/grand-dossier/chacun-pour-tous/election-presidentielle-2027-comment-participer-au-vote';

export const PREMIER_TOUR = '2027-04-11';
export const SECOND_TOUR = '2027-04-25';
export const PREMIER_TOUR_OUTRE_MER = '2027-04-10';
export const SECOND_TOUR_OUTRE_MER = '2027-04-24';

const OUTRE_MER =
  'Guadeloupe, Martinique, Guyane, Saint-Pierre-et-Miquelon, Saint-Barthélemy, Saint-Martin et Polynésie';

export interface Echeance {
  id: string;
  date: string;
  texte: string;
  sourceUrl?: string;
}

export const ECHEANCES: Echeance[] = [
  {
    id: 'decret-convocation',
    date: '2027-01-31',
    texte: 'Décret de convocation des électeurs attendu au plus tard',
  },
  {
    id: 'parrainages-inscription',
    date: '2027-03-05',
    texte: "Date limite des parrainages et de l'inscription sur les listes électorales",
    sourceUrl: SOURCE_PARRAINAGES_URL,
  },
];

export interface CompteARebours {
  visible: boolean;
  phase: 'avant-premier-tour' | 'premier-tour' | 'entre-deux-tours' | 'second-tour' | 'apres';
  /** Jour calendaire à Paris, AAAA-MM-JJ */
  jourParis: string;
  /** Phrase principale, ex. « J-103 avant le premier tour (dimanche 11 avril 2027) » */
  principal: string;
  principalDate: string;
  /** Lignes secondaires (autre tour, outre-mer) */
  details: { texte: string; date: string }[];
  echeances: Echeance[];
}

const parisFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Jour calendaire à Paris pour un instant donné, AAAA-MM-JJ. */
export function jourParis(now: Date): string {
  const parts = parisFmt.formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function numeroJour(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86_400_000);
}

/** Nombre de jours calendaires de `de` à `a` (dates AAAA-MM-JJ), sans effet des changements d'heure. */
export function joursCalendaires(de: string, a: string): number {
  return numeroJour(a) - numeroJour(de);
}

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

/** « 2027-04-11 » → « dimanche 11 avril 2027 » ; sans jour de semaine si demandé. */
export function libelleDate(ymd: string, avecJour = true): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const jour = JOURS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  const quantieme = d === 1 ? '1er' : String(d);
  return `${avecJour ? jour + ' ' : ''}${quantieme} ${MOIS[m - 1]} ${y}`;
}

export function compteARebours(now: Date): CompteARebours {
  const today = jourParis(now);
  const echeances = ECHEANCES.filter((e) => e.date >= today);
  const base = { jourParis: today, echeances };

  if (today > SECOND_TOUR) {
    return {
      ...base,
      visible: false,
      phase: 'apres',
      principal: '',
      principalDate: SECOND_TOUR,
      details: [],
      echeances: [],
    };
  }

  if (today < PREMIER_TOUR) {
    const j = joursCalendaires(today, PREMIER_TOUR);
    const details = [
      { texte: `Second tour : ${libelleDate(SECOND_TOUR)}`, date: SECOND_TOUR },
    ];
    if (today <= PREMIER_TOUR_OUTRE_MER) {
      details.push({
        texte: `${OUTRE_MER} votent les samedis 10 et 24 avril 2027`,
        date: PREMIER_TOUR_OUTRE_MER,
      });
    } else {
      details.push({
        texte: `${OUTRE_MER} votent le ${libelleDate(SECOND_TOUR_OUTRE_MER)}`,
        date: SECOND_TOUR_OUTRE_MER,
      });
    }
    return {
      ...base,
      visible: true,
      phase: 'avant-premier-tour',
      principal: `J-${j} avant le premier tour (${libelleDate(PREMIER_TOUR)})`,
      principalDate: PREMIER_TOUR,
      details,
    };
  }

  if (today === PREMIER_TOUR) {
    return {
      ...base,
      visible: true,
      phase: 'premier-tour',
      principal: `Jour du premier tour (${libelleDate(PREMIER_TOUR)})`,
      principalDate: PREMIER_TOUR,
      details: [
        {
          texte: `Second tour : ${libelleDate(SECOND_TOUR)}, dans ${joursCalendaires(today, SECOND_TOUR)} jours`,
          date: SECOND_TOUR,
        },
      ],
    };
  }

  if (today < SECOND_TOUR) {
    const j = joursCalendaires(today, SECOND_TOUR);
    const details: { texte: string; date: string }[] = [];
    if (today <= SECOND_TOUR_OUTRE_MER) {
      details.push({
        texte: `${OUTRE_MER} votent le ${libelleDate(SECOND_TOUR_OUTRE_MER)}`,
        date: SECOND_TOUR_OUTRE_MER,
      });
    }
    return {
      ...base,
      visible: true,
      phase: 'entre-deux-tours',
      principal: `J-${j} avant le second tour (${libelleDate(SECOND_TOUR)})`,
      principalDate: SECOND_TOUR,
      details,
    };
  }

  return {
    ...base,
    visible: true,
    phase: 'second-tour',
    principal: `Jour du second tour (${libelleDate(SECOND_TOUR)})`,
    principalDate: SECOND_TOUR,
    details: [],
  };
}
