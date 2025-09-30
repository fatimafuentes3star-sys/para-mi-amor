const ramo = document.getElementById("ramo");

// Usando imágenes locales en la carpeta /img
const autos = [
    "img/descarga (1).jpg",
    "img/descarga (2).jpg",
    "img/descarga (3).jpg",
    "img/descarga (4).jpg",
    "img/descarga (5).jpg",
    "img/descarga (3).jpg",
    "img/descarga (7).jpg",
    "img/descarga (8).jpg",
    "img/descarga (3).jpg"
];

const totalAutos = autos.length;
const centroX = 200;
const centroY = 200;
const radio = 180;

autos.forEach((src, index) => {
    const angle = (index / totalAutos) * 2 * Math.PI;
    const x = centroX + Math.cos(angle) * radio - 40;
    const y = centroY + Math.sin(angle) * radio - 40;

    const img = document.createElement("img");
    img.src = src;
    img.className = "auto";
    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
    ramo.appendChild(img);
});




