const direction =
    document.body.dataset.direction === "B" ? "B" : "A";

const terminus = TERMINUS[direction];

const nomStation = document.getElementById("station");

document.getElementById("titre").textContent =
    "Direction " + terminus.affiche;

adapterTexte(nomStation, stationChoisie);

// Icône du métro

const iconeMetro = `
<svg viewBox="0 0 64 64">

    <rect
        x="15"
        y="5"
        width="34"
        height="45"
        rx="11"
        fill="#26323C"
    />

    <rect
        x="20"
        y="12"
        width="24"
        height="17"
        rx="3"
        fill="white"
    />

    <circle cx="23" cy="40" r="3" fill="white"/>
    <circle cx="41" cy="40" r="3" fill="white"/>

    <path
        d="M23 48 L15 59 M41 48 L49 59 M19 54 H45"
        stroke="#26323C"
        stroke-width="4"
        stroke-linecap="round"
        fill="none"
    />

</svg>
`;

document.querySelectorAll(".icone-train").forEach(
    function (icone) {
        icone.innerHTML = iconeMetro;
    }
);

// Afficher le temps d'attente

function afficherTemps(id, depart) {

    const element = document.getElementById(id);

    if (!depart || depart.minutes == null) {
        element.textContent = "—";
        return;
    }

    const minutes = Number(depart.minutes);

    if (!Number.isFinite(minutes)) {
        element.textContent = "—";
        return;
    }

    if (minutes <= 0) {
        element.textContent = "À quai";
    } else {
        element.textContent = minutes + " min";
    }
}

// Récupérer les prochains métros

async function actualiserQuai() {

    try {

        const donnees = await chargerDonnees();

        const nom =
            donnees.station?.name || stationChoisie;

        adapterTexte(nomStation, nom);

        const departs = (donnees.departures || [])
            .filter(function (depart) {

                return normaliser(depart.destination) ===
                    normaliser(terminus.api);

            })
            .sort(function (a, b) {

                return (a.minutes ?? Infinity) -
                    (b.minutes ?? Infinity);

            });

        afficherTemps("temps1", departs[0]);
        afficherTemps("temps2", departs[1]);

        document.querySelector(".estimation").textContent =
            "◷ Temps d’attente estimés";

    } catch (erreur) {

        console.error("Erreur des horaires :", erreur);

        document.getElementById("temps1").textContent = "—";
        document.getElementById("temps2").textContent = "—";

        document.querySelector(".estimation").textContent =
            "Horaires temporairement indisponibles";
    }
}

// Adapter le nom au redimensionnement de l'écran

window.addEventListener("resize", function () {

    adapterTexte(
        nomStation,
        nomStation.textContent
    );

});

document.fonts.ready.then(function () {

    adapterTexte(
        nomStation,
        nomStation.textContent
    );

});

// Actualisation toutes les 30 secondes

actualiserQuai();

setInterval(actualiserQuai, 30000);