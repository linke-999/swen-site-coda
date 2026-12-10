// Écrire le tableau, l’index, la fonction et les événements ici.
const images = ["photo1.svg", "photo2.svg", "photo3.svg"];
const descriptions = ["Montagne", "Mer", "Forêt"];
const photo = document.querySelector("#photo");
const suivant = document.querySelector("#suivant");
const precedent = document.querySelector("#precedent");
photo.src = images[1];
photo.alt = descriptions[1];
function afficherImage() {
  photo.src = images[index];
  photo.alt = descriptions[index];
}
suivant.addEventListener("click", () => {
  index++;
  if (index >= images.length) { index = 0; }
  afficherImage();
});
precedent.addEventListener("click", () => {
  index--;
  if (index < 0) { index = images.length - 1; }
  afficherImage();
});
