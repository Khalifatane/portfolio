export type Chrome = "speak" | "trim" | "mute" | "grade" | "stick" | "poster";

export type Step = {
  n: number;
  title: string;
  body: string;
  image: string;
  alt: string;
  chrome: Chrome;
  line: string;
};

export const steps: Step[] = [
  {
    n: 1,
    title: "Créer des titres animés",
    body: "Dans un projet, ouvrez la caméra et choisissez l’objectif. Appuyez sur la mention vocale pour sélectionner un style de sous-titres. Prévisualisez, puis appliquez. Le style pourra être modifié.",
    image: "/img%20(2).jpg",
    alt: "Illustration en noir et blanc d’un pont au-dessus de l’eau",
    chrome: "speak",
    line: "Parlez pendant l’enregistrement",
  },
  {
    n: 2,
    title: "Parler sur le clip",
    body: "Maintenez la commande d’enregistrement et parlez. Les titres apparaissent au fil de la voix. Relâchez pour mettre en pause. Énoncez clairement la phrase : l’aperçu devient le sous-titre.",
    image: "/img%20(5).jpg",
    alt: "Des personnes réunies autour de livres ouverts",
    chrome: "speak",
    line: "C’est parti",
  },
  {
    n: 3,
    title: "Conseils de sous-titrage",
    body: "Relâchez la commande pour nommer le clip. Maintenez-la encore pour en commencer un autre. Sur la timeline, faites glisser un titre pour changer son ordre.",
    image: "/img%20(8).jpg",
    alt: "Deux garçons assis au bord de l’eau",
    chrome: "speak",
    line: "Parlez pendant l’enregistrement",
  },
  {
    n: 4,
    title: "Terminer l’enregistrement",
    body: "Touchez le clip dans la timeline. Choisissez Couper et déplacez les extrémités. Validez lorsque la durée convient. Vous coupez le temps, pas les mots.",
    image: "/img%20(9).jpg",
    alt: "Un homme assis devant une fresque colorée",
    chrome: "trim",
    line: "Déplacez les extrémités",
  },
  {
    n: 5,
    title: "Corriger le texte",
    body: "Si un mot est incorrect, ouvrez le titre et corrigez son orthographe. Le minutage reste inchangé. Ne réenregistrez pas pour une faute.",
    image: "/img%20(10).jpg",
    alt: "Façade rose avec une fenêtre et un balcon",
    chrome: "speak",
    line: "Modifier les mots",
  },
  {
    n: 6,
    title: "Couper le son",
    body: "La voix est audible par défaut. Coupez-la lorsque le texte suffit, ou gardez l’ambiance en supprimant uniquement la voix.",
    image: "/img%20(1).jpg",
    alt: "Un homme pose à côté d’une grande sculpture en bois",
    chrome: "mute",
    line: "Voix coupée · ambiance active",
  },
  {
    n: 7,
    title: "Ajouter un filtre",
    body: "Cette plateforme e-commerce valorise le lifestyle sénégalais à travers une sélection de produits inspirés des terroirs, alliant authenticité, design et qualité.",
    image: "/img%20(15).jpg",
    alt: "Capture d’écran d’une boutique de vêtements en ligne",
    chrome: "grade",
    line: "Deux sont puissants",
  },
  {
    n: 8,
    title: "Étiquettes, autocollants",
    body: "Cette boutique e-commerce single-vendor valorise le lifestyle sénégalais à travers des produits authentiques inspirés des terroirs locaux.",
    image: "/img%20(17).jpg",
    alt: "Capture d’écran d’un site de voyage consacré à Saint-Louis du Sénégal",
    chrome: "stick",
    line: "Glisser, puis redimensionner",
  },
  {
    n: 9,
    title: "Ajouter des cadres texte",
    body: "Cette plateforme célèbre et valorise les Thiants mourides. Explorez les khassaïdes, ziarres et moments de ferveur spirituelle. À travers des galeries, événements et rassemblements, elle fait vivre l’héritage de Cheikh Ahmadou Bamba et préserve la richesse de la tradition mouride.",
    image: "/img%20(16).jpg",
    alt: "Capture d’écran d’un site consacré aux rassemblements spirituels mourides",
    chrome: "poster",
    line: "Maintenir pour modifier",
  },
  {
    n: 10,
    title: "Étiquettes, autocollants",
    body: "Cette boutique e-commerce single-vendor valorise le lifestyle sénégalais à travers des produits authentiques inspirés des terroirs locaux.",
    image: "/img%20(14).jpg",
    alt: "Capture d’écran d’une boutique de chaussures en ligne",
    chrome: "stick",
    line: "Glisser, puis redimensionner",
  },
];

export const principles = [
  {
    n: "01",
    title: "Une question, une direction",
    body: "Chaque projet commence par une question. Que je travaille dans la communication, le cinéma, la culture ou la technologie, je cherche d’abord à comprendre le problème avant de choisir le médium ou la solution.",
  },
  {
    n: "02",
    title: "Comprendre avant de transformer",
    body: "Je m’appuie sur la socio-anthropologie et la communication pour comprendre les personnes, les comportements, les systèmes et les contextes avant d’élaborer une stratégie ou de créer.",
  },
  {
    n: "03",
    title: "La culture est un médium",
    body: "La culture n’est pas seulement un sujet à documenter ou à promouvoir. C’est un moyen de communication, un espace d’expression et un vecteur de changement social.",
  },
  {
    n: "04",
    title: "La technologie est un processus",
    body: "J’aborde la technologie au-delà de ses fonctions techniques. Les plateformes numériques m’intéressent lorsqu’elles transforment les industries, influencent les comportements, créent des opportunités et redessinent les rapports économiques et culturels.",
  },
  {
    n: "05",
    title: "Choisir le bon médium",
    body: "Cinéma, photographie, graphisme, développement web et stratégie de communication sont des outils différents pour traduire les idées en expériences porteuses de sens. Le médium doit servir l’intention.",
  },
  {
    n: "06",
    title: "Construire, expérimenter, réparer",
    body: "Je crois qu’il faut comprendre le fonctionnement des choses, remettre en question les systèmes existants, expérimenter des alternatives et chercher de nouvelles façons de faire.",
  },
];

export const tokens = [
  { name: "Fonctionnalisme", token: "--color-ink", role: "Comprendre la finalité des choses. Examiner comment les objets, les institutions, les technologies et les pratiques culturelles fonctionnent dans un système plus vaste.", swatch: "bg-ink" },
  { name: "Documentation", token: "--color-paper", role: "Observer, recueillir, enregistrer et préserver. Considérer la documentation comme un moyen de produire des connaissances, des preuves et de rendre visible ce qui pourrait disparaître.", swatch: "bg-paper" },
  { name: "Composition", token: "--color-ice", role: "Organiser les éléments en un ensemble cohérent. Travailler avec les images, les sons, les textes, les structures et les espaces pour donner forme et direction aux idées.", swatch: "bg-ice" },
  { name: "Reconnaissance des formes", token: "--color-teal", role: "Identifier les répétitions, les relations, les comportements et les structures sous-jacentes. Dépasser les événements isolés pour comprendre les systèmes.", swatch: "bg-teal" },
  { name: "Codes culturels", token: "--color-copper", role: "Reconnaître les symboles, les références, les rituels, les langages et les conventions communes par lesquels les communautés produisent et transmettent du sens.", swatch: "bg-copper" },
  { name: "Sémiotique & analyse", token: "--color-marker", role: "Examiner comment le sens est construit, représenté, communiqué et interprété. Interroger les relations entre signes, images, récits et publics.", swatch: "bg-marker" },
];

export const typeRoles = [
  {
    name: "AFFICHE · IDÉE CENTRALE",
    sample: "La culture est un médium.",
    className: "t-smash",
    note: "Comment la communication, les codes culturels et la technologie façonnent le changement social.",
  },
  {
    name: "SUR-TITRE · DISCIPLINES",
    sample: "FONCTIONNALISME · DOCUMENTATION · COMPOSITION · FORMES · SÉMIOTIQUE · ANALYSE",
    className: "t-kicker",
    note: "",
  },
  {
    name: "CORPS · VOIX ÉDITORIALE",
    sample: "Comprendre avant de créer.",
    className: "t-stand",
    note: "J’étudie le fonctionnement des systèmes, documente leur évolution, identifie les motifs récurrents et interprète les codes culturels par lesquels les personnes communiquent.",
  },
];

export const parts = [
  { name: "Tête de page", where: "Identité & positionnement", rule: "Établir l’identité, la discipline professionnelle et le contexte." },
  { name: "Planche", where: "Cinéma & photographie", rule: "Une photographie ou une image fixe. Documenter le réel, ne pas décorer." },
  { name: "Signature", where: "Communication visuelle", rule: "Considérer l’identité visuelle comme un signe culturel et communicatif." },
  { name: "Preuve", where: "Documentation", rule: "Construire des preuves à partir d’archives, d’entretiens, de notes de terrain et d’archives visuelles." },
  { name: "Étape", where: "Méthodologie", rule: "Décomposer les idées, systèmes et processus complexes en séquences claires." },
  { name: "Manchette", where: "Cinéma & théorie artistique", rule: "Explorer le cinéma, le cinéma africain, la théorie de l’art, l’esthétique et la représentation." },
  { name: "Accroche", where: "Théorie de la communication", rule: "Étudier les disciplines de la communication, la théorie de la réception et la diffusion des innovations." },
  { name: "Colonne", where: "Recherche & analyse", rule: "Relier socio-anthropologie, sémiotique, codes culturels et analyse critique." },
  { name: "Bandeau", where: "Transformation sociale", rule: "Explorer la culture et la communication comme moteurs de changement social." },
  { name: "Registre", where: "Industries culturelles & créatives", rule: "Examiner les produits, la servitisation, les chaînes de valeur, les économies créatives et les modèles économiques." },
  { name: "Figure", where: "Composition & sémiotique", rule: "Interpréter les symboles, les motifs, les structures visuelles et les significations culturelles." },
  { name: "Encadré", where: "Innovation numérique", rule: "Explorer la FinTech, l’IA, les architectures headless, les systèmes agnostiques, le développement frontend et le JAMstack." },
  { name: "Marqueur", where: "Innovation & stratégie", rule: "Souligner les opportunités, les interventions et les nouvelles voies de création de valeur." },
  { name: "Blanc", where: "Expérimentation", rule: "Faire place aux questions, aux hypothèses, aux recherches de terrain et aux idées émergentes." },
  { name: "Rail", where: "Documentaire & collaboration", rule: "Explorer le cinéma du réel, la narration immersive, la mémoire culturelle et la création collective." },
];

export const uses = [
  { job: "Enseigner un geste", frame: "Séquence", when: "Six ou neuf étapes. Chaque étape associe une action et une image." },
  { job: "Argumenter", frame: "Récit", when: "Posez une affirmation. Manifestez-la, annoncez-la, puis développez-la en trois colonnes. Terminez sur le bandeau." },
  { job: "Rendre compte, avec un aparté", frame: "Studio", when: "Une figure, une histoire et une confidence qui ne doit pas interrompre le récit." },
  { job: "Demander une réponse", frame: "Service", when: "Un objet, un mot mis en valeur et un blanc que chacun peut compléter." },
];

export const ledgers = [
  {
    title: "APPel MANQUÉ",
    tone: "bg-teal",
    body: "Dans une ruelle de Médina, Pape, Baye et Ousmane jouent aux dés et plaisantent. À proximité, Aïssatou attend l’appel de Mamadou. Confrontée aux provocations des garçons et inquiète de leurs comportements suspects, elle finit par appeler la police. Une scène ordinaire révèle alors une réalité plus sombre.",
  },
  {
    title: "Le faux-lion sans arène",
    tone: "bg-ink",
    body: "À Saint-Louis, un faux-lion erre dans les rues, loin de son arène. À travers des témoignages et des reconstitutions, le film explore les obstacles à la pratique du Simb. Au Ndar-Ndar Café, musique et chorégraphie font renaître le spectacle, interrogeant la place de cette tradition dans l’espace public et la mémoire collective.",
  },
  {
    title: "Le fils du Damel",
    tone: "bg-copper",
    body: "À Saint-Louis, l’ancienne École des otages raconte une histoire d’assimilation coloniale. À travers le parcours de Mbakhane Diop, fils de Lat Dior et ancien élève de cette institution, le film explore les contradictions de la domination coloniale et son rôle dans les tensions ayant conduit à l’exil de Cheikh Ahmadou Bamba.",
  },
  {
    title: "Oiseaux de papier",
    tone: "bg-teal-deep",
    body: "Des messages qui n’arrivent jamais, pliés au long d’un sentier forestier. La métaphore est simple. La marche ne l’est pas.",
  },
];

export const featureColumns = [
  "Un magazine et un produit partagent un défi. Tous deux doivent expliquer une chose complexe sans transformer la page en tableau de bord. La maquette dont ce système est issu procédait simplement : une tête de page, une photographie, une leçon numérotée, puis une argumentation en colonnes.",
  "Cet argument portait sur le jeu comme vecteur d’un sujet réel. Khalifatane ne le reproduit pas ; il en conserve les structures. Une manchette est permise une seule fois. Une accroche en capitales espacées expose l’enjeu avant les colonnes. Aucun bloc du corps n’est une carte.",
  "Lorsque le texte atteint sa dernière mesure, il ne place pas un graphique au milieu du paragraphe. Il se termine sur un bandeau jaune — une ligne, le seul espace où cette couleur remplit entièrement une bande. La feuille suivante peut alors changer de fonction.",
];

export const studioColumns = [
  "Dans une ruelle de Médina, trois jeunes hommes, Pape, Baye et Ousmane, jouent aux dés et plaisantent. À quelques mètres, Aïssatou attend un appel de Mamadou. Ses tentatives restent sans réponse. Les plaisanteries des garçons deviennent progressivement des provocations qui la mettent mal à l’aise.",
  "En s’éloignant, elle remarque leurs comportements suspects et décide d’alerter la police. Son appel interrompt soudainement l’insouciance du groupe. Le récit bascule alors d’une scène ordinaire de quartier vers un drame social, où le silence, l’indifférence et les apparences dissimulent une réalité préoccupante.",
];

export const contributors = [
  {
    name: "Amina Diop",
    cite: "« Accord de la marée », p. 12",
    bio: "A placé les étapes de la séquence face à la planche côtière et défendu la numérotation de chaque geste à apprendre.",
  },
  {
    name: "Ibrahima Sarr",
    cite: "« Plus de jeu », p. 18",
    bio: "A écrit l’essai afin que la manchette, l’accroche et les trois colonnes puissent être jugées comme un ensemble.",
  },
  {
    name: "Lena Ortiz",
    cite: "« Sprig », p. 24",
    bio: "A conservé l’histoire du studio centrée sur l’image et placé le schéma technique dans l’encadré.",
  },
  {
    name: "Jonah Adeyemi",
    cite: "« Le blanc », p. 31",
    bio: "A retiré les champs de paiement de la page de réponse. Un nom et une ville suffisent à éprouver le principe.",
  },
];
