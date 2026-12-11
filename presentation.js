// Écrire le tableau, l’index, la fonction et les événements ici.
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const images = ["img_carousel/Gemini_Generated_Image_i6lo8qi6lo8qi6lo.jpeg", "img_carousel/Gemini_Generated_Image_i6lo8qi6lo8qi6lo(1).jpeg", "img_carousel/Gemini_Generated_Image_i6lo8qi6lo8qi6lo(2).jpeg", "img_carousel/Gemini_Generated_Image_i6lo8qi6lo8qi6lo(3).jpeg", "img_carousel/Gemini_Generated_Image_i6lo8qi6lo8qi6lo(4).jpeg"];
const descriptions = ["Montagne", "Mer", "Forêt"];
const photo = document.querySelector("#photo");

const bouton = document.querySelector("#theme");
bouton.addEventListener("click", () => document.body.classList.toggle("dark"));

let index = 0;
photo.src = images[1];
photo.alt = descriptions[1];
function afficherImage() {
    photo.src = images[index];
    photo.alt = descriptions[index];
}
while (true) {
    await sleep(2000);
    index++;
    if (index >= images.length) { index = 0; }
    afficherImage();
}
