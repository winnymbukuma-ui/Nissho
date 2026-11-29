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

  // PHOTOS : mettez vos fichiers dans le dossier « photos » du site et gardez ces noms (ou changez-les ici)
  HERO_PHOTO: 'photos/fond.jpg',                       // photo en fond de l’accueil (noms + compte à rebours)
  PHOTOS: ['photos/moment-1.jpeg', 'photos/moment-2.jpeg', 'photos/moment-3.jpeg']   // « Nos moments spéciaux »
});
