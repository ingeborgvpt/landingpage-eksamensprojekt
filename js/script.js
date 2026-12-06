"use strict";
//ARRAY MED PRODUKTINFOMATION
const luminaVariants = [
    {
        id: "rose",
        name: "Dusty Rose",
        color: "#D8A0A0",
        price: 1499
    },
    {
        id: "sagegreen",
        name: "Sage Green",
        color: "#8A987C",
        price: 1499
    },
    {
        id: "moonlight",
        name: "Moonlight White",
        color: "#F2EEE5",
        price: 1499
    },
    {
        id: "lavender",
        name: "Lavender Mist",
        color: "#C8BDD5",
        price: 1499
    }
];
//PRODUKT FARVSE- og INFORMATIONS SKIFT
const colorButtons = document.querySelectorAll(".colors button"); // finde mine produktfarve-knappe
const mainImage = document.querySelector(".product-image img"); // finder mit hoved-billede
const productImages = document.querySelectorAll(".thumbnails img"); // finde mine mindre billeder
const imageTypes = ["front", "ambient", "above", "totebag", "package"]; //et array med de billedetyper jeg har til produkbillederne (står i samme rækkefølge som mit html)
const productColor = document.getElementById("product-color"); //finder produktets farvenavn (et span id)

colorButtons.forEach(function(button) { //for each gennemgår alle farveknapperne
    button.addEventListener("click", function() { //tilføjer, at noget sker når der klikkes (event)

        colorButtons.forEach(function(color) { 
            color.classList.remove("active"); //fjerner style-delen "active" på alle mine knapper
        });

        button.classList.add("active"); //tilføjer style-delen "active" på dén knap der er klikket på
        
        const selectedColor = button.id; //den henter id'en fra den valgte produktfarve-knap
        const selectedVariant = luminaVariants.find(function(variant) {
            return variant.id === selectedColor;
        }); //finder den produktvariant i mit objektarray, der matcher den valgte farves ID
        productColor.textContent = selectedVariant.name.toUpperCase(); //ændrer navnet i HTML med caps lock ud fra objektarrayet
        mainImage.src = `img/front-${selectedColor}.png`; //ændre billedestien via src, § indsat for at den vælger farven (som const foreskriver)

        productImages.forEach(function(image, index) { // gennemgår alle små produktbilleder
            image.src = `img/${imageTypes[index]}-${selectedColor}.png`; //ændrer billedestien ud fra mit array med billedetyper og så den valgte farve
        });

    });%
});

//STORT MOTIV SKIFT
productImages.forEach(function(image) {
    image.addEventListener("click", function() {
        mainImage.src = image.src;
    });
});

//BRIGHTNESS RANGE SLIDER (udarbedet i W3 schools og indsat)
// Henter slideren og elementet, der viser procentværdien
  const slider = document.getElementById("brightnessRange");
  const output = document.getElementById("demo");

  // Funktion, der opdaterer sliderens værdi og baggrundsfarve
  function updateSlider() {

    // Henter sliderens aktuelle værdi
    const value = slider.value;

    // Opdaterer den viste procentværdi i HTML
    output.innerHTML = value;

    // Tilpasser baggrundsfarven til sliderens aktuelle værdi
    slider.style.background = `linear-gradient(
      to right,
      #A6907B 0%,
      #A6907B ${value}%,
      #EDE7E0 ${value}%,
      #EDE7E0 100%
    )`;
  }

  // Kalder funktionen, hver gang brugeren ændrer sliderens værdi
  slider.oninput = updateSlider;

  // Kalder funktionen, når siden indlæses
  updateSlider();