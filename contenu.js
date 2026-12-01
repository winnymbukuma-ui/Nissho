/* ==========================================================================
   ★ CONTENU DE L’INVITATION — date, lieu, photos ★
   (les clés Supabase restent dans config.js, ne pas les mettre ici)
   ========================================================================== */
Object.assign(CONFIG, {
  // DATE : format AAAA-MM-JJTHH:MM:SS (changez l’heure si besoin) + texte sous le compte à rebours
  WEDDING_DATE: '2026-12-13T20:00:00',
  WEDDING_DATE_LABEL: 'Save the Date : 13 Décembre',
  START_LABEL: 'Début : 18h00',                // affiché sous le Save the Date

  // PROGRAMME : 'time' peut rester vide ('') ou être ex. '10:00'. L’adresse sert au bouton Google Maps.
  EVENTS: [
    { time: '', title: 'Mariage coutumier',
      place: 'Avenue Bulungu, Numéro : 206, Commune de Lingwala',
      detail: 'Référence : Mushi Isipa',
      address: 'Avenue Bulungu, Lingwala, Kinshasa' }
  ],

  // PHOTOS (intégrées dans images.js)
  HERO_PHOTO: IMAGES.m3,                       // fond de l’accueil (nom + compte à rebours)
  MOMENTS_BG: IMAGES.m3,                       // fond flouté de « Nos moments spéciaux »
  PHOTOS: [IMAGES.m1, IMAGES.m3],              // polaroïds de « Nos moments spéciaux »

  // THÈME (planisphère beige) : fond de l’enveloppe et de la section du message
  // Placez theme.jpg dans le même dossier que index.html (ou remplacez par IMAGES.theme)
  MSG_BG: 'theme.jpg'
});
