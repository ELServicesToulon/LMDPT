import type { EditorialCover } from './editorial-types';
import visitePape from '../data/analyses/visite-pape-appel-popularite.json';
import aimMarseille from '../data/analyses/aim-marseille-2026-metiers.json';
import ecolesJournalisme from '../data/analyses/ecoles-journalisme-pluralite.json';
import lfiBfmtv from '../data/analyses/lfi-bfmtv-exigence-pluralisme.json';
import ukraineEnergie from '../data/analyses/ukraine-energie-triangle-europe-algerie-russie.json';
import trumpIa from '../data/analyses/trump-ia-guardrails-anthropic.json';
import dsaQuiDecide from '../data/analyses/dsa-qui-decide.json';
import chroniquePrimaire from '../data/analyses/chronique-manusk-primaire-vent-arriere.json';
import chroniqueFictionDemission from '../data/analyses/chronique-manusk-fiction-demission-macron.json';
import datesPresidentielleMacron from '../data/analyses/dates-presidentielle-macron-rouvre-les-consultations.json';
import logementRousselPhilippe from '../data/analyses/logement-roussel-philippe-pas-les-memes-chemins.json';
import quitterOtanEtapes from '../data/analyses/quitter-l-otan-le-pen-ne-le-propose-plus-melenchon-par-etapes.json';
import iaFonctionnairesChiffres from '../data/analyses/ia-et-fonctionnaires-ce-que-valent-les-chiffres-des-candidats.json';
import supprimerRegionsPromesses from '../data/analyses/supprimer-les-regions-ce-que-promettent-vraiment-les-candidats.json';
import lisnardIfopHuitQuinze from '../data/analyses/lisnard-de-8-a-15-ce-que-mesure-le-sondage-ifop.json';
import dinerLarcherEchecRecits from '../data/analyses/diner-larcher-un-echec-quatre-recits.json';
import referendumUkraineRiner from '../data/analyses/referendum-ukraine-riner-peut-il-poser-la-question.json';
import dinerLarcherDepartage from '../data/analyses/diner-larcher-qui-acceptera-la-regle-du-departage.json';
import lePenSecretSources from '../data/analyses/le-pen-punir-les-medias-sans-toucher-au-secret-des-sources.json';
import zemmourDerniereCampagne from '../data/analyses/zemmour-derniere-campagne-il-lui-manquerait-150-parrainages.json';
import secondTour2Mai from '../data/analyses/second-tour-2-mai-le-1er-mai-en-plein-silence-electoral.json';
import lisnardReelu from '../data/analyses/lisnard-reelu-les-maires-ont-vote-pas-encore-signe.json';
import parrainagesSecret from '../data/analyses/parrainages-les-maires-veulent-signer-en-secret.json';
import arcomCreateurs from '../data/analyses/temps-de-parole-2027-quels-influenceurs-sont-vraiment-concernes.json';
import ruffinParti from '../data/analyses/ruffin-parti-combien-de-gauches-reste-t-il.json';
import voterA16Ans from '../data/analyses/voter-a-16-ans-une-loi-suffirait-elle.json';
import toutesLesNiches from '../data/analyses/toutes-les-niches-meme-la-votre.json';
import quellesAssociations from '../data/analyses/3-7-milliards-quelles-associations.json';
import dixOuTrenteCinqMilliards from '../data/analyses/10-ou-35-milliards-qui-compte-juste.json';
import hausseSalaireExoneree from '../data/analyses/hausse-de-salaire-exoneree-qui-regle-la-note.json';
import jaiCommisUneErreur from '../data/analyses/j-ai-commis-une-erreur-laquelle.json';
import loiQuiSeVoteABruxelles from '../data/analyses/la-loi-qui-se-vote-a-bruxelles.json';
import sermentDuPerdant from '../data/analyses/le-serment-du-perdant.json';
import porteDeService1962 from '../data/analyses/1962-la-porte-de-service.json';
import fonctionPublique800000 from '../data/analyses/800000-en-moins-500000-en-plus.json';
import unionChercheArbitre from '../data/analyses/union-cherche-arbitre.json';
import smic1502Contre1700 from '../data/analyses/1502-contre-1700.json';
import rinerFaceAux500 from '../data/analyses/riner-face-aux-500.json';
import iaChangerCampagne from '../data/analyses/ia-changer-campagne.json';
import selEtPoivre from '../data/analyses/sel-et-poivre.json';
import troisPourUnContre from '../data/analyses/trois-pour-un-contre.json';
import lyceesBloques from '../data/analyses/48-ou-500-lycees-bloques.json';
import vieCherePorscheTrabant from '../data/analyses/vie-chere-porsche-trabant.json';
import retirezHalloween from '../data/analyses/779-retirez-halloween.json';
import primaireSansLaGauche from '../data/analyses/primaire-sans-la-gauche.json';
import guerreCivileLeMotDeLAutre from '../data/analyses/guerre-civile-le-mot-de-l-autre.json';
import batailleDu2Mai from '../data/analyses/bataille-du-2-mai.json';
import corseSenatNon from '../data/analyses/corse-senat-non.json';
import lePenUnionNationale from '../data/analyses/le-pen-union-nationale.json';
import secu115Contre1 from '../data/analyses/secu-115-contre-1.json';
import debordWatts from '../data/analyses/debord-watts-frigo-sans-courant.json';
import breveIfop from '../data/analyses/breve-ifop-post-primaire.json';
import feuilletonEp1 from '../data/analyses/feuilleton-salle-attente-episode-1.json';
import primaireDroite from '../data/analyses/primaire-droite-qui-la-veut.json';
import lisnardAbonnes from '../data/analyses/lisnard-abonnes-electeurs.json';
import freresMusulmans from '../data/analyses/freres-musulmans-strasbourg-a-vote.json';
import lyceensSaucissonne from '../data/analyses/mouvement-lyceen-revendications-saucissonne.json';

export interface AnalysisSummary {
  slug: string;
  title: string;
  /** Titre court pour les cartes (bandeau), si le titre publié contient un chiffre. */
  cardTitle?: string;
  description: string;
  date: string;
  /** Rédaction (ISO). Défaut : `date`. */
  published?: string;
  /** Mise à jour (ISO). Défaut : `date`. */
  updated?: string;
  /** Route Astro sans slash final */
  href: string;
  /** Croquis dédié — fichier unique, jamais partagé avec un autre texte. */
  cover: EditorialCover | null;
  /** Dossier stub — données officielles pas encore intégrées */
  preparation?: boolean;
}

function uneCover(slug: string, alt: string, caption?: string): EditorialCover {
  return caption
    ? { src: `/illustrations/unes/analyses/${slug}.jpg`, alt, caption }
    : { src: `/illustrations/unes/analyses/${slug}.jpg`, alt };
}

export const ANALYSIS_CATALOG: AnalysisSummary[] = [
  {
    slug: datesPresidentielleMacron.slug,
    title: datesPresidentielleMacron.title,
    description: datesPresidentielleMacron.description,
    date: datesPresidentielleMacron.date,
    published: datesPresidentielleMacron.date,
    updated: datesPresidentielleMacron.updated,
    href: '/analyses/dates-presidentielle-macron-rouvre-les-consultations',
    cover: uneCover(
      'dates-presidentielle-macron-rouvre-les-consultations',
      'Aquarelle : sur une table en bois clair, devant une fenêtre ouverte sur un paysage de printemps, un calendrier de bureau à poser dont la page est vierge, avec deux paires de cases entourées, l’une au crayon ocre, l’autre au crayon bleu ; à droite, deux urnes électorales transparentes et vides, côte à côte.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: logementRousselPhilippe.slug,
    title: logementRousselPhilippe.title,
    description: logementRousselPhilippe.description,
    date: logementRousselPhilippe.date,
    published: logementRousselPhilippe.date,
    updated: logementRousselPhilippe.updated,
    href: '/analyses/logement-roussel-philippe-pas-les-memes-chemins',
    cover: uneCover(
      'logement-roussel-philippe-pas-les-memes-chemins',
      'Aquarelle : au premier plan, un chemin de terre claire se sépare en deux routes qui s’éloignent l’une de l’autre à travers des champs, des haies et un petit bois bordé de murets de pierre ; au loin, elles se rejoignent devant une même petite maison de campagne en pierre claire, au toit de tuiles rousses et aux volets bleus, sous un ciel pâle orangé et bleu.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: quitterOtanEtapes.slug,
    title: quitterOtanEtapes.title,
    description: quitterOtanEtapes.description,
    date: quitterOtanEtapes.date,
    published: quitterOtanEtapes.date,
    updated: quitterOtanEtapes.updated,
    href: '/analyses/quitter-l-otan-le-pen-ne-le-propose-plus-melenchon-par-etapes',
    cover: uneCover(
      'quitter-l-otan-le-pen-ne-le-propose-plus-melenchon-par-etapes',
      'Aquarelle d’une maison ancienne en pierre claire au bord d’un quai, au crépuscule : au rez-de-chaussée, une porte en bois fermée éclairée par une lanterne ; à l’étage, une porte-fenêtre grande ouverte sur un balcon en fer forgé, avec deux chaises vides et un rideau blanc qui s’échappe au vent ; à droite, une passerelle en bois mène à une barque amarrée sur une mer calme, sous un ciel orangé et bleu nuit.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: iaFonctionnairesChiffres.slug,
    title: iaFonctionnairesChiffres.title,
    description: iaFonctionnairesChiffres.description,
    date: iaFonctionnairesChiffres.date,
    published: iaFonctionnairesChiffres.date,
    updated: iaFonctionnairesChiffres.updated,
    href: '/analyses/ia-et-fonctionnaires-ce-que-valent-les-chiffres-des-candidats',
    cover: uneCover(
      'ia-et-fonctionnaires-ce-que-valent-les-chiffres-des-candidats',
      'Aquarelle d’un bureau d’administration vide en fin de journée : sur un vieux bureau en bois, de hautes piles de dossiers ficelés, un tampon encreur ancien et une tasse de café ; au centre, un ordinateur portable ouvert dont l’écran bleu est traversé de filaments de lumière, vers lequel s’envolent quelques feuilles blanches ; au premier plan, une chaise de bureau vide, tournée vers le bureau ; par une haute fenêtre à petits carreaux, la façade en pierre claire d’un bâtiment ancien sous un ciel du soir.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: supprimerRegionsPromesses.slug,
    title: supprimerRegionsPromesses.title,
    description: supprimerRegionsPromesses.description,
    date: supprimerRegionsPromesses.date,
    published: supprimerRegionsPromesses.date,
    updated: supprimerRegionsPromesses.updated,
    href: '/analyses/supprimer-les-regions-ce-que-promettent-vraiment-les-candidats',
    cover: uneCover(
      'supprimer-les-regions-ce-que-promettent-vraiment-les-candidats',
      'Aquarelle d’une campagne vue en surplomb, en patchwork de parcelles jaune paille, vertes, brunes et d’un champ de lavande séparées par des haies ; une voie ferrée la traverse en diagonale, avec un petit train régional blanc et gris ; au loin, un village aux toits de tuiles autour d’un clocher pointu, sur fond de collines bleutées ; au premier plan, en bas à droite, une paire de ciseaux en métal ouverte est posée sur le bord de la feuille, parmi des taches de peinture rouge brique.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: lisnardIfopHuitQuinze.slug,
    title: lisnardIfopHuitQuinze.title,
    description: lisnardIfopHuitQuinze.description,
    date: lisnardIfopHuitQuinze.date,
    published: lisnardIfopHuitQuinze.date,
    updated: lisnardIfopHuitQuinze.updated,
    href: '/analyses/lisnard-de-8-a-15-ce-que-mesure-le-sondage-ifop',
    cover: uneCover(
      'lisnard-de-8-a-15-ce-que-mesure-le-sondage-ifop',
      'Aquarelle d’un toit de tuiles rondes ocre et brique d’une vieille maison du Midi, au premier plan, surmonté d’une girouette en fer forgé en forme de flèche, sans lettres, pointée vers la droite ; derrière, une rangée de cyprès sur une colline de garrigue et une mince ligne de mer bleu-gris ; le ciel est partagé entre de lourds nuages gris à gauche et une trouée de lumière dorée à droite.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: dinerLarcherEchecRecits.slug,
    title: dinerLarcherEchecRecits.title,
    description: dinerLarcherEchecRecits.description,
    date: dinerLarcherEchecRecits.date,
    published: dinerLarcherEchecRecits.date,
    updated: dinerLarcherEchecRecits.updated,
    href: '/analyses/diner-larcher-un-echec-quatre-recits',
    cover: uneCover(
      'diner-larcher-un-echec-quatre-recits',
      'Aquarelle d’un petit salon lambrissé aux moulures dorées, la nuit : une table ronde nappée de blanc, avec des assiettes, des serviettes repliées et des verres à pied à moitié remplis, deux bougeoirs en laiton aux bougies allumées ; autour, cinq chaises tapissées vides, légèrement écartées de la table ; au fond, une haute fenêtre à petits carreaux encadrée de rideaux verts, ouvrant sur les arbres sombres d’un jardin sous un ciel bleu nuit.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: referendumUkraineRiner.slug,
    title: referendumUkraineRiner.title,
    description: referendumUkraineRiner.description,
    date: referendumUkraineRiner.date,
    published: referendumUkraineRiner.date,
    updated: referendumUkraineRiner.updated,
    href: '/analyses/referendum-ukraine-riner-peut-il-poser-la-question',
    cover: uneCover(
      'referendum-ukraine-riner-peut-il-poser-la-question',
      'Aquarelle d’une salle de mairie vide en hiver : sur une longue table couverte d’un tapis vert, une urne électorale transparente vide au couvercle en bois et, à côté, un épais livre relié fermé à couverture bleu ardoise ; derrière, des boiseries claires et une haute fenêtre à petits carreaux ouvrant sur des arbres nus sous un ciel gris pâle.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: dinerLarcherDepartage.slug,
    title: dinerLarcherDepartage.title,
    description: dinerLarcherDepartage.description,
    date: dinerLarcherDepartage.date,
    published: dinerLarcherDepartage.date,
    updated: dinerLarcherDepartage.updated,
    href: '/analyses/diner-larcher-qui-acceptera-la-regle-du-departage',
    cover: uneCover(
      'diner-larcher-qui-acceptera-la-regle-du-departage',
      'Aquarelle d’un petit salon lambrissé aux moulures dorées, le soir : une table ronde nappée de blanc, dressée d’assiettes, de serviettes pliées et de verres à pied, entourée de quatre chaises tapissées vides ; au centre, un chandelier en laiton aux bougies allumées ; à gauche, un miroir ovale au cadre doré qui reflète les bougies ; à droite, une haute fenêtre aux rideaux verts ouvrant sur les arbres sombres d’un jardin sous un ciel bleu nuit.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: lePenSecretSources.slug,
    title: lePenSecretSources.title,
    description: lePenSecretSources.description,
    date: lePenSecretSources.date,
    published: lePenSecretSources.date,
    updated: lePenSecretSources.updated,
    href: '/analyses/le-pen-punir-les-medias-sans-toucher-au-secret-des-sources',
    cover: uneCover(
      'le-pen-punir-les-medias-sans-toucher-au-secret-des-sources',
      'Aquarelle d’un coin de salle de rédaction vide en fin d’après-midi : sur un vieux bureau en bois, une balance en laiton porte une plume d’oie dans un plateau et un cadenas fermé couleur cuivre dans l’autre ; à côté, une pile de chemises cartonnées fermées, nouées d’un ruban rouge ; au fond, un classeur à tiroirs en bois et une lampe de bureau allumée ; par la grande fenêtre, des toits de zinc sous un ciel d’hiver pâle.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: zemmourDerniereCampagne.slug,
    title: zemmourDerniereCampagne.title,
    description: zemmourDerniereCampagne.description,
    date: zemmourDerniereCampagne.date,
    published: zemmourDerniereCampagne.date,
    updated: zemmourDerniereCampagne.updated,
    href: '/analyses/zemmour-derniere-campagne-il-lui-manquerait-150-parrainages',
    cover: uneCover(
      'zemmour-derniere-campagne-il-lui-manquerait-150-parrainages',
      'Aquarelle de l’intérieur d’un petit bureau de mairie de village en automne : sur un vieux bureau en bois attendent une pile de formulaires vierges, une pile d’enveloppes blanches, un stylo-plume et un tampon encreur fermé ; à droite, une corbeille à courrier en osier vide ; au mur, une horloge sans chiffres et, par la grande fenêtre, une place de village avec un platane aux feuilles rousses d’où une route de campagne file vers des collines.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: secondTour2Mai.slug,
    title: secondTour2Mai.title,
    description: secondTour2Mai.description,
    date: secondTour2Mai.date,
    published: secondTour2Mai.date,
    updated: secondTour2Mai.updated,
    href: '/analyses/second-tour-2-mai-le-1er-mai-en-plein-silence-electoral',
    cover: uneCover(
      'second-tour-2-mai-le-1er-mai-en-plein-silence-electoral',
      'Aquarelle d\'une petite place de ville au printemps : devant une école en pierre dont la porte ouverte laisse voir une urne transparente vide et deux isoloirs à rideaux gris, une table pliante en bois porte un bouquet de muguet dans un verre ; contre le mur, des pancartes et des banderoles de manifestation vierges attendent et, à droite, une rangée de panneaux électoraux vides se dresse sous un platane.',
      'Illustration générée par IA',
    ),
  },
  {
    slug: lisnardReelu.slug,
    title: lisnardReelu.title,
    cardTitle: 'Lisnard réélu à la tête de l’AMF',
    description: lisnardReelu.description,
    date: lisnardReelu.date,
    published: lisnardReelu.date,
    updated: lisnardReelu.updated,
    href: '/analyses/lisnard-reelu-les-maires-ont-vote-pas-encore-signe',
    cover: uneCover(
      'lisnard-reelu-les-maires-ont-vote-pas-encore-signe',
      'Aquarelle de l’intérieur d’une mairie de village en lumière dorée : sur une table en bois ancien, un grand bocal en verre rempli de bulletins blancs pliés et, à part, une seule enveloppe blanche près d’un stylo plume et d’un registre fermé ; une lampe en laiton est allumée, une chaise en bois est vide et, par la fenêtre, on voit une place de village avec des platanes et une fontaine.',
    ),
  },
  {
    slug: parrainagesSecret.slug,
    title: parrainagesSecret.title,
    description: parrainagesSecret.description,
    date: parrainagesSecret.date,
    published: parrainagesSecret.date,
    updated: parrainagesSecret.updated,
    href: '/analyses/parrainages-les-maires-veulent-signer-en-secret',
    cover: uneCover(
      'parrainages-les-maires-veulent-signer-en-secret',
      'Aquarelle du bureau d\'un maire de village en lumière dorée : sur un bureau en bois ancien, une haute pile d\'enveloppes blanches identiques et une enveloppe posée à part près d\'un stylo plume ; une lampe en laiton est allumée, une chaise en bois est vide et, par la fenêtre, on voit une place de village avec des platanes et une fontaine.',
    ),
  },
  {
    slug: arcomCreateurs.slug,
    title: arcomCreateurs.title,
    description: arcomCreateurs.description,
    date: arcomCreateurs.date,
    published: arcomCreateurs.date,
    updated: arcomCreateurs.updated,
    href: '/analyses/temps-de-parole-2027-quels-influenceurs-sont-vraiment-concernes',
    cover: uneCover(
      'temps-de-parole-2027-quels-influenceurs-sont-vraiment-concernes',
      'Aquarelle d\'un salon transformé en studio d\'enregistrement, en lumière dorée : deux fauteuils identiques à motifs bleu-vert de part et d\'autre d\'une petite table où est posé un sablier ; au premier plan, un micro sur pied et une caméra sur trépied font face à un anneau lumineux éteint.',
    ),
  },
  {
    slug: ruffinParti.slug,
    title: ruffinParti.title,
    description: ruffinParti.description,
    date: ruffinParti.date,
    published: ruffinParti.date,
    updated: ruffinParti.updated,
    href: '/analyses/ruffin-parti-combien-de-gauches-reste-t-il',
    cover: uneCover(
      'ruffin-parti-combien-de-gauches-reste-t-il',
      'Aquarelle de l’intérieur d’une vieille salle des fêtes en fin d’après-midi : des chaises en bois rassemblées autour de deux longues tables, séparées par une allée vide ; entre les deux, quelques chaises isolées sur le parquet ; près d’une porte, une chaise pliante refermée contre le mur, un manteau posé dessus.',
    ),
  },
  {
    slug: voterA16Ans.slug,
    title: voterA16Ans.title,
    description: voterA16Ans.description,
    date: voterA16Ans.date,
    published: voterA16Ans.date,
    updated: voterA16Ans.updated,
    href: '/analyses/voter-a-16-ans-une-loi-suffirait-elle',
    cover: uneCover(
      'voter-a-16-ans-une-loi-suffirait-elle',
      'Aquarelle de la façade du Palais Bourbon vue depuis le quai, au petit matin : au premier plan, une urne transparente vide posée sur une table nappée, le long d’un parapet de pierre ; de l’autre côté de la Seine, le palais à colonnes sous une lumière douce.',
    ),
  },
  {
    slug: toutesLesNiches.slug,
    title: toutesLesNiches.title,
    description: toutesLesNiches.description,
    date: toutesLesNiches.date,
    published: toutesLesNiches.date,
    updated: toutesLesNiches.updated,
    href: '/analyses/toutes-les-niches-meme-la-votre',
    cover: uneCover(
      'toutes-les-niches-meme-la-votre',
      'Aquarelle d’une cour pavée au petit matin : une rangée de niches à chien en bois de tailles différentes, certaines fermées par des cadenas, la plus grande richement ornée, une lanterne allumée et, au premier plan, un trousseau de clés anciennes sur un muret.',
    ),
  },
  {
    slug: quellesAssociations.slug,
    title: quellesAssociations.title,
    description: quellesAssociations.description,
    date: quellesAssociations.date,
    published: quellesAssociations.date,
    updated: quellesAssociations.updated,
    href: '/analyses/3-7-milliards-quelles-associations',
    cover: uneCover(
      '3-7-milliards-quelles-associations',
      'Aquarelle d’un vieux couloir avec une rangée de boîtes aux lettres en bois sans nom, et, sur une console au premier plan, une paire de ciseaux en laiton, une enveloppe fermée et une caisse de légumes et de pain.',
    ),
  },
  {
    slug: dixOuTrenteCinqMilliards.slug,
    title: dixOuTrenteCinqMilliards.title,
    description: dixOuTrenteCinqMilliards.description,
    date: dixOuTrenteCinqMilliards.date,
    published: dixOuTrenteCinqMilliards.date,
    updated: dixOuTrenteCinqMilliards.updated,
    href: '/analyses/10-ou-35-milliards-qui-compte-juste',
    cover: uneCover(
      '10-ou-35-milliards-qui-compte-juste',
      'Aquarelle d’un bureau en bois près d’une fenêtre, avec deux bouliers anciens aux perles disposées différemment, une paire de lunettes, un registre de comptes fermé et un petit sablier en laiton.',
    ),
  },
  {
    slug: hausseSalaireExoneree.slug,
    title: hausseSalaireExoneree.title,
    description: hausseSalaireExoneree.description,
    date: hausseSalaireExoneree.date,
    published: hausseSalaireExoneree.date,
    updated: hausseSalaireExoneree.updated,
    href: '/analyses/hausse-de-salaire-exoneree-qui-regle-la-note',
    cover: uneCover(
      'hausse-de-salaire-exoneree-qui-regle-la-note',
      'Aquarelle d’une table de café en bois près d’une fenêtre, avec un ramasse-monnaie contenant une pile de pièces, un carnet d’addition en cuir fermé et deux tasses vides sur leurs soucoupes.',
    ),
  },
  {
    slug: jaiCommisUneErreur.slug,
    title: jaiCommisUneErreur.title,
    description: jaiCommisUneErreur.description,
    date: jaiCommisUneErreur.date,
    published: jaiCommisUneErreur.date,
    updated: jaiCommisUneErreur.updated,
    href: '/analyses/j-ai-commis-une-erreur-laquelle',
    cover: uneCover(
      'j-ai-commis-une-erreur-laquelle',
      'Aquarelle d’un bureau en bois avec une feuille de papier portant une zone effacée à la gomme, une gomme usée et un crayon, à côté d’un anneau en laiton portant deux clés de formes différentes, devant une fenêtre à la lumière du soir.',
    ),
  },
  {
    slug: loiQuiSeVoteABruxelles.slug,
    title: loiQuiSeVoteABruxelles.title,
    description: loiQuiSeVoteABruxelles.description,
    date: loiQuiSeVoteABruxelles.date,
    published: loiQuiSeVoteABruxelles.date,
    updated: loiQuiSeVoteABruxelles.updated,
    href: '/analyses/la-loi-qui-se-vote-a-bruxelles',
    cover: uneCover(
      'la-loi-qui-se-vote-a-bruxelles',
      'Aquarelle d’une balance de marché en laiton posée sur un comptoir en bois, un plateau chargé d’un boulon et de deux bobines de fil, l’autre vide, à côté d’un registre fermé, devant une fenêtre donnant sur des toits d’usine.',
    ),
  },
  {
    slug: sermentDuPerdant.slug,
    title: sermentDuPerdant.title,
    description: sermentDuPerdant.description,
    date: sermentDuPerdant.date,
    published: sermentDuPerdant.date,
    updated: sermentDuPerdant.updated,
    href: '/analyses/le-serment-du-perdant',
    cover: uneCover(
      'le-serment-du-perdant',
      'Aquarelle d’une table en bois où sont posés une feuille vierge, un stylo-plume ouvert, un encrier et un cachet de cire rouge encore lisse, dans la lumière d’une fenêtre.',
    ),
  },
  {
    slug: porteDeService1962.slug,
    title: porteDeService1962.title,
    description: porteDeService1962.description,
    date: porteDeService1962.date,
    published: porteDeService1962.date,
    updated: porteDeService1962.updated,
    href: '/analyses/1962-la-porte-de-service',
    cover: uneCover(
      '1962-la-porte-de-service',
      'Aquarelle d’une façade de pierre avec une grande porte en bois fermée et, sur le côté, une petite porte entrouverte d’où sort un rai de lumière sur les pavés.',
    ),
  },
  {
    slug: fonctionPublique800000.slug,
    title: fonctionPublique800000.title,
    description: fonctionPublique800000.description,
    date: fonctionPublique800000.date,
    published: fonctionPublique800000.date,
    updated: fonctionPublique800000.updated,
    href: '/analyses/800000-en-moins-500000-en-plus',
    cover: uneCover(
      '800000-en-moins-500000-en-plus',
      'Aquarelle d’un comptoir de guichet en bois avec une sonnette en laiton, devant une rangée de chaises de bureau vides qui s’effacent peu à peu vers la gauche.',
    ),
  },
  {
    slug: unionChercheArbitre.slug,
    title: unionChercheArbitre.title,
    description: unionChercheArbitre.description,
    date: unionChercheArbitre.date,
    published: unionChercheArbitre.date,
    updated: unionChercheArbitre.updated,
    href: '/analyses/union-cherche-arbitre',
    cover: uneCover(
      'union-cherche-arbitre',
      'Aquarelle de quatre cordes de couleur nouées en un nœud inachevé sur une table en bois, une cinquième corde à l’écart, à côté d’un sifflet en laiton et d’une petite urne en bois.',
    ),
  },
  {
    slug: smic1502Contre1700.slug,
    title: smic1502Contre1700.title,
    description: smic1502Contre1700.description,
    date: smic1502Contre1700.date,
    published: smic1502Contre1700.date,
    updated: smic1502Contre1700.updated,
    href: '/analyses/1502-contre-1700',
    cover: uneCover(
      '1502-contre-1700',
      'Aquarelle d’une balance en laiton portant des tomates d’un côté et des pièces de l’autre, sur une table en bois, à côté d’une enveloppe kraft et de trois piles de pièces de hauteur croissante.',
    ),
  },
  {
    slug: rinerFaceAux500.slug,
    title: rinerFaceAux500.title,
    description: rinerFaceAux500.description,
    date: rinerFaceAux500.date,
    published: rinerFaceAux500.date,
    updated: rinerFaceAux500.updated,
    href: '/analyses/riner-face-aux-500',
    cover: uneCover(
      'riner-face-aux-500',
      'Aquarelle d’un tatami vide avec une ceinture noire, d’une carte de France découpée en départements et d’une pile de formulaires vierges sur une table.',
    ),
  },
  {
    slug: iaChangerCampagne.slug,
    title: iaChangerCampagne.title,
    description: iaChangerCampagne.description,
    date: iaChangerCampagne.date,
    published: iaChangerCampagne.date,
    updated: iaChangerCampagne.updated,
    href: '/analyses/ia-changer-campagne',
    cover: uneCover(
      'ia-changer-campagne',
      'Aquarelle d’une table avec un cahier, une boîte d’épargne et une puce électronique, devant un atelier et des serveurs.',
    ),
  },
  {
    slug: selEtPoivre.slug,
    title: selEtPoivre.title,
    description: selEtPoivre.description,
    date: selEtPoivre.date,
    published: selEtPoivre.date,
    updated: selEtPoivre.updated,
    href: '/analyses/sel-et-poivre',
    cover: uneCover(
      'sel-et-poivre',
      "Aquarelle d'une table en bois : un salière et une poivrière en verre reliées par un ruban bleu frangé au milieu, une urne blanche fermée et un carnet à spirale aux pages blanches. Branche d'érable séchée à gauche, lumière d'automne douce, aucun texte ni visage.",
    ),
  },
  {
    slug: troisPourUnContre.slug,
    title: troisPourUnContre.title,
    description: troisPourUnContre.description,
    date: troisPourUnContre.date,
    published: troisPourUnContre.date,
    updated: troisPourUnContre.updated,
    href: '/analyses/trois-pour-un-contre',
    cover: uneCover(
      'trois-pour-un-contre',
      "Aquarelle de quatre chaises en bois vides dans une salle claire à la lumière d'automne. Trois entourent une table ronde où est posée une urne transparente contenant quelques bulletins. La quatrième est reculée au premier plan, à l'écart de la table. Au mur, une horloge sans chiffres ni aiguilles et un calendrier aux pages blanches qui se soulèvent.",
    ),
  },
  {
    slug: lyceesBloques.slug,
    title: lyceesBloques.title,
    description: lyceesBloques.description,
    date: lyceesBloques.date,
    published: lyceesBloques.date,
    updated: lyceesBloques.updated,
    href: '/analyses/48-ou-500-lycees-bloques',
    cover: uneCover(
      '48-ou-500-lycees-bloques',
      "Aquarelle d'un portail de lycée en fer forgé au petit matin, à moitié barré de poubelles et de barrières, sous un ciel gris et rose, avec deux grands bouliers de couleur posés de chaque côté du portail, l'un presque vide, l'autre rempli de boules.",
    ),
  },
  {
    slug: vieCherePorscheTrabant.slug,
    title: vieCherePorscheTrabant.title,
    description: vieCherePorscheTrabant.description,
    date: vieCherePorscheTrabant.date,
    published: vieCherePorscheTrabant.date,
    updated: vieCherePorscheTrabant.updated,
    href: '/analyses/vie-chere-porsche-trabant',
    cover: uneCover(
      'vie-chere-porsche-trabant',
      "Aquarelle d'une petite voiture ancienne bleu pâle et d'un coupé sportif rouge sans marque, garés sur l'asphalte mouillé devant une station-service de campagne au petit matin, sous un ciel rose et gris, avec des arbres d'automne et un clocher dans la brume.",
    ),
  },
  {
    slug: retirezHalloween.slug,
    title: retirezHalloween.title,
    description: retirezHalloween.description,
    date: retirezHalloween.date,
    published: retirezHalloween.date,
    updated: retirezHalloween.updated,
    href: '/analyses/779-retirez-halloween',
    cover: uneCover(
      '779-retirez-halloween',
      "Aquarelle d'un carnet de comptage ouvert sur un muret de pierre au crépuscule, couvert de bâtons tracés au crayon, avec d'un côté une banderole de manifestation roulée et de l'autre une citrouille d'Halloween éteinte, sous un réverbère qui s'allume.",
    ),
  },
  {
    slug: primaireSansLaGauche.slug,
    title: primaireSansLaGauche.title,
    description: primaireSansLaGauche.description,
    date: primaireSansLaGauche.date,
    published: primaireSansLaGauche.date,
    updated: primaireSansLaGauche.updated,
    href: '/analyses/primaire-sans-la-gauche',
    cover: uneCover(
      'primaire-sans-la-gauche',
      "Aquarelle d'une longue table de réunion vide dans une salle claire, avec des chevalets nominatifs restés blancs, des chaises écartées de la table de chaque côté et une seule chaise au bout, tournée vers la table, dans une lumière d'automne.",
    ),
  },
  {
    slug: guerreCivileLeMotDeLAutre.slug,
    title: guerreCivileLeMotDeLAutre.title,
    description: guerreCivileLeMotDeLAutre.description,
    date: guerreCivileLeMotDeLAutre.date,
    published: guerreCivileLeMotDeLAutre.date,
    updated: guerreCivileLeMotDeLAutre.updated,
    href: '/analyses/guerre-civile-le-mot-de-l-autre',
    cover: uneCover(
      'guerre-civile-le-mot-de-l-autre',
      "Aquarelle d'une place de village au petit matin, pavés mouillés, fontaine au centre, une vitrine éclairée à gauche, une devanture encore barricadée de planches à droite, et deux bancs vides de part et d'autre de la fontaine.",
    ),
  },
  {
    slug: batailleDu2Mai.slug,
    title: batailleDu2Mai.title,
    description: batailleDu2Mai.description,
    date: batailleDu2Mai.date,
    published: batailleDu2Mai.date,
    updated: batailleDu2Mai.updated,
    href: '/analyses/bataille-du-2-mai',
    cover: uneCover(
      'bataille-du-2-mai',
      "Aquarelle d'une urne transparente vide posée sur une table en bois dans une salle de mairie, à côté d'un verre de muguet, avec par la fenêtre une rue pavée déserte et un arbre en fleurs, dans une lumière de printemps.",
    ),
  },
  {
    slug: corseSenatNon.slug,
    title: corseSenatNon.title,
    description: corseSenatNon.description,
    date: corseSenatNon.date,
    published: corseSenatNon.date,
    updated: corseSenatNon.updated,
    href: '/analyses/corse-senat-non',
    cover: uneCover(
      'corse-senat-non',
      "Aquarelle d'une pile d'enveloppes vierges ficelées sur une table en bois, sur une terrasse en pierre, face à une côte montagneuse méditerranéenne et à une mer turquoise, dans une lumière d'automne.",
    ),
  },
  {
    slug: chroniqueFictionDemission.slug,
    title: chroniqueFictionDemission.title,
    description: chroniqueFictionDemission.description,
    date: chroniqueFictionDemission.date,
    published: chroniqueFictionDemission.date,
    updated: chroniqueFictionDemission.updated,
    href: '/analyses/chronique-manusk-fiction-demission-macron',
    cover: uneCover(
      'chronique-manusk-fiction-demission-macron',
      "Un fauteuil présidentiel vide dans un salon doré, des pages de calendrier qui s'envolent par la fenêtre (aquarelle)",
    ),
  },
  {
    slug: lePenUnionNationale.slug,
    title: lePenUnionNationale.title,
    description: lePenUnionNationale.description,
    date: lePenUnionNationale.date,
    published: lePenUnionNationale.date,
    updated: lePenUnionNationale.updated,
    href: '/analyses/le-pen-union-nationale',
    cover: uneCover(
      'le-pen-union-nationale',
      "Aquarelle d'une estrade de chef d'orchestre vide, une baguette posée sur le pupitre, face à des chaises de musiciens inoccupées et des partitions, sous une lumière d'automne.",
    ),
  },
  {
    slug: secu115Contre1.slug,
    title: secu115Contre1.title,
    description: secu115Contre1.description,
    date: secu115Contre1.date,
    published: secu115Contre1.date,
    updated: secu115Contre1.updated,
    href: '/analyses/secu-115-contre-1',
    cover: uneCover(
      'secu-115-contre-1',
      "Aquarelle d'un hémicycle presque vide : rangées de sièges rouges inoccupés sous une lumière d'après-midi, quelques feuilles de papier oubliées sur les pupitres.",
    ),
  },
  {
    slug: debordWatts.slug,
    title: debordWatts.title,
    description: debordWatts.description,
    date: debordWatts.date,
    published: debordWatts.date,
    updated: debordWatts.updated,
    href: '/analyses/debord-watts-frigo-sans-courant',
    cover: uneCover(
      'debord-watts-frigo-sans-courant',
      "Aquarelle : au petit matin, une vitrine brisée sur des étagères vides, un carton d'électroménager renversé et un caddie abandonné sur le trottoir, devant un rideau de fer baissé. Aucun personnage.",
    ),
  },
  {
    slug: breveIfop.slug,
    title: breveIfop.title,
    description: breveIfop.description,
    date: breveIfop.date,
    published: breveIfop.date,
    updated: breveIfop.updated,
    href: '/analyses/breve-ifop-post-primaire',
    cover: uneCover(
      'breve-ifop-post-primaire',
      'Illustration à l’encre et à l’aquarelle : un thermomètre sous cloche de verre, quatre socles en bois de hauteurs différentes, une girouette et des feuillets blancs épars sur une table.',
    ),
  },
  {
    slug: feuilletonEp1.slug,
    title: feuilletonEp1.title,
    description: feuilletonEp1.description,
    date: feuilletonEp1.date,
    published: feuilletonEp1.date,
    updated: feuilletonEp1.updated,
    href: '/analyses/feuilleton-salle-attente-episode-1',
    cover: uneCover(
      'feuilleton-salle-attente-episode-1',
      'Illustration à l’encre et à l’aquarelle : une salle d’attente aux chaises vides, une fenêtre ouverte dont le rideau se gonfle sous le vent, une horloge murale et une porte fermée au fond.',
    ),
  },
  {
    slug: primaireDroite.slug,
    title: primaireDroite.title,
    description: primaireDroite.description,
    date: primaireDroite.date,
    published: primaireDroite.date,
    updated: primaireDroite.updated,
    href: '/analyses/primaire-droite-qui-la-veut',
    cover: uneCover(
      'primaire-droite-qui-la-veut',
      'Illustration à l’encre et à l’aquarelle : une urne en bois sur une table, entourée de lettres cachetées à la cire restées fermées, et une chaise vide en retrait.',
    ),
  },  {
    slug: chroniquePrimaire.slug,
    title: chroniquePrimaire.title,
    description: chroniquePrimaire.description,
    date: chroniquePrimaire.date,
    published: chroniquePrimaire.date,
    updated: chroniquePrimaire.updated,
    href: '/analyses/chronique-manusk-primaire-vent-arriere',
    cover: uneCover(
      'chronique-manusk-primaire-vent-arriere',
      'Illustration à l’encre et à l’aquarelle : à gauche, une manche à air gonflée par le vent au-dessus d’un champ ; à droite, une salle d’attente aux chaises vides sous une horloge.',
    ),
  },

  {
    slug: freresMusulmans.slug,
    title: freresMusulmans.title,
    description: freresMusulmans.description,
    date: freresMusulmans.date,
    published: freresMusulmans.date,
    updated: freresMusulmans.updated,
    href: '/analyses/freres-musulmans-strasbourg-a-vote',
    cover: uneCover(
      'freres-musulmans-strasbourg-a-vote',
      'Illustration à l’encre et à l’aquarelle : un hémicycle vide aux sièges bleus, et au centre un pupitre portant une carte d’Europe dépliée, un parchemin roulé non scellé et un tampon sans encre.',
    ),
  },
  {
    slug: lisnardAbonnes.slug,
    title: lisnardAbonnes.title,
    description: lisnardAbonnes.description,
    date: lisnardAbonnes.date,
    published: lisnardAbonnes.date,
    updated: lisnardAbonnes.updated,
    href: '/analyses/lisnard-abonnes-electeurs',
    cover: uneCover(
      'lisnard-abonnes-electeurs',
      'Illustration à l’encre et à l’aquarelle : un tamis à manche bleu retient des cœurs dans sa grille, des croix passent au travers, et trois enveloppes descendent vers une urne.',
    ),
  },
  {
    slug: lyceensSaucissonne.slug,
    title: lyceensSaucissonne.title,
    description: lyceensSaucissonne.description,
    date: lyceensSaucissonne.date,
    published: lyceensSaucissonne.date,
    updated: lyceensSaucissonne.updated,
    href: '/analyses/mouvement-lyceen-revendications-saucissonne',
    cover: uneCover(
      'mouvement-lyceen-revendications-saucissonne',
      'Croquis encre et aquarelle : porte de lycée, banderoles fragmentées et urne transparente au premier plan',
    ),
  },
  {
    slug: dsaQuiDecide.slug,
    title: dsaQuiDecide.title,
    description: dsaQuiDecide.description,
    date: dsaQuiDecide.date,
    published: dsaQuiDecide.date,
    updated: dsaQuiDecide.updated,
    href: '/analyses/dsa-qui-decide',
    cover: uneCover(
      'dsa-qui-decide',
      'Illustration à l’encre et à l’aquarelle : une bulle de parole vide posée au centre d’un carrefour, d’où partent trois chemins. Le premier mène à un écran de téléphone, le deuxième à un bâtiment à colonnes surmonté d’un cercle d’étoiles, le troisième à un marteau de juge posé sur un livre. Tons bleu ardoise, ocre et gris chaud.',
    ),
  },
  {
    slug: visitePape.slug,
    title: visitePape.title,
    description:
      '600 000 inscrits à la messe du 26 septembre 2026 ne sont pas un scrutin. L’enquête sépare le compte de la foule, les annonces des politiques, et le sophisme qui voudrait qu’un grand nombre tranche un débat.',
    date: visitePape.date,
    href: '/analyses/visite-pape-appel-popularite',
    cover: uneCover(
      'visite-pape-appel-popularite',
      'Croquis encre et aquarelle : balance de bois à l’horizontale, foule sans visage dans un plateau, urne de verre vide dans l’autre',
    ),
  },
  {
    slug: aimMarseille.slug,
    title: aimMarseille.title,
    description:
      'Vendredi 25 septembre 2026, huit porte-parole parlent d’IA au Vélodrome. Le mot commun est souveraineté. L’emploi, l’école et les data centers ne se recouvrent plus.',
    date: aimMarseille.updated,
    href: '/analyses/aim-marseille-2026-metiers',
    cover: uneCover(
      'aim-marseille-2026-metiers',
      'Croquis encre et aquarelle : table vide, pupitre d’écolier et levier face à une rangée de serveurs',
    ),
  },
  {
    slug: ecolesJournalisme.slug,
    title: ecolesJournalisme.title,
    description:
      'Aucune enquête ne dit pour qui votent les diplômés des écoles de journalisme. Seize cursus reconnus, et un rappel : un article ne trahit pas son auteur.',
    date: ecolesJournalisme.date,
    href: '/analyses/ecoles-journalisme-pluralite',
    cover: uneCover(
      'ecoles-journalisme-pluralite',
      'Croquis encre et aquarelle : porte d’école, hémicycle de bancs presque vides et urne transparente',
    ),
  },
  {
    slug: trumpIa.slug,
    title: trumpIa.title,
    description:
      'Le 14 septembre 2026, Trump confie les garde-fous de l\'IA au seul président et vise Anthropic. Qui doit tenir le frein : une personne ou une règle ?',
    date: trumpIa.updated,
    published: trumpIa.date,
    updated: trumpIa.updated,
    href: '/analyses/trump-ia-guardrails-anthropic',
    cover: uneCover(
      'trump-ia-guardrails-anthropic',
      'Croquis encre et aquarelle : frein de locomotive et circuit de puces, une main seule sur le levier',
    ),
  },
  {
    slug: lfiBfmtv.slug,
    title: lfiBfmtv.title,
    description:
      'En septembre 2026, LFI suspend sa présence sur BFMTV, puis pose ses conditions pour revenir. Deux récits, et ce que ce bras de fer fait au pluralisme.',
    date: lfiBfmtv.date,
    href: '/analyses/lfi-bfmtv-exigence-pluralisme',
    cover: uneCover(
      'lfi-bfmtv-exigence-pluralisme',
      'Illustration à l’encre et à l’aquarelle : un plateau de télévision vide sous trois projecteurs, une chaise vide et un micro sur pied face à une urne transparente.',
    ),
  },
  {
    slug: ukraineEnergie.slug,
    title: ukraineEnergie.title,
    description:
      'Europe, Algérie, Russie : le triangle de l\'énergie depuis la guerre en Ukraine. Cinq scénarios à un ou trois ans, présentés comme des hypothèses.',
    date: ukraineEnergie.date,
    published: ukraineEnergie.date,
    updated: ukraineEnergie.updated,
    href: '/analyses/ukraine-energie-triangle-europe-algerie-russie',
    cover: uneCover(
      'ukraine-energie-triangle-europe-algerie-russie',
      'Illustration à l’encre et à l’aquarelle : trois vannes reliées par des gazoducs en triangle sur une carte esquissée, l’une entravée par une chaîne, un manomètre au milieu.',
    ),
  },
  {
    slug: 'presidentielle-distorsion',
    title: 'Présidentielle — distorsion 1er / 2nd tour',
    description:
      'Comment le passage au duel binaire efface la pluralité du premier tour — 2017, 2022 et mécanismes communs.',
    date: '2026-06-27',
    href: '/analyses/presidentielle-distorsion',
    cover: uneCover(
      'presidentielle-distorsion',
      'Croquis encre et aquarelle : un citoyen brise une flèche à double sens à côté d’une urne transparente',
    ),
  },
  {
    slug: 'presidentielle-2022-legislatives',
    title: 'Présidentielle 2022 → législatives',
    description:
      'Sondages et 1er tour présidentiel 2022 comparés aux législatives de juin (participation, blocs, 577 sièges). Données officielles.',
    date: '2026-07-16',
    href: '/analyses/presidentielle-2022-legislatives',
    cover: uneCover(
      'presidentielle-2022-legislatives',
      'Croquis encre et aquarelle : rédaction open data autour d’une table de cartes et de graphiques',
    ),
  },
  {
    slug: 'legislatives-2024-desistements',
    title: 'Législatives 2024 — désistements',
    description:
      '306 triangulaires potentielles → 89 après 215 désistements officiels. Impact sur la représentation au second tour.',
    date: '2024-07-07',
    href: '/analyses/legislatives-2024-desistements',
    cover: uneCover(
      'legislatives-2024-desistements',
      'Croquis encre et aquarelle : trois chaises de tribune, l’une est repliée et mise de côté près d’une urne',
    ),
  },
  {
    slug: 'assemblee-sujets',
    title: 'Assemblée des sujets de campagne',
    description:
      'Sur sept jours de presse, quels sujets dominent et quels candidats y sont le plus associés. On mesure la place dans la presse, pas les intentions de vote.',
    date: '2026-09-26',
    href: '/analyses/assemblee-sujets',
    cover: uneCover(
      'assemblee-sujets',
      'Croquis encre et aquarelle : journaux pliés et cartes de sujets vierges sur une table de rédaction',
    ),
  },
  {
    slug: 'assemblee-premier-tour',
    title: 'L\'Assemblée du Premier Tour 2027',
    description:
      'Projections et hémicycle interactif des 577 sièges basés sur le 1er tour. Priorité 2027 : scénarios sondages + programmes candidats.',
    date: '2026-07-08',
    href: '/analyses/assemblee-premier-tour',
    cover: uneCover(
      'assemblee-premier-tour',
      'Croquis encre et aquarelle : hémicycle de bancs garnis de bulletins colorés, urne au centre',
    ),
  },
  {
    slug: 'assemblee-premier-tour-mecanismes',
    title: 'Mécanismes pour une Assemblée du Premier Tour',
    description:
      'Résumé accessible : idée d’intégrer la pluralité du premier tour à l’Assemblée. Options détaillées (abaisser seuils, sièges proportionnels 5-25%, systèmes mixtes majoritaire+proportionnel, meilleurs perdants), avantages et limites pour refléter les votes T1 sans déstabiliser la gouvernance. Propositions graduelles : minimal (Code électoral), moyen (25% proportionnel), ambitieux (constitutionnel). Liens vers outils existants (hémicycle hybride, simulateur). Sources du rapport institutionnel. Pédagogique, factuel, neutre.',
    date: '2026-07-10',
    href: '/analyses/assemblee-premier-tour-mecanismes',
    cover: uneCover(
      'assemblee-premier-tour-mecanismes',
      'Croquis encre et aquarelle : urne reliée par des leviers de bois à une rangée de sièges vides',
    ),
  },
  {
    slug: 'gouvernance-an1t-droit',
    title: 'Droit électoral, AN1T et gouvernance non bloquée',
    description:
      'Une Assemblée élue en un seul tour, ou avec une dose de proportionnelle : ce que le droit permet, et les leçons de 2017, 2022 et 2024.',
    date: '2026-07-17',
    href: '/analyses/gouvernance-an1t-droit',
    cover: uneCover(
      'gouvernance-an1t-droit',
      'Croquis encre et aquarelle : bureau juridique, livre ouvert, balance et urne transparente',
    ),
  },
  {
    slug: 'alerte-citoyenne',
    title: 'Alerte citoyenne — débat public',
    description:
      'Les textes français et européens qui encadrent la liberté d\'expression et le débat politique avant 2027, présentés un par un avec leurs sources.',
    date: '2026-07-16',
    href: '/analyses/alerte-citoyenne',
    cover: uneCover(
      'alerte-citoyenne',
      'Croquis encre et aquarelle : place publique, pupitre vide, citoyens et oiseau en vol',
    ),
  },
  {
    slug: 'temps-parole-equite',
    title: 'Temps de parole — équité d’exposition',
    description:
      'Indices d’équité du temps de parole (données ouvertes Arcom) vs étalon — sur/sous-exposition documentée, pas de prédiction.',
    date: '2026-07-26',
    href: '/analyses/temps-parole-equite',
    cover: uneCover(
      'temps-parole-equite',
      'Croquis encre et aquarelle : balance à plateaux égaux surmontée d’une urne transparente',
    ),
  },
  {
    slug: 'presidentielle-2027-preparation',
    title: 'Présidentielle 2027 — préparation',
    description:
      '1er tour le 11 avril 2027 et 2nd tour le 25 avril 2027, dates annoncées par l’Élysée le 23/12/2026. Veille factuelle et feuille de route en données ouvertes — sans prédiction ni sondage.',
    date: '2026-07-02',
    href: '/analyses/presidentielle-2027-preparation',
    cover: uneCover(
      'presidentielle-2027-preparation',
      'Croquis encre et aquarelle : urne transparente au ruban tricolore et miroir reflétant une foule diverse',
    ),
    preparation: true,
  },
  {
    slug: 'declarations-x-candidats',
    title: 'Déclarations X des candidats',
    description:
      'Fil chronologique des posts publics des comptes X officiels (personnalités 2027) — pas de classement.',
    date: '2026-07-17',
    href: '/analyses/declarations-x-candidats',
    cover: uneCover(
      'declarations-x-candidats',
      'Croquis encre et aquarelle : corde à linge de cartes et d’enveloppes blanches, plume sur la table',
    ),
  },
  {
    slug: 'programmes',
    title: 'Programmes électoraux',
    description:
      'Mesures phares, tableau différentiel et chiffrages sourcés — 2017, 2022 et veille 2027.',
    date: '2026-07-02',
    href: '/analyses/programmes',
    cover: uneCover(
      'programmes',
      'Croquis encre et aquarelle : livrets ouverts et brochures sur une table de café',
    ),
  },
  {
    slug: 'programmes-comparateur',
    title: 'Comparateur de programmes',
    description:
      'Tableau différentiel inter-candidats, évolution 2017→2022 et chiffrages Institut Montaigne / LMDPT.',
    date: '2026-07-02',
    href: '/analyses/programmes-comparateur',
    cover: uneCover(
      'programmes-comparateur',
      'Croquis encre et aquarelle : deux livrets ouverts comparés à la loupe',
    ),
  },
];

export function getAnalysis(slug: string): AnalysisSummary | undefined {
  return ANALYSIS_CATALOG.find((a) => a.slug === slug);
}
