// Chargé de façon bloquante dans <head> : active les animations d'ouverture avant le premier rendu,
// pour éviter que le contenu n'apparaisse puis ne s'anime. Sans JavaScript, la page s'affiche directement.
document.documentElement.classList.add('js-motion');
