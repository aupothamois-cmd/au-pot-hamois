// À lancer avant d'enregistrer de nouvelles photos : npm run photos
// Réduit les photos trop grandes et retire leurs données cachées, dont la position GPS.
import { readdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const dossier = path.resolve(import.meta.dirname, '../src/photos');
const fichiers = await readdir(dossier, { recursive: true, withFileTypes: true });
let changees = 0;

for (const f of fichiers) {
  if (!f.isFile() || f.name.startsWith('.')) continue;
  const chemin = path.join(f.parentPath, f.name);
  if (!/\.(jpe?g|png|webp)$/i.test(f.name)) {
    console.log(`Format non reconnu, à convertir en JPG : ${path.relative(dossier, chemin)}`);
    process.exitCode = 1;
    continue;
  }
  const source = await readFile(chemin);
  const infos = await sharp(source).metadata();
  const tropGrande = Math.max(infos.width, infos.height) > 1600;
  if (!tropGrande && !infos.exif && !infos.xmp && !infos.iptc) continue;

  const image = sharp(source).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).keepIccProfile();
  const propre =
    infos.format === 'jpeg' ? image.jpeg({ quality: 82, progressive: true }) : infos.format === 'png' ? image.png() : image.webp({ quality: 88 });
  await writeFile(`${chemin}.tmp`, await propre.toBuffer());
  await rename(`${chemin}.tmp`, chemin);
  changees += 1;
  console.log(`Préparée : ${path.relative(dossier, chemin)}`);
}
console.log(`${changees} photo(s) préparée(s).`);
