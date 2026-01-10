// gameData.js — Château de Dracula (version propre et stable)

window.gameData = {

  // =====================================================
  // 1. PERSONNAGES
  // =====================================================
  characters: {
    dracula: {
      name: "Comte Dracula",
      startLocation: "portail",
      hp: 30,
      maxHp: 30,
      stats: { rapidite: 12, force: 15, habilete: 14, psi: 20 },
      inventory: ["chevaliere"]
    },

    jonathan: {
      name: "Jonathan Harker",
      startLocation: "allee",
      hp: 20,
      maxHp: 20,
      stats: { rapidite: 10, courage: 12, force: 10, habilete: 11, charme: 10 },
      inventory: ["journal", "montre"]
    }
  },

  // =====================================================
  // 2. LIEUX
  // =====================================================
  locations: {

    "portail": {
      image: "img/crypte.jpg",
      title: "Portail du château",
      description: "D’immenses grilles de fer forgé barrent l’entrée du domaine.",
      choices: [
        { text: "S’engager dans l’allée", destination: "allee" }
      ]
    },

   "allee": {
      image: "img/allee_chateau.jpg",  
      title: "Allée du château",
      description: "Une allée sombre bordée d’arbres morts.",
      choices: [
        { text: "Avancer vers la cour", destination: "cour-honneur" },
        { text: "Revenir au portail", destination: "portail" }
      ]
    },

    "cour-honneur": {
      image: "img/cour_interieure.jpg",
      title: "Cour d’honneur",
      description: "La façade du château se dresse devant vous.",
      choices: [
        { text: "Entrer dans le château", destination: "vestibule" },
        { text: "Aller au jardin", destination: "jardin-contrebas" },
        { text: "Entrer dans la chapelle", destination: "chapelle-chateau" }
      ]
    },

    "vestibule": {
      image: "img/vestibule.JPG",
      title: "Vestibule",
      description: "Un vaste hall aux armures silencieuses.",
      choices: [
        { text: "Monter à la galerie ouest", destination: "galerie-ouest" },
        { text: "Aller à la salle de musique", destination: "salle-musique" },
        { text: "Sortir dans la cour", destination: "cour-honneur" }
      ]
    },

    "galerie-ouest": {
      image: "img/galerie_ouest.JPG",
      title: "Galerie ouest",
      description: "Des portraits semblent vous observer.",
      choices: [
        { text: "Aller au boudoir", destination: "boudoir-mortuaire" },
        { text: "Aller au cabinet de cire", destination: "cabinet-cire" }
      ]
    },

    "cabinet-cire": {
      image: "img/cabinet_cire.JPG",
      title: "Cabinet de cire",
      description: "Des figures de cire figées dans la souffrance.",
      choices: [
        { text: "Examiner les mannequins", destination: "examiner-mannequins" },
        { text: "Retour à la galerie", destination: "galerie-ouest" }
      ]
    },

    "boudoir-mortuaire": {
      image: "img/boudoir_mortuaire.JPG",
      title: "Boudoir mortuaire",
      description: "Trois cercueils noirs reposent dans une pièce raffinée.",
      choices: [
        { text: "Examiner les cercueils", destination: "examiner-cercueils" },
        { text: "Retour à la galerie", destination: "galerie-ouest" }
      ]
    },

    "salle-musique": {
      image: "img/salle_musique.JPG",
      title: "Salle de musique",
      description: "Un piano poussiéreux trône au centre.",
      choices: [
        { text: "Examiner le piano", destination: "examiner-piano" },
        { text: "Retour au vestibule", destination: "vestibule" }
      ]
    },

    "chapelle-chateau": {
      image: "img/chapelle_chateau.JPG",
      title: "Chapelle du château",
      description: "Un autel profané baigne dans une lumière blafarde.",
      choices: [
        { text: "Retour à la cour", destination: "cour-honneur" }
      ]
    },

    "jardin-contrebas": {
      image: "img/jardin_contrebas.JPG",
      title: "Jardin en contrebas",
      description: "Des plantes vénéneuses envahissent les lieux.",
      choices: [
        { text: "Explorer le caveau", destination: "caveau-famille" },
        { text: "Retourner à la cour", destination: "cour-honneur" }
      ]
    },

    "cimetiere": {
      image: "img/cimetiere.JPG",
      title: "Cimetière",
      description: "Des tombes anciennes émergent de la brume.",
      choices: [
        { text: "Entrer dans la crypte", destination: "crypte-dracula" }
      ]
    },

    "caveau-famille": {
      image: "img/caveau_famille.JPG",
      title: "Caveau familial",
      description: "Les ancêtres du comte reposent ici.",
      choices: [
        { text: "Descendre plus profond", destination: "dedale-necrophages" },
        { text: "Remonter au cimetière", destination: "cimetiere" }
      ]
    },

    "dedale-necrophages": {
      image: "img/dedale_necrophages.JPG",
      title: "Dédale des nécrophages",
      description: "Un labyrinthe de tunnels infects.",
      choices: [
        { text: "Explorer", destination: "explorer-dedale" },
        { text: "Fuir", destination: "caveau-famille" }
      ]
    },

    "crypte-dracula": {
      image: "img/crypte_dracula.JPG",
      title: "Crypte de Dracula",
      description: "Le sarcophage est vide.",
      choices: [
        { text: "Examiner le sarcophage", destination: "examiner-sarcophage" },
        { text: "Sortir vers le cimetière", destination: "cimetiere" }
      ]
    },

    "examiner-sarcophage": {
      image: "img/crypte.JPG",
      title: "Le sarcophage",
      description: "Le fond résonne creux.",
      choices: [
        {
          text: "Chercher un mécanisme",
          action: "test",
          stat: "habilete",
          winDest: "dedale-necrophages",
          loseDest: "crypte-dracula"
        },
        { text: "Refermer", destination: "crypte-dracula" }
      ]
    },

    "examiner-mannequins": {
      image: "img/cabinet_cire.JPG",
      title: "Mannequins de cire",
      description: "L’un cache une gousse d’ail.",
      choices: [
        { text: "Prendre l’ail", action: "gainItem", item: "ail", destination: "cabinet-cire" },
        { text: "Retour", destination: "cabinet-cire" }
      ]
    },

    "examiner-cercueils": {
      image: "img/boudoir_mortuaire.JPG",
      title: "Les cercueils",
      description: "Une épouse de Dracula s’éveille.",
      choices: [
        { text: "Combattre", destination: "combat-epouse" },
        { text: "Fuir", destination: "boudoir-mortuaire" }
      ]
    },

    "examiner-piano": {
      image: "img/salle_musique.JPG",
      title: "Le piano",
      description: "Une partition maudite.",
      choices: [
        { text: "Jouer", destination: "fantome-opera" },
        { text: "Reculer", destination: "salle-musique" }
      ]
    }
  },

  // =====================================================
  // 3. ENNEMIS
  // =====================================================
  enemies: {
    zombie: {
      name: "Zombie",
      hp: 12,
      force: 8,
      habilete: 6,
      image: "img/zombie.JPG"
    },
    loup: {
      name: "Loup des Carpates",
      hp: 20,
      force: 10,
      habilete: 8,
      image: "img/loup.JPG"
    },
    necrophage: {
      name: "Nécrophage",
      hp: 18,
      force: 11,
      habilete: 9,
      image: "img/necrophage.JPG"
    },
    epouse: {
      name: "Épouse de Dracula",
      hp: 25,
      force: 14,
      habilete: 12,
      image: "img/epouse_dracula.JPG"
    },
    van_helsing: {
      name: "Van Helsing",
      hp: 40,
      force: 12,
      habilete: 16,
      image: "img/van_helsing.JPG"
    }
  },

  // =====================================================
  // 4. OBJETS
  // =====================================================
  items: {
    pieu: {
      name: "Pieu en bois",
      description: "Indispensable pour tuer un vampire.",
      type: "weapon"
    },
    ail: {
      name: "Gousse d’ail",
      description: "Repousse les créatures de la nuit.",
      type: "protection"
    },
    cle_argent: {
      name: "Clé en argent",



      description: "Ouvre un passage ancien.",
      type: "key"
    },
    chevaliere: {
      name: "Chevalière",
      description: "Symbole du pouvoir vampirique.",
      type: "artefact"
    }
  }
};