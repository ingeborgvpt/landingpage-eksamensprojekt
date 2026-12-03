"use strict;"
//PRODUKT FARVSKIFT
const colorButtons = document.querySelectorAll(".colors button");

colorButtons.forEach(function(button) { //for each gennemgår alle farveknapperne
    button.addEventListener("click", function() { //tilføjer, at noget sker når der klikkes (event)

        colorButtons.forEach(function(color) { 
            color.classList.remove("active"); //fjerner style-delen "active" på alle mine knapper
        });

        button.classList.add("active"); //tilføjer style-delen "active" på dén knap der er klikket på

    });
});
//BRIGHTNESS RANGE SLIDER
