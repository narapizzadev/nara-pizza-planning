/* =====================================================================
   JOURNIA — réglages de l'établissement
   Ce fichier est le seul à changer d'une maison à l'autre. Il se dépose
   à côté de stock.html.
   ===================================================================== */
window.JOURNIA = {
  // Le nom affiché en haut de l'écran et sur les commandes aux fournisseurs.
  etablissement: "Nara Pizza",
  // L'adresse ajoutée en bas des commandes et en tête des feuilles de contrôle d'hygiène. Laisser vide pour ne rien mettre.
  adresse: "",
  // Où mène « ← Journia » : la page de Journia Planning.
  retour: "./",

  // La connexion à Firebase : la même que celle de Journia Planning.
  // Mettre null pour essayer sans rien enregistrer en ligne (mode local).
  firebase: {
    apiKey: "AIzaSyB337El2PUsl00uRTBK30H55-5oSCwCmzg",
    authDomain: "nara-pizza-planning.firebaseapp.com",
    projectId: "nara-pizza-planning",
    storageBucket: "nara-pizza-planning.firebasestorage.app",
    messagingSenderId: "446901439990",
    appId: "1:446901439990:web:7688317ee81a0d1a3e8bd7"
  },

  stock: {
    // Les rayons proposés dans la fiche d'un article. « Autre » est toujours ajouté.
    categories: ["Pâtes et farines", "Fromages et charcuterie", "Légumes et sauces", "Boissons", "Emballages", "Entretien"],
    // Une liste de départ, importable en un geste quand le stock est vide.
    // Chaque ligne : [rayon, unité, [articles]]. C'est un exemple : adaptez-le ou videz-le.
    depart: [
      ["Pâtes et farines", "sac", ["Farine", "Semoule", "Levure"]],
      ["Fromages et charcuterie", "kg", ["Mozzarella", "Jambon", "Salami piquant", "Gorgonzola"]],
      ["Légumes et sauces", "boîte", ["Sauce tomate", "Champignons", "Olives", "Artichauts"]],
      ["Boissons", "carton", ["Eau plate", "Eau gazeuse", "Coca-Cola", "Bière"]],
      ["Emballages", "paquet", ["Cartons à pizza 33 cm", "Cartons à pizza 40 cm", "Sacs de livraison", "Serviettes"]]
    ]
  },

  // Journia Nettoyage : le plan de départ, chargé en un geste quand le plan est vide.
  // Chaque ligne : [zone, à nettoyer, fréquence ("jour", "semaine" ou "mois"), produit, dose, ustensiles, protection, désinfection (true/false)].
  // C'est un exemple pour une pizzeria qui livre : remplacez les produits et les doses par les vôtres, ajoutez ou retirez des lignes.
  nettoyage: {
    plan: [
      ["Cuisine", "Table de préparation des pizzas", "jour", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Lavette propre", "", true],
      ["Cuisine", "Saladette : bacs à garnitures et couvercles", "jour", "Lave-vaisselle", "", "", "", true],
      ["Cuisine", "Four à pizza : sole brossée, façade", "jour", "", "", "Brosse à four, raclette", "Gants anti-chaleur", false],
      ["Cuisine", "Pétrin et laminoir", "jour", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Raclette, lavette propre", "", true],
      ["Cuisine", "Pelles, roulettes, couteaux, petits ustensiles", "jour", "Lave-vaisselle", "", "", "", true],
      ["Cuisine", "Bacs à pâtons", "jour", "Lave-vaisselle", "", "", "", true],
      ["Cuisine", "Trancheuse", "jour", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Lavette propre", "Gants anti-coupure", true],
      ["Cuisine", "Évier et robinetterie", "jour", "Détergent", "selon l’étiquette", "Éponge", "", false],
      ["Cuisine", "Sol", "jour", "Détergent sols", "selon l’étiquette", "Balai, serpillière", "", false],
      ["Cuisine", "Poubelles : vider, nettoyer le couvercle", "jour", "Détergent", "selon l’étiquette", "", "Gants", false],
      ["Cuisine", "Lave-vaisselle : vider, nettoyer les filtres", "jour", "", "", "Brosse", "", false],
      ["Cuisine", "Frigos et saladette : intérieur, grilles et joints", "semaine", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Lavette propre", "", true],
      ["Cuisine", "Hotte : filtres", "semaine", "Dégraissant", "selon l’étiquette", "Bac de trempage", "Gants", false],
      ["Cuisine", "Poubelles : bacs complets", "semaine", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Brosse", "Gants", true],
      ["Cuisine", "Congélateurs : contrôler le givre, dégivrer si besoin", "mois", "Détergent", "selon l’étiquette", "", "", false],
      ["Cuisine", "Murs, carrelage, portes et poignées", "mois", "Détergent", "selon l’étiquette", "Éponge", "", false],
      ["Comptoir", "Comptoir, caisse et téléphone", "jour", "Détergent", "selon l’étiquette", "Lavette propre", "", false],
      ["Comptoir", "Frigo à boissons", "semaine", "Détergent", "selon l’étiquette", "Lavette propre", "", false],
      ["Livraison", "Sacs isothermes : intérieur", "jour", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Lavette propre", "", true],
      ["Livraison", "Box des scooters : intérieur", "semaine", "Détergent puis désinfectant alimentaire", "selon l’étiquette", "Lavette propre", "", true],
      ["Toilettes", "WC, lavabo, miroir, poignées", "jour", "Nettoyant sanitaire", "selon l’étiquette", "Lavettes réservées aux toilettes", "Gants", true],
      ["Toilettes", "Savon, papier, poubelle", "jour", "", "", "", "", false],
      ["Toilettes", "Sol", "jour", "Détergent sols", "selon l’étiquette", "Serpillière réservée aux toilettes", "", false],
      ["Réserve", "Étagères et sol", "semaine", "Détergent", "selon l’étiquette", "Balai, lavette", "", false],
      ["Réserve", "Contrôle des nuisibles (traces, pièges)", "mois", "", "", "Lampe", "", false],
      ["Vestiaire", "Vestiaire et espace du personnel", "semaine", "Détergent", "selon l’étiquette", "Lavette", "", false]
    ]
  }
};
