const params = new URLSearchParams(window.location.search);

const stationChoisie = params.get("station") || "Invalides";

const API =
    "https://prim-line8-api.onrender.com/api/station?station=" +
    encodeURIComponent(stationChoisie);

const TERMINUS = {
    A: {
        api: "Balard",
        affiche: "Balard"
    },
    B: {
        api: "Créteil-Pointe du Lac",
        affiche: "Créteil – Pointe du Lac"
    }
};

const COULEURS_METRO = {
    "1": "#FFCE00",
    "2": "#0064B0",
    "3": "#9F9825",
    "3bis": "#98D4E2",
    "4": "#C04191",
    "5": "#FF9128",
    "6": "#83C491",
    "7": "#F3A4BA",
    "7bis": "#83C491",
    "8": "#E19BDF",
    "9": "#D5C900",
    "10": "#E3B32A",
    "11": "#8D5E2A",
    "12": "#00814F",
    "13": "#98D4E2",
    "14": "#662483"
};

const COULEURS_RER = {
    A: "#E3051C",
    B: "#5291CE",
    C: "#FFCE00",
    D: "#00814F",
    E: "#C04191"
};

const TEXTE_BLANC = [
    "2", "4", "11", "12", "14"
];

// Créer un élément HTML

function el(balise, classe, texte) {

    const element = document.createElement(balise);

    if (classe) {
        element.className = classe;
    }

    if (texte !== undefined) {
        element.textContent = texte;
    }

    return element;
}

// Comparer les noms sans accents ni tirets

function normaliser(texte) {

    return String(texte ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

// Charger les données

async function chargerDonnees() {

    const reponse = await fetch(API, {
        cache: "no-store"
    });

    if (!reponse.ok) {
        throw new Error("Erreur HTTP " + reponse.status);
    }

    return await reponse.json();
}

// Horloge

function majHeure() {

    const heure = document.getElementById("heure");

    if (!heure) return;

    heure.textContent = new Date().toLocaleTimeString(
        "fr-FR",
        {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Paris"
        }
    );
}

majHeure();

setInterval(majHeure, 1000);

// Adapter un texte à la largeur disponible

function adapterTexte(element, nom) {

    if (!element) return;

    element.textContent = nom;

    element.style.whiteSpace = "nowrap";
    element.style.wordBreak = "normal";
    element.style.overflowWrap = "normal";
    element.style.hyphens = "none";

    const base = parseFloat(
        getComputedStyle(document.documentElement).fontSize
    );

    let taille = base * 6.5;

    const tailleMin = base * 2.7;

    element.style.fontSize = taille + "px";

    while (
        element.scrollWidth > element.clientWidth &&
        taille > tailleMin
    ) {
        taille -= 1;
        element.style.fontSize = taille + "px";
    }

    // Autoriser un retour à la ligne entre les mots

    if (element.scrollWidth > element.clientWidth) {

        element.style.whiteSpace = "normal";

        while (
            element.scrollWidth > element.clientWidth &&
            taille > 10
        ) {
            taille -= 1;
            element.style.fontSize = taille + "px";
        }
    }
}