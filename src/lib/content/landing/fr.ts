/**
 * /fr: French, for small and medium businesses. French puts a space before
 * ":" and "?"; `nb` turns it into a non-breaking one so it never starts a line.
 */

import type { LocalizedLanding } from "./types";

const nb = (s: string) => s.replace(/ ([:?!])/g, "\u00a0$1");

export const fr: LocalizedLanding = {
  code: "fr",
  path: "/fr",
  ogLocale: "fr_FR",
  crumb: "Français",
  title: "Création de site internet et chatbot IA pour PME",
  description: nb(
    "Agence web au Népal : sites internet multilingues, applications et chatbots IA pour les PME. Premier échange de 30 minutes gratuit, devis fixe par écrit.",
  ),
  h1: "Création de sites internet et de chatbots IA pour les PME",
  lead: "Nous créons des sites internet, des applications et des chatbots IA depuis le Népal. Vous échangez directement avec les personnes qui réalisent votre projet, et vous recevez un devis fixe par écrit avant le démarrage.",
  languageNote: nb(
    "Pour l'instant, nous travaillons en anglais : les appels, les messages et les devis sont dans cette langue.",
  ),
  whatsappText: "Hi Shasvada, I found your French page and I'd like to talk about a project.",
  updated: "2026-12-25",
  buttons: { book: "Réserver un appel gratuit de 30 minutes", whatsapp: "Nous écrire sur WhatsApp" },
  services: {
    heading: "Ce que vous pouvez nous confier",
    items: [
      {
        title: "Site vitrine ou boutique en ligne",
        desc: "Rapide sur mobile, clair et conçu pour être bien lu par Google.",
      },
      {
        title: "Chatbot IA",
        desc: "Il répond aux questions courantes à partir de vos propres informations, note la demande du client et la transmet à votre équipe.",
      },
      { title: "Site multilingue", desc: "Un seul site, plusieurs langues, pour vos clients étrangers." },
      {
        title: "Réservation et billetterie",
        desc: "Réservations en ligne, vente de billets et paiement avec Stripe.",
      },
      { title: "Application mobile", desc: "Android et iPhone, avec une maquette cliquable avant le développement." },
      {
        title: "Hébergement et maintenance",
        desc: "Sauvegardes, sécurité et modifications après la mise en ligne.",
      },
    ],
  },
  worries: {
    heading: "Travailler avec une agence web offshore, concrètement",
    items: [
      { title: "Votre interlocuteur", desc: "Vous parlez aux personnes qui font le travail." },
      {
        title: "Votre budget",
        desc: "Le devis précise le plan, le calendrier et le prix. Rien n'est facturé avant votre accord.",
      },
      {
        title: "Le décalage horaire",
        desc: "Votre matinée correspond à notre après-midi. En hiver, quand il est 9\u00a0h\u00a015 à Paris, il est 14\u00a0h à Bhaktapur.",
      },
    ],
  },
  work: {
    heading: "Nos réalisations",
    items: [
      {
        slug: "trekavdnepal",
        title: "Trekavdnepal, Katmandou",
        desc: "Un site en huit langues, dont le français, pour une agence de trekking. Un questionnaire de trois questions propose un itinéraire, et un assistant IA passe le relais à l'équipe.",
      },
      {
        slug: "flyoura",
        desc: "Un site de réservation de vols qui compare les tarifs et affiche les conditions avant la réservation.",
      },
      {
        slug: "whats-happening-australia",
        desc: "Une plateforme d'événements avec réservation, billetterie et contrôle des billets par QR code.",
      },
    ],
    readMore: "Voir le projet (en anglais)",
    seeAll: "Voir toutes les réalisations (en anglais)",
  },
  process: {
    heading: "Comment se déroule un projet",
    steps: [
      { title: "Échange", desc: "Un appel gratuit de 30 minutes sur votre activité et vos besoins." },
      { title: "Proposition", desc: "Vous voyez le plan, les écrans, le calendrier et le prix avant le démarrage." },
      { title: "Réalisation", desc: "Nous vous tenons au courant de l'avancement." },
      {
        title: "Mise en ligne et suivi",
        desc: "Nous mettons le site en ligne, l'hébergeons et continuons à l'améliorer.",
      },
    ],
  },
  faqs: {
    heading: "Questions fréquentes",
    items: [
      {
        q: nb("Combien coûte un site internet ou un chatbot ?"),
        a: "Cela dépend de vos besoins. Après l'appel gratuit, vous recevez un devis fixe par écrit, avec le plan et le calendrier.",
      },
      {
        q: nb("Travaillez-vous en français ?"),
        a: "Pas encore. Les appels, les messages et les devis sont en anglais.",
      },
      {
        q: nb("Le chatbot peut-il se tromper ?"),
        a: "Nous le limitons à vos propres contenus. Il précise qu'une personne confirme les points importants et transmet à votre équipe les questions auxquelles il ne sait pas répondre.",
      },
      {
        q: nb("Pouvez-vous reprendre un site existant ?"),
        a: "En général, oui. Nous l'examinons d'abord et vous indiquons ce qu'il faut corriger.",
      },
    ],
  },
  closing: {
    heading: "Parlez-nous de votre projet",
    text: "Réservez un appel gratuit de 30 minutes. Vous recevrez ensuite un devis fixe par écrit.",
  },
  ui: {
    home: "Accueil",
    services: "Services (en anglais)",
    work: "Réalisations (en anglais)",
    contact: "Contact",
    bookShort: "Réserver un appel gratuit",
    menu: "Menu",
    close: "Fermer",
    languages: "Langue",
    mainNav: "Navigation principale",
    updated: "Mis à jour",
    tagline: "IA, logiciels, design et marketing depuis Bhaktapur, dans la vallée de Katmandou, au Népal.",
    form: {
      heading: "Envoyez-nous un message",
      name: "Votre nom",
      contact: "E-mail ou numéro WhatsApp",
      business: "Nom de l'entreprise (facultatif)",
      message: nb("De quoi avez-vous besoin ?"),
      send: "Envoyer",
      sending: "Envoi en cours…",
      whatsapp: "Nous écrire sur WhatsApp",
      needName: "Veuillez indiquer votre nom.",
      needContact: "Veuillez indiquer un e-mail ou un numéro WhatsApp.",
      needMessage: "Veuillez décrire votre besoin.",
      consent: "En envoyant ce message, vous acceptez que nous utilisions ces informations pour vous répondre.",
      privacy: "Politique de confidentialité (en anglais)",
      sent: "Merci. Nous vous répondrons en anglais, en général sous un jour ouvré.",
      failed: "Votre message n'a pas pu être envoyé. Écrivez-nous sur WhatsApp.",
    },
  },
};
