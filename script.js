const images = ["lug.jpeg", "project1.jpeg"];
let index = 0;

document.addEventListener("DOMContentLoaded", () => {
  const photo = document.getElementById("photo");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  function show(i) {
    index = (i + images.length) % images.length;
    photo.src = images[index];
  }

  photo.onerror = () => console.log("Image not found: " + photo.src);

  photo.addEventListener("click", () => show(index + 1));
  nextBtn.addEventListener("click", () => show(index + 1));
  prevBtn.addEventListener("click", () => show(index - 1));
});