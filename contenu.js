/* ==========================================================================
   ★ CONTENU DE L’INVITATION : date, lieu, photos ★
   (les clés Supabase restent dans config.js, ne les mettez pas ici)
   ========================================================================== */
Object.assign(CONFIG, {
  // DATE DU MARIAGE (format AAAA-MM-JJTHH:MM:SS) : sert au compte à rebours.
  WEDDING_DATE: '2026-12-13T00:00:00',
  // Texte affiché sous le compte à rebours
  WEDDING_DATE_LABEL: 'Save the Date : 13 Décembre',

  // PROGRAMME : 'time' est facultatif (laissez '' pour ne pas l’afficher).
  // 'address' sert uniquement au bouton « Ouvrir dans Google Maps ».
  EVENTS: [
    { time: '', title: 'Mariage coutumier', place: 'Avenue Bulungu · Commune de Lingwala',
      detail: 'Référence : Mushi Isipa · Numéro 206', address: 'Avenue Bulungu 206, Lingwala, Kinshasa' }
  ],

  // PHOTOS : elles sont intégrées dans le fichier images.js (IMAGES.m1, m2, m3).
  // Pour utiliser une autre photo, remplacez par son lien, ex: 'https://.../photo.jpg'
  HERO_PHOTO: IMAGES.m3,                                  // photo en fond de l’accueil (noms + compte à rebours)
  PHOTOS: [IMAGES.m1, IMAGES.m2, IMAGES.m3]               // « Nos moments spéciaux »
});
