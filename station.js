const titreStation = document.getElementById("titre");

titreStation.textContent = stationChoisie;

// ================= SORTIES =================

async function afficherSorties() {

    const zone = document.getElementById("liste-sorties");

    const titre = document.getElementById("titre-sorties");

    try {

        const reponse = await fetch("./sorties.json", {
            cache: "no-store"
        });

        if (!reponse.ok) {

            throw new Error(
                "Fichier sorties.json introuvable"
            );
        }

        const donnees = await reponse.json();

        const cle = Object.keys(donnees).find(function (nom) {

            return normaliser(nom) ===
                normaliser(stationChoisie);

        });

        const sorties = donnees[cle] || [];

        zone.innerHTML = "";

        zone.classList.remove("sorties-nombreuses");

        if (sorties.length === 0) {

            titre.textContent = "Sorties";

            zone.appendChild(
                el("p", "message", "Informations non renseignées")
            );

            return;
        }

        if (sorties.length === 1) {

            titre.textContent = "Sortie 1";

        } else {

            titre.textContent =
                "Sorties 1 à " + sorties.length;
        }

        if (sorties.length > 5) {

            zone.classList.add("sorties-nombreuses");
        }

        sorties.forEach(function (sortie, index) {

            const ligne = el("div", "sortie");

            const numero = el(
                "span",
                "num",
                index + 1
            );

            const texte = el("div", "texte-sortie");

            const contenu = sortie.replace(
                /^Sortie\s+\d+\s*[-–]\s*/i,
                ""
            );

            const repere = contenu.match(/\(([^)]+)\)$/);

            const nom = contenu.replace(
                /\s*\([^)]+\)$/,
                ""
            );

            texte.appendChild(
                el("div", "nom-sortie", nom)
            );

            if (repere) {

                texte.appendChild(
                    el("span", "repere", repere[1])
                );
            }

            ligne.appendChild(numero);
            ligne.appendChild(texte);

            zone.appendChild(ligne);
        });

    } catch (erreur) {

        console.error("Erreur des sorties :", erreur);

        zone.textContent =
            "Impossible de charger sorties.json. Lancez le serveur local.";
    }
}

// ================= CORRESPONDANCES =================

function afficherCorrespondances(donnees) {

    const zone = document.getElementById("correspondances");

    zone.innerHTML = "";

    const lignes = donnees.correspondances || [];

    const groupes = [
        {
            mode: "metro",
            badge: "M"
        },
        {
            mode: "rer",
            badge: "RER"
        },
        {
            mode: "tramway",
            badge: "T"
        },
        {
            mode: "bus",
            badge: "BUS"
        }
    ];

    let nombre = 0;

    groupes.forEach(function (groupe) {

        const vues = new Set();

        const correspondances = lignes.filter(function (ligne) {

            const mode = normaliser(ligne.mode);

            const code = String(
                ligne.code || ligne.name || ""
            );

            if (!code) return false;

            if (mode !== groupe.mode) return false;

            if (mode === "metro" && code === "8") {
                return false;
            }

            if (vues.has(code)) return false;

            vues.add(code);

            return true;
        });

        if (correspondances.length === 0) return;

        nombre += correspondances.length;

        correspondances.sort(function (a, b) {

            return String(a.code || a.name).localeCompare(
                String(b.code || b.name),
                "fr",
                { numeric: true }
            );
        });

        const rangee = el("div", "rangee");

        const badge = el(
            "span",
            "badge-mode mode-" + groupe.mode,
            groupe.badge
        );

        const conteneur = el(
            "div",
            "lignes-correspondance"
        );

        rangee.appendChild(badge);

        correspondances.forEach(function (ligne) {

            const code = String(
                ligne.code || ligne.name
            );

            let pastille;

            if (groupe.mode === "metro") {

                pastille = el("span", "rond", code);

                pastille.style.background =
                    COULEURS_METRO[code] || "#DDDDDD";

                pastille.style.color =
                    TEXTE_BLANC.includes(code)
                        ? "white"
                        : "black";

            } else if (groupe.mode === "rer") {

                pastille = el("span", "rond", code);

                pastille.style.background =
                    COULEURS_RER[code] || "#DDDDDD";

                pastille.style.color =
                    code === "C" ? "black" : "white";

            } else {

                pastille = el("span", "puce", code);

                const nuit = code.startsWith("N");

                pastille.style.background =
                    nuit ? "#19182E" : "#98D4E2";

                pastille.style.color =
                    nuit ? "white" : "black";
            }

            conteneur.appendChild(pastille);
        });

        rangee.appendChild(conteneur);

        zone.appendChild(rangee);
    });

    if (nombre === 0) {

        zone.appendChild(
            el("p", "message", "Aucune correspondance renseignée")
        );
    }
}

// ================= SERVICES =================

function afficherServices(donnees) {

    const zone = document.getElementById("services");

    zone.innerHTML = "";

    const equipements = (
        donnees.equipementsEtAccessibilite || []
    ).flatMap(function (point) {

        return point.equipements || [];

    });

    const services = [];

    if (equipements.includes("has_visual_announcement")) {

        services.push("Annonces visuelles");
    }

    if (equipements.includes("has_audible_announcement")) {

        services.push("Annonces sonores");
    }

    if (services.length === 0) {

        services.push("Informations non renseignées");
    }

    services.forEach(function (service) {

        zone.appendChild(
            el("p", "service", "ⓘ " + service)
        );
    });
}

// ================= ACTUALISATION =================

async function actualiserStation() {

    try {

        const donnees = await chargerDonnees();

        titreStation.textContent =
            donnees.station?.name || stationChoisie;

        afficherCorrespondances(donnees);

        afficherServices(donnees);

    } catch (erreur) {

        console.error("Erreur station :", erreur);

        document.getElementById("correspondances").textContent =
            "Correspondances temporairement indisponibles";

        document.getElementById("services").textContent =
            "Informations temporairement indisponibles";
    }
}

// Les sorties ne dépendent pas du chargement de l'API

afficherSorties();

actualiserStation();

setInterval(actualiserStation, 60000);