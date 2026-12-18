const STATIONS = [

    "Balard",
    "Lourmel",
    "Boucicaut",
    "Félix Faure",
    "Commerce",
    "La Motte-Picquet - Grenelle",
    "École Militaire",
    "La Tour-Maubourg",
    "Invalides",
    "Concorde",
    "Madeleine",
    "Opéra",
    "Richelieu - Drouot",
    "Grands Boulevards",
    "Bonne Nouvelle",
    "Strasbourg - Saint-Denis",
    "République",
    "Filles du Calvaire",
    "Saint-Sébastien - Froissart",
    "Chemin Vert",
    "Bastille",
    "Ledru-Rollin",
    "Faidherbe - Chaligny",
    "Reuilly - Diderot",
    "Montgallet",
    "Daumesnil",
    "Michel Bizot",
    "Porte Dorée",
    "Porte de Charenton",
    "Liberté",
    "Charenton - Écoles",
    "École Vétérinaire de Maisons-Alfort",
    "Maisons-Alfort - Stade",
    "Maisons-Alfort - Les Juilliottes",
    "Créteil - L'Échat",
    "Créteil - Université",
    "Créteil - Préfecture",
    "Pointe du Lac"

];

const direction =
    params.get("direction") === "B" ? "B" : "A";

const terminus = TERMINUS[direction];

document.getElementById("direction").textContent =
    "Direction " + terminus.affiche + " →";

// Afficher les six stations

function afficherPlan(nomStation) {

    const plan = document.getElementById("plan");

    plan.innerHTML = "";

    const ordre = direction === "A"
        ? [...STATIONS].reverse()
        : [...STATIONS];

    const index = ordre.findIndex(function (station) {

        return normaliser(station) ===
            normaliser(nomStation);

    });

    if (index === -1) {

        plan.textContent = "Station non reconnue";

        return;
    }

    const debut = Math.max(
        0,
        Math.min(index - 3, ordre.length - 6)
    );

    const stationsVisibles =
        ordre.slice(debut, debut + 6);

    stationsVisibles.forEach(function (station, i) {

        const position = debut + i;

        const arret = el("div", "arret");

        if (position < index) {
            arret.classList.add("passee");
        }

        if (position === index) {

            arret.classList.add("actuelle");

            arret.appendChild(
                el("span", "ici", "Vous êtes ici")
            );
        }

        arret.appendChild(
            el("span", "point")
        );

        arret.appendChild(
            el("span", "nom-arret", station)
        );

        plan.appendChild(arret);
    });
}

// Nettoyer les éventuelles balises HTML des incidents

function texteSimple(texte) {

    const documentTemporaire = new DOMParser()
        .parseFromString(String(texte), "text/html");

    return documentTemporaire.body.textContent || "";
}

// Afficher les informations trafic

function afficherTrafic(donnees) {

    const titre = document.getElementById("trafic-titre");
    const message = document.getElementById("trafic-message");
    const detail = document.getElementById("trafic-detail");
    const symbole = document.getElementById("trafic-symbole");

    detail.textContent = "";
    symbole.textContent = "";

    if (!Array.isArray(donnees.incidents)) {

        titre.textContent = "Informations trafic";
        message.textContent = "Informations indisponibles";

        return;
    }

    const incidents = donnees.incidents;

    if (incidents.length === 0) {

        titre.textContent = "Informations trafic";
        message.textContent = "Aucune perturbation signalée";

        return;
    }

    const textes = incidents.map(function (incident) {

        if (typeof incident === "string") {
            return texteSimple(incident);
        }

        return texteSimple(
            incident.title ||
            incident.message ||
            incident.description ||
            incident.cause ||
            "Perturbation en cours"
        );
    });

    // Supprimer les messages identiques

    const textesUniques = textes
        .map(function (texte) {
            return texte.trim();
        })
        .filter(function (texte, index, liste) {

            return texte !== "" &&
                liste.findIndex(function (element) {
                    return normaliser(element) ===
                        normaliser(texte);
                }) === index;
        });

    const texte = textesUniques.join(" • ")
        || "Perturbation en cours";

    const texteNormalise = normaliser(texte);

    const accessibilite =
        texteNormalise.includes("ascenseur") ||
        texteNormalise.includes("escalator") ||
        texteNormalise.includes("accessibilite");

    if (accessibilite) {

        titre.textContent = "Accessibilité";
        message.textContent = texte;
        detail.textContent = "Information sur les équipements";
        symbole.textContent = "↕";

    } else {

        titre.textContent = "Informations trafic";
        message.textContent = texte;
        symbole.textContent = "⚠";
    }
}

// Actualiser les données

async function actualiserLigne() {

    try {

        const donnees = await chargerDonnees();

        afficherPlan(
            donnees.station?.name || stationChoisie
        );

        afficherTrafic(donnees);

    } catch (erreur) {

        console.error(erreur);

        document.getElementById("trafic-titre").textContent =
            "Informations trafic";

        document.getElementById("trafic-message").textContent =
            "Informations temporairement indisponibles";

        document.getElementById("trafic-detail").textContent = "";
        document.getElementById("trafic-symbole").textContent = "";
    }
}

afficherPlan(stationChoisie);

actualiserLigne();

setInterval(actualiserLigne, 60000);