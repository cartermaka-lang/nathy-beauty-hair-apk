/* =========================================================
   NATHY BEAUTY HAIR – données de l'application
   Modifiez uniquement ce fichier pour changer les infos,
   les coiffures, les produits et les photos.
   ========================================================= */

window.SALON = {
  name: "Nathy Beauty Hair",
  tagline: "Salon de coiffure Homme & Femme",
  tagline2: "Vente d'habillement femme",

  // Coordonnées (trouvées sur la page Facebook)
  phoneDisplay: "0970 590 436",
  phone: "+243970590436",
  whatsapp: "243970590436",      // numéro WhatsApp, format international sans « + » (à confirmer)

  facebook: "https://www.facebook.com/profile.php?id=100075834146679",
  messenger: "https://m.me/100075834146679",
  instagram: "",                 // lien Instagram, ex. https://instagram.com/nom_du_compte
  facebookFollowers: "1,3 K",

  // Renseignez ces champs pour les afficher dans l'appli (laissés vides = masqués)
  address: "",                   // ex. "Avenue …, Commune …, Ville"
  hours: [],                     // ex. [["Lundi – Samedi", "08:00 – 19:00"], ["Dimanche", "Sur rendez-vous"]]

  demoNotice: false              // toutes les coiffures et tous les produits ont une photo
};

/* Pour ajouter une vraie photo : copiez-la dans le dossier img/ puis renseignez
   le champ img, par exemple  img: "img/low-fade.jpg"  */
window.DATA = {
  categories: {
    homme: {
      label: "Homme",
      title: "Coupes Homme",
      tagline: "Dégradés, barbe & style",
      subs: ["Tous", "Dégradés", "Classiques", "Barbe", "Tendances", "Enfants"],
      items: [
        { id: "h1",  name: "Low fade",        sub: "Dégradés",   icon: "razor",    img: "img/h1-low-fade.jpg", desc: "Dégradé bas, transition douce et contours nets autour des oreilles et de la nuque." },
        { id: "h2",  name: "Mid fade",        sub: "Dégradés",   icon: "razor",    img: "img/h2-mid-fade.jpg", desc: "Dégradé à mi-hauteur, un look moderne et structuré." },
        { id: "h3",  name: "High fade",       sub: "Dégradés",   icon: "razor",    img: "img/h3-high-fade.jpg", desc: "Dégradé haut, contraste marqué et allure affirmée." },
        { id: "h4",  name: "Coupe classique", sub: "Classiques", icon: "scissors", img: "img/h4-coupe-classique.jpg", desc: "Coupe aux ciseaux, raie et finitions soignées." },
        { id: "h5",  name: "Coupe rasée",     sub: "Classiques", icon: "razor",    img: "img/h5-coupe-rasee.jpg", desc: "Coupe courte et uniforme, facile à entretenir." },
        { id: "h6",  name: "Taille de barbe", sub: "Barbe",      icon: "beard",    img: "img/h6-taille-de-barbe.jpg", desc: "Taille, dessin des contours et soin de la barbe." },
        { id: "h7",  name: "Barbe + coupe",   sub: "Barbe",      icon: "beard",    img: "img/h7-barbe-et-coupe.jpg", desc: "Coupe et barbe réunies pour un style complet." },
        { id: "h8",  name: "Twists & locks",  sub: "Tendances",  icon: "braid",    img: "img/h8-twists-et-locks.jpg", desc: "Twists, mèches et coiffures texturées." },
        { id: "h9",  name: "Coloration",      sub: "Tendances",  icon: "sparkle",  img: "img/h9-coloration.jpg", desc: "Éclaircissement ou couleur pour se démarquer." },
        { id: "h10", name: "Lignes & motifs", sub: "Tendances",  icon: "comb",     img: "img/h10-lignes-et-motifs.jpg", desc: "Traits et dessins dessinés dans la coupe." },
        { id: "h11", name: "Coupe enfant",    sub: "Enfants",    icon: "scissors", img: "img/h11-coupe-enfant.jpg", desc: "Une coupe soignée pour les petits, en douceur." }
      ]
    },
    femme: {
      label: "Femme",
      title: "Coiffures Femme",
      tagline: "Tresses, tissages & soins",
      subs: ["Toutes", "Tresses", "Tissages", "Fêtes", "Soins"],
      items: [
        { id: "f1",  name: "Box braids",         sub: "Tresses",  icon: "braid",   img: "img/f1-box-braids.jpg", desc: "Tresses longues et légères, tailles et longueurs au choix." },
        { id: "f2",  name: "Tresses collées",    sub: "Tresses",  icon: "braid",   img: "img/f2-tresses-collees.jpg", desc: "Nattes collées avec motifs sur mesure." },
        { id: "f3",  name: "Vanilles",           sub: "Tresses",  icon: "braid",   img: "img/f3-vanilles.jpg", desc: "Vanilles souples, élégantes et pratiques au quotidien." },
        { id: "f4",  name: "Tissage",            sub: "Tissages", icon: "wig",     img: "img/f4-tissage.jpg", desc: "Pose de tissage pour un volume et une longueur naturels." },
        { id: "f5",  name: "Pose de perruque",   sub: "Tissages", icon: "wig",     img: "img/f5-pose-perruque.jpg", desc: "Pose et ajustement soignés de votre perruque." },
        { id: "f6",  name: "Chignon",            sub: "Fêtes",    icon: "flower",  img: "img/f6-chignon.jpg", desc: "Chignons structurés ou souples pour toutes les occasions." },
        { id: "f7",  name: "Coiffure de mariage", sub: "Fêtes",   icon: "sparkle", img: "img/f7-coiffure-mariage.jpg", desc: "Une coiffure d'exception pour le plus beau des jours." },
        { id: "f8",  name: "Brushing",           sub: "Soins",    icon: "dryer",   img: "img/f8-brushing.jpg", desc: "Brushing lisse ou ondulé, finition brillante." },
        { id: "f9",  name: "Lissage",            sub: "Soins",    icon: "comb",    img: "img/f9-lissage.jpg", desc: "Lissage pour des cheveux souples et faciles à coiffer." },
        { id: "f10", name: "Soin & hydratation", sub: "Soins",    icon: "sparkle", img: "img/f10-soin-hydratation.jpg", desc: "Soin profond pour des cheveux nourris et protégés." },
        { id: "f11", name: "Coloration & mèches", sub: "Soins",   icon: "flower",  img: "img/f11-coloration-meches.jpg", desc: "Couleur, reflets et mèches personnalisés." }
      ]
    }
  },

  shop: {
    title: "Boutique",
    tagline: "Habillement femme",
    subs: ["Tout", "Robes", "Ensembles", "Hauts", "Jupes & pantalons", "Accessoires"],
    items: [
      { id: "p1",  name: "Robe de soirée",     sub: "Robes",             icon: "dress",  img: "img/p1-robe-soiree.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Une robe élégante pour vos soirées et cérémonies." },
      { id: "p2",  name: "Robe décontractée",  sub: "Robes",             icon: "dress",  img: "img/p2-robe-decontractee.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Légère et confortable pour tous les jours." },
      { id: "p3",  name: "Ensemble deux pièces", sub: "Ensembles",       icon: "outfit", img: "img/p3-ensemble-deux-pieces.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Haut et bas assortis, prêts à porter." },
      { id: "p4",  name: "Ensemble chic",      sub: "Ensembles",         icon: "outfit", img: "img/p4-ensemble-chic.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Un ensemble raffiné pour le bureau ou les sorties." },
      { id: "p5",  name: "Top élégant",        sub: "Hauts",             icon: "top",    img: "img/p5-top-elegant.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Un haut qui s'associe à toutes vos tenues." },
      { id: "p6",  name: "Chemisier",          sub: "Hauts",             icon: "top",    img: "img/p6-chemisier.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Coupe fluide et finitions soignées." },
      { id: "p7",  name: "Jupe",               sub: "Jupes & pantalons", icon: "skirt",  img: "img/p7-jupe.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Une jupe à la coupe flatteuse." },
      { id: "p8",  name: "Pantalon",           sub: "Jupes & pantalons", icon: "pants",  img: "img/p8-pantalon.jpg", price: "", sizes: ["S", "M", "L", "XL"], desc: "Un pantalon confortable et stylé." },
      { id: "p9",  name: "Sac à main",         sub: "Accessoires",       icon: "bag",    img: "img/p9-sac-a-main.jpg", price: "", sizes: [],                    desc: "Le complément parfait de votre tenue." },
      { id: "p10", name: "Bijoux",             sub: "Accessoires",       icon: "ring",   img: "img/p10-bijoux.jpg", price: "", sizes: [],                    desc: "Colliers, bracelets et bagues pour sublimer votre look." }
    ]
  }
};
