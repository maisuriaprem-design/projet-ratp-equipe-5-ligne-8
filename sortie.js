// ========== sorties.js ==========

// Remplace sorties.json pour éviter l'erreur "Failed to fetch".
// Les données sont chargées directement par station.html.
// Noms des sorties repris des données fournies, non vérifiés.

const SORTIES = {
    "Balard": [
        "Sortie 1 - Boulevard Victor",
        "Sortie 2 - Boulevard du Général Martial Valin (Ministère de la Défense)",
        "Sortie 3 - Rue Balard (Hôpital Européen Georges Pompidou)",
        "Sortie 4 - Avenue Félix Faure",
        "Sortie 5 - Avenue de la Porte de Sèvres",
        "Sortie 6 - Rue Louis Armand (Centre Aquatique Aquaboulevard)"
    ],

    "Lourmel": [
        "Sortie 1 - Rue de Lourmel",
        "Sortie 2 - Rue Vasco de Gama"
    ],

    "Boucicaut": [
        "Sortie 1 - Rue Sarasate",
        "Sortie 2 - Rue Henri Bocquillon",
        "Sortie 3 - Rue de la Convention",
        "Sortie 4 - Avenue Félix Faure",
        "Sortie 5 - Rue Duranton"
    ],

    "Félix Faure": [
        "Sortie 1 - Rue des Frères Morane",
        "Sortie 2 - Place Étienne Pernet",
        "Sortie 3 - Avenue Félix Faure"
    ],

    "Commerce": [
        "Sortie 1 - Rue du Commerce",
        "Sortie 2 - Rue des Entrepreneurs"
    ],

    "La Motte-Picquet - Grenelle": [
        "Sortie 1 - Rue du Commerce",
        "Sortie 2 - Avenue de La Motte-Picquet",
        "Sortie 3 - Boulevard de Grenelle",
        "Sortie 4 - Rue de Pondichéry",
        "Sortie 5 - Avenue de Suffren"
    ],

    "École Militaire": [
        "Sortie 1 - Avenue Bosquet (Tour Eiffel)",
        "Sortie 2 - Avenue Duquesne (Hôtel des Invalides)",
        "Sortie 3 - Avenue de La Motte-Picquet"
    ],

    "La Tour-Maubourg": [
        "Sortie 1 - Boulevard de la Tour-Maubourg",
        "Sortie 2 - Rue de Grenelle"
    ],

    "Invalides": [
        "Sortie 1 - Esplanade des Invalides",
        "Sortie 2 - Rue Robert Esnault-Pelterie",
        "Sortie 3 - Quai d'Orsay",
        "Sortie 4 - Pont Alexandre III"
    ],

    "Concorde": [
        "Sortie 1 - Jeu de Paume (Jardin des Tuileries)",
        "Sortie 2 - Rue de Rivoli",
        "Sortie 3 - Rue Saint-Florentin",
        "Sortie 4 - Musée de l'Orangerie (Jardin des Tuileries)",
        "Sortie 5 - Rue Cambon",
        "Sortie 6 - Rue Royale",
        "Sortie 7 - Avenue Gabriel"
    ],

    "Madeleine": [
        "Sortie 1 - Place de la Madeleine",
        "Sortie 2 - Église",
        "Sortie 3 - Rue Duphot (Ikea)",
        "Sortie 4 - Rue de Sèze",
        "Sortie 5 - Rue Tronchet"
    ],

    "Opéra": [
        "Sortie 1 - Place de l'Opéra (Opéra Garnier)",
        "Sortie 2 - Rue de la Paix",
        "Sortie 3 - Rue Scribe",
        "Sortie 4 - Avenue de l'Opéra"
    ],

    "Richelieu - Drouot": [
        "Sortie 1 - Boulevard Haussmann",
        "Sortie 2 - Rue de Richelieu",
        "Sortie 3 - Boulevard Montmartre",
        "Sortie 4 - Rue Chauchat",
        "Sortie 5 - Rue Laffitte",
        "Sortie 6 - Rue Taitbout",
        "Sortie 7 - Rue Marivaux (Opéra Comique)",
        "Sortie 8 - Boulevard des Italiens"
    ],

    "Grands Boulevards": [
        "Sortie 1 - Rue du Faubourg Montmartre",
        "Sortie 2 - Boulevard Montmartre (Musée Grévin)",
        "Sortie 3 - Rue Montmartre",
        "Sortie 4 - Boulevard Poissonnière",
        "Sortie 5 - Rue Saint-Fiacre",
        "Sortie 6 - Rue Rougemont"
    ],

    "Bonne Nouvelle": [
        "Sortie 1 - Rue du Sentier",
        "Sortie 2 - Rue du Faubourg Poissonnière",
        "Sortie 3 - Rue d'Hauteville",
        "Sortie 4 - Rue de Mazagran",
        "Sortie 5 - Rue de la Lune",
        "Sortie 6 - Boulevard de Bonne Nouvelle"
    ],

    "Strasbourg - Saint-Denis": [
        "Sortie 1 - Boulevard de Sébastopol",
        "Sortie 2 - Rue Saint-Martin",
        "Sortie 3 - Porte Saint-Martin",
        "Sortie 4 - Boulevard de Bonne Nouvelle",
        "Sortie 5 - Rue Saint-Denis",
        "Sortie 6 - Boulevard de Strasbourg",
        "Sortie 7 - Passage du Prado"
    ],

    "République": [
        "Sortie 1 - Place de la République",
        "Sortie 2 - Rue du Temple",
        "Sortie 3 - Avenue de la République",
        "Sortie 4 - Rue du Faubourg du Temple",
        "Sortie 5 - Boulevard de Magenta",
        "Sortie 6 - Rue René Boulanger",
        "Sortie 7 - Boulevard Saint-Martin",
        "Sortie 8 - Boulevard Voltaire",
        "Sortie 9 - Avenue de la République",
        "Sortie 10 - Terrasse Émilienne Moreau-Évrard"
    ],

    "Filles du Calvaire": [
        "Sortie 1 - Boulevard des Filles du Calvaire (Musée Picasso)",
        "Sortie 2 - Rue Amelot (Cirque d'Hiver)"
    ],

    "Saint-Sébastien - Froissart": [
        "Sortie 1 - Rue Froissart (Musée Pablo Picasso)",
        "Sortie 2 - Rue Saint-Sébastien"
    ],

    "Chemin Vert": [
        "Sortie 1 - Boulevard Beaumarchais / Rue Saint-Gilles (Place des Vosges)",
        "Sortie 2 - Boulevard Beaumarchais / Rue du Chemin Vert"
    ],

    "Bastille": [
        "Sortie 1 - Rue de la Roquette",
        "Sortie 2 - Rue du Faubourg Saint-Antoine (Hôpital des Quinze-Vingts)",
        "Sortie 3 - Opéra Bastille",
        "Sortie 4 - Rue de Lyon (Port de l'Arsenal)",
        "Sortie 5 - Boulevard Bourdon",
        "Sortie 6 - Boulevard Henri IV",
        "Sortie 7 - Place de la Bastille (Place des Vosges)",
        "Sortie 8 - Boulevard Beaumarchais",
        "Sortie 9 - Boulevard Richard-Lenoir"
    ],

    "Ledru-Rollin": [
        "Sortie 1 - Avenue Ledru-Rollin",
        "Sortie 2 - Rue du Faubourg Saint-Antoine",
        "Sortie 3 - Rue Traversière",
        "Sortie 4 - Rue de Charonne"
    ],

    "Faidherbe - Chaligny": [
        "Sortie 1 - Rue Faidherbe",
        "Sortie 2 - Rue Chaligny",
        "Sortie 3 - Rue du Faubourg Saint-Antoine (Hôpital Saint-Antoine)"
    ],

    "Reuilly - Diderot": [
        "Sortie 1 - Boulevard Diderot",
        "Sortie 2 - Rue Claude Tillier",
        "Sortie 3 - Rue de Reuilly",
        "Sortie 4 - Rue de Chaligny"
    ],

    "Montgallet": [
        "Sortie 1 - Rue Montgallet"
    ],

    "Daumesnil": [
        "Sortie 1 - Place Félix Éboué",
        "Sortie 2 - Rue Claude Decaen",
        "Sortie 3 - Avenue Daumesnil",
        "Sortie 4 - Rue de Reuilly"
    ],

    "Michel Bizot": [
        "Sortie 1 - Rue de Toul",
        "Sortie 2 - Rue de Picpus",
        "Sortie 3 - Rue de Fécamp",
        "Sortie 4 - Avenue Daumesnil"
    ],

    "Porte Dorée": [
        "Sortie 1 - Place Édouard Renard (Palais de la Porte Dorée)",
        "Sortie 2 - Avenue Daumesnil",
        "Sortie 3 - Boulevard Poniatowski",
        "Sortie 4 - Rue Ernest Lacoste",
        "Sortie 5 - Rue de Picpus",
        "Sortie 6 - Rue Joseph Chailley"
    ],

    "Porte de Charenton": [
        "Sortie 1 - Avenue de la Porte de Charenton (Stade Léo Lagrange)",
        "Sortie 2 - Boulevard Poniatowski",
        "Sortie 3 - Rue Claude Decaen",
        "Sortie 4 - Place du Cardinal Lavigerie"
    ],

    "Liberté": [
        "Sortie 1 - Rue de Paris",
        "Sortie 2 - Avenue de la Liberté",
        "Sortie 3 - Rue de Valmy",
        "Sortie 4 - Avenue du Général Chanzy"
    ],

    "Charenton - Écoles": [
        "Sortie 1 - Rue de la République",
        "Sortie 2 - Rue Gabrielle",
        "Sortie 3 - Rue de Conflans",
        "Sortie 4 - Rue de Paris",
        "Sortie 5 - Rue des Bordeaux",
        "Sortie 6 - Avenue Anatole France"
    ],

    "École Vétérinaire de Maisons-Alfort": [
        "Sortie 1 - Carrefour de la Résistance",
        "Sortie 2 - École Nationale Vétérinaire (Musée Fragonard)",
        "Sortie 3 - Avenue Général Leclerc"
    ],

    "Maisons-Alfort - Stade": [
        "Sortie 1 - Avenue du Général Leclerc (côté des numéros impairs)",
        "Sortie 2 - Avenue du Général Leclerc (côté des numéros pairs)"
    ],

    "Maisons-Alfort - Les Juilliottes": [
        "Sortie 1 - Rue Louis Pergaud (Centre Commercial)",
        "Sortie 2 - Avenue du Général Leclerc",
        "Sortie 3 - Rue du Buisson Joyeux",
        "Sortie 4 - Avenue du Maréchal De Lattre de Tassigny"
    ],

    "Créteil - L'Échat": [
        "Sortie 1 - Rue Gustave Eiffel (Hôpital Henri Mondor)",
        "Sortie 2 - Voie Félix Éboué",
        "Sortie 3 - Avenue du Général de Gaulle (Galerie Commerciale)",
        "Sortie 4 - Rue Albert Einstein"
    ],

    "Créteil - Université": [
        "Sortie 1 - Mail des Mèches (Université Paris 12)",
        "Sortie 2 - Route de Choisy (Hôpital Albert Chenevier)"
    ],

    "Créteil - Préfecture": [
        "Sortie 1 - Préfecture (Centre Commercial Créteil-Soleil)",
        "Sortie 2 - Avenue du Docteur Paul Casalis (Le Mont-Mesly)"
    ],

    "Créteil - Pointe du Lac": [
        "Sortie 1 - Avenue François Mitterrand",
        "Sortie 2 - Route de la Pompadour",
        "Sortie 3 - Rue des Coteaux (Centre Madeleine Rebérioux)"
    ]
};