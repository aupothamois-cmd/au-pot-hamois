// Tout ce qui change de temps en temps est ici : dates, durées, tarifs, horaires, adresse.
// Modifier le texte entre les apostrophes, enregistrer, et tout le site se met à jour.
// Tant qu'une information n'est pas connue, laisser [à compléter]. Ne jamais inventer.

export const ateliers = {
  jours: 'Lundi, mercredi, vendredi, et samedi sur demande',
  duree: '4 h',
  groupe: '4 à 5 personnes par séance',
  public: 'Adultes, enfants, débutants',

  // Résumé affiché sur l'accueil.
  tarif: '35 € la séance de création, plus votre pièce au poids : 17 € le kilo',

  // Grille affichée sur la page Ateliers. Une ligne par tarif, par exemple :
  // { quoi: 'Séance de création', prix: '00 €' },
  tarifs: [
    { quoi: 'Séance de création', prix: '35 €' },
    { quoi: 'Séance d’émaillage, si vous revenez', prix: '25 €' },
    { quoi: 'Votre pièce, au poids', prix: '17 € le kilo' },
    { quoi: 'Émaillage au trempage, fait par Fabienne', prix: '5 € la pièce' },
    { quoi: 'Émaillage au pinceau, fait par Fabienne', prix: '10 € la pièce' },
  ],
  precisionTarifs: 'Votre pièce est pesée. Le prix au kilo comprend la terre, les 2 cuissons et l’émail. Même prix pour les enfants.',
};

export const contact = {
  telephone: '06 63 27 51 47',
  telephoneLien: '+33663275147',
  mail: 'aupothamois@gmail.com',
  rue: '21 rue de Guerting',
  ville: '57880 Ham-sous-Varsberg',
  jours: 'Lundi, mercredi et vendredi',
  heures: '14 h à 18 h',
  samedi: 'Samedi sur demande',
  // Les mêmes jours, en code, pour Google : Mo Tu We Th Fr Sa Su.
  horairesGoogle: 'Mo,We,Fr 14:00-18:00',
  facebook: 'https://www.facebook.com/aupothamois',
  instagram: 'https://www.instagram.com/aupothamois/',
};

// Mentions légales. Statut et SIRET : ceux du répertoire officiel des entreprises.
export const legal = {
  nom: 'Fabienne Comisso',
  statut: 'Entrepreneur individuel (EI)',
  siret: '843 302 480 00010',
  // Combien de temps Fabienne garde les mails reçus par le formulaire, par exemple 'un an au plus après le dernier message'.
  conservation: '[durée à compléter]',
};
