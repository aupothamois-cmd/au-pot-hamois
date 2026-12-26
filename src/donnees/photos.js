// Va chercher les photos dans src/photos/. Une photo déposée dans un dossier apparaît toute seule.

const tout = import.meta.glob('../photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

export function photo(chemin) {
  const image = tout[`../photos/${chemin}`];
  if (!image) throw new Error(`Photo introuvable : src/photos/${chemin}`);
  return image;
}

const numerotee = (nom) => /^\d{3}\.\w+$/.test(nom);

// Les nouvelles photos (nom libre) d'abord, puis les photos numérotées 001, 002, 003…
export function galerie(dossier) {
  const debut = `../photos/${dossier}/`;
  return Object.keys(tout)
    .filter((chemin) => chemin.startsWith(debut))
    .map((chemin) => ({ nom: chemin.slice(debut.length), image: tout[chemin] }))
    .sort((a, b) => {
      const na = numerotee(a.nom);
      const nb = numerotee(b.nom);
      if (na !== nb) return na ? 1 : -1;
      return na ? a.nom.localeCompare(b.nom) : b.nom.localeCompare(a.nom);
    });
}
