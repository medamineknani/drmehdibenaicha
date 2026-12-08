import type { LegalDocument } from "./types";

export const legalNotice: LegalDocument = {
  title: "Mentions légales",
  updated: "Dernière mise à jour : décembre 2026",
  intro:
    "Les présentes mentions légales décrivent l'éditeur, l'hébergeur et les conditions d'utilisation du site. Elles s'appliquent à toutes les pages accessibles depuis ce site.",
  sections: [
    {
      title: "Éditeur du site",
      body: "Le site est édité par le Dr Mehdi Ben Aicha, chirurgien esthétique et chirurgien maxillo-facial et reconstructeur, exerçant au 2ème étage, Bureau N° 2.3, Complexe bureautique EZZAHRA, Avenue du Combattant Suprême (Route de Kairouan), 5000 Monastir, Tunisie. Contact : contact@drbenaicha.com.",
    },
    {
      title: "Directeur de la publication",
      body: "Le directeur de la publication est le Dr Mehdi Ben Aicha. Toute demande relative au contenu éditorial peut être adressée par courriel à l'adresse ci-dessus.",
    },
    {
      title: "Hébergement",
      body: "Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133 Covina, CA 91723, États-Unis.",
    },
    {
      title: "Propriété intellectuelle",
      body: "L'ensemble des contenus présents sur ce site — textes, illustrations, photographies, schémas et logos — est protégé par le droit de la propriété intellectuelle. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable, hors exceptions prévues par la loi.",
    },
    {
      title: "Portée médicale et absence de représentation médicale",
      body: "Les informations publiées sur ce site ont une vocation pédagogique et documentaire. Elles ne constituent pas un avis médical personnalisé, ne créent aucune relation médecin-patient et ne peuvent se substituer à une consultation. Les décisions cliniques sont prises lors de la consultation, après examen du patient.",
    },
    {
      title: "Liens vers des sites externes",
      body: "Ce site peut contenir des liens vers des sites tiers. L'éditeur n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou à l'utilisation des données qui y sont transmises.",
    },
    {
      title: "Droit applicable",
      body: "Les présentes mentions légales sont régies par le droit tunisien. En cas de litige, les tribunaux de Monastir sont seuls compétents.",
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  title: "Politique de confidentialité",
  updated: "Dernière mise à jour : décembre 2026",
  intro:
    "Cette politique explique quelles informations sont collectées, pourquoi, combien de temps elles sont conservées et quels sont vos droits.",
  sections: [
    {
      title: "Responsable du traitement",
      body: "Le responsable du traitement est le Dr Mehdi Ben Aicha, dont les coordonnées figurent dans les mentions légales. Il peut être contacté pour toute question relative à vos données personnelles.",
    },
    {
      title: "Données collectées",
      body: "Seules les informations que vous saisissez volontairement dans le formulaire de contact sont collectées : nom et prénom, adresse électronique, numéro de téléphone, objet et contenu du message. Aucune donnée relative à votre santé n'est demandée par ce formulaire.",
    },
    {
      title: "Finalités et base légale",
      body: "Ces informations servent uniquement à traiter votre demande de rendez-vous ou à répondre à votre question. Elles sont conservées le temps nécessaire au traitement de la demande, puis supprimées.",
    },
    {
      title: "Destinataires",
      body: "Vos données ne sont ni vendues, ni louées, ni cédées à des tiers à des fins commerciales. Elles peuvent être traitées par le prestataire technique qui assure l'acheminement du courriel, soumis au secret professionnel.",
    },
    {
      title: "Vos droits",
      body: "Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données. Ces droits s'exercent par simple courriel ou par courrier au cabinet, accompagné d'un justificatif d'identité.",
    },
    {
      title: "Cookies",
      body: "Ce site ne dépose aucun cookie publicitaire ni traceur tiers. Seules des données techniques strictement nécessaires au fonctionnement et à la sécurité du site peuvent être traitées.",
    },
    {
      title: "Conservation et sécurité",
      body: "Les données sont conservées de manière limitée dans le temps et protégées par les mesures techniques appropriées. Aucune transmission de données à des tiers à des fins commerciales n'est effectuée.",
    },
  ],
};
