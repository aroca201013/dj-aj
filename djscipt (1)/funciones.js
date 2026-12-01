



let cancion1 = new Audio("./audio (1)/Himno de España.mp3");
let cancion2 = new Audio("./audio (1)/🎺_Marcha_LA_ESPERANZA_DE_MARIA_._Agrupación_Musical_Virgen_de_los_Reyes._(Audio_remasterizado).wav");
let cancion3 = new Audio("./audio (1)/Suspiros de España..mp3");

// Escriba aquí la ruta o el enlace del cuarto audio.
const rutaCancion4 = "./audio (1)/Que Viva España ｜ Manolo Escobar ｜ Lyrics + English Translation.mp3";
const cancion4 = rutaCancion4 ? new Audio(rutaCancion4) : null;

// REPRODUCIR CANCION 1

document.getElementById("uno").addEventListener("click", function() {
    cancion1.play();
});

// DETENER CANCION 1

document.getElementById("stop1").addEventListener("click", function() {
    cancion1.pause();
    cancion1.currentTime = 0;
});

// REPRODUCIR CANCION 2

document.getElementById("dos").addEventListener("click", function() {
    cancion2.play();
});

// DETENER CANCION 2

document.getElementById("stop2").addEventListener("click", function() {
    cancion2.pause();
    cancion2.currentTime = 0;
});

// REPRODUCIR CANCION 3

document.getElementById("tres").addEventListener("click", function() {
    cancion3.play();
});

// DETENER CANCION 3

document.getElementById("stop3").addEventListener("click", function() {
    cancion3.pause();
    cancion3.currentTime = 0;
});

// REPRODUCIR CANCION 4

document.getElementById("cuatro").addEventListener("click", function() {
    if (cancion4) {
        cancion4.play();
    }
});

// DETENER CANCION 4

document.getElementById("stop4").addEventListener("click", function() {
    if (cancion4) {
        cancion4.pause();
        cancion4.currentTime = 0;
    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="a"){ let so = new Audio("./audio (1)/fronbondi_skegs-drum-huge-cinematic-tom-hit-283585.mp3");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="s"){ let so = new Audio("./audio (1)/u_3dewzaifiw-tarararara-301609 (3).mp3");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="d"){ let so = new Audio("./audio (1)/dayznyanlinnhtet-epic-classical-strings-short-563872.mp3");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="f"){ let so = new Audio("./audio (1)/daydream0864-night-club-music-196359.mp3");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="g"){ let so = new Audio("./audio (1)/emircanalp-applause-alks-ses-efekti-125030.mp3");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="h"){ let so = new Audio("./audio (1)/freesound_community-tuba-stretching-14-41635.mp3");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="j"){ let so = new Audio("");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="k"){ let so = new Audio("");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="l"){ let so = new Audio("");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="ñ"){ let so = new Audio("");
        so.play();

    }
});

document.addEventListener("keydown", function(e){
    if(e.key=="c"){ let so = new Audio("./audio (1)/fronbondi_skegs-drum-huge-cinematic-tom-hit-283585.mp3");
        so.play();

    }
});

// Mezclador de volumen para las cuatro canciones principales.
const pistas = [cancion1, cancion2, cancion3, cancion4];
const barras = Array.from(document.querySelectorAll(".fader"), (panel, indice) => ({
    pista: indice,
    botones: panel.querySelectorAll("[data-pista]"),
    control: panel.querySelector('input[type="range"]'),
}));

function actualizarBarra(barra) {
    const pista = pistas[barra.pista];
    if (pista) {
        pista.volume = Number(barra.control.value) / 100;
    }

    for (const boton of barra.botones) {
        boton.setAttribute("aria-pressed", Number(boton.dataset.pista) === barra.pista);
    }
}

for (const [indice, barra] of barras.entries()) {
    barra.control.addEventListener("input", function() {
        actualizarBarra(barra);
    });

    for (const boton of barra.botones) {
        boton.addEventListener("click", function() {
            const pistaElegida = Number(boton.dataset.pista);
            const otraBarra = barras[1 - indice];

            // Si la pista ya está en la otra barra, intercambia las asignaciones.
            if (pistaElegida === otraBarra.pista) {
                otraBarra.pista = barra.pista;
                actualizarBarra(otraBarra);
            }

            barra.pista = pistaElegida;
            actualizarBarra(barra);
        });
    }

    actualizarBarra(barra);
}
