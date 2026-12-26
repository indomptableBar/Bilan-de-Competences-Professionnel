// Données des métiers basées sur les classifications ISCO et PCS
const JOB_DATA = {
    // Catégorie 1: Directeurs et Cadres
    "10": {
        name: "Directeurs, cadres de direction et gérants",
        description: "Direction générale, gestion stratégique, prise de décision au niveau supérieur.",
        category: "Cadre",
        requiredSkills: ["management-skills", "responsibility-level", "communication-skills"],
        educationLevel: ["1", "2"],
        experience: ["3", "4"],
        workEnvironment: ["bureau"],
        salaryRange: "Élevé",
        demand: "Moyenne"
    },
    "11": {
        name: "Directeurs généraux, cadres supérieurs et membres de l'Exécutif",
        description: "Direction d'entreprise, élaboration de stratégies, représentation légale.",
        category: "Cadre",
        requiredSkills: ["management-skills", "responsibility-level", "communication-skills", "math-skills"],
        educationLevel: ["1", "2"],
        experience: ["4"],
        workEnvironment: ["bureau"],
        salaryRange: "Très élevé",
        demand: "Moyenne"
    },
    "12": {
        name: "Directeurs de services administratifs et commerciaux",
        description: "Gestion des services administratifs, commerciaux, marketing et ventes.",
        category: "Cadre",
        requiredSkills: ["management-skills", "communication-skills", "marketing", "vente"],
        educationLevel: ["1", "2", "3"],
        experience: ["2", "3", "4"],
        workEnvironment: ["bureau"],
        salaryRange: "Élevé",
        demand: "Élevée"
    },
    "13": {
        name: "Directeurs et cadres de direction, production et services spécialisés",
        description: "Direction de la production, des opérations et des services techniques.",
        category: "Cadre",
        requiredSkills: ["management-skills", "technical-skills", "responsibility-level"],
        educationLevel: ["1", "2", "3"],
        experience: ["3", "4"],
        workEnvironment: ["bureau", "terrain", "mixte"],
        salaryRange: "Élevé",
        demand: "Élevée"
    },
    "14": {
        name: "Directeurs et gérants de l'hôtellerie, la restauration, le commerce",
        description: "Gestion d'établissements hôteliers, restaurants, commerces.",
        category: "Cadre",
        requiredSkills: ["management-skills", "communication-skills", "relation-client"],
        educationLevel: ["2", "3", "4"],
        experience: ["2", "3", "4"],
        workEnvironment: ["terrain", "mixte"],
        salaryRange: "Moyen à Élevé",
        demand: "Élevée"
    },

    // Catégorie 2: Professions intellectuelles et scientifiques
    "20": {
        name: "Professions intellectuelles et scientifiques",
        description: "Recherche, développement, conseil et expertise dans divers domaines scientifiques.",
        category: "Cadre",
        requiredSkills: ["math-skills", "analyse-donnees", "recherche"],
        educationLevel: ["1", "2"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau", "mixte"],
        salaryRange: "Moyen à Élevé",
        demand: "Élevée"
    },
    "21": {
        name: "Spécialistes des sciences techniques",
        description: "Ingénierie, R&D, expertise technique dans divers domaines.",
        category: "Cadre",
        requiredSkills: ["technical-skills", "math-skills", "programmation", "analyse-donnees"],
        educationLevel: ["1", "2", "3"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau", "terrain", "mixte"],
        salaryRange: "Élevé",
        demand: "Très élevée"
    },
    "22": {
        name: "Spécialistes de la santé",
        description: "Médecins, spécialistes médicaux, recherche médicale.",
        category: "Cadre",
        requiredSkills: ["medecine", "soins-infirmiers", "recherche"],
        educationLevel: ["1", "2"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau", "terrain"],
        salaryRange: "Élevé",
        demand: "Très élevée"
    },
    "23": {
        name: "Spécialistes de l'enseignement",
        description: "Enseignants du supérieur, formateurs spécialisés, chercheurs en pédagogie.",
        category: "Cadre",
        requiredSkills: ["enseignement", "formation", "pedagogie"],
        educationLevel: ["1", "2"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },
    "24": {
        name: "Spécialistes en administration d'entreprises",
        description: "Gestion administrative, finance, ressources humaines, stratégie d'entreprise.",
        category: "Cadre",
        requiredSkills: ["gestion-projet", "comptabilite", "rh", "administration"],
        educationLevel: ["1", "2", "3"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau"],
        salaryRange: "Élevé",
        demand: "Élevée"
    },
    "25": {
        name: "Spécialistes des technologies de l'information et des communications",
        description: "Développement logiciel, administration système, sécurité informatique, data science.",
        category: "Cadre",
        requiredSkills: ["programmation", "bases-donnees", "reseaux", "ia", "analyse-donnees"],
        educationLevel: ["1", "2", "3"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau", "tele"],
        salaryRange: "Élevé",
        demand: "Très élevée"
    },
    "26": {
        name: "Spécialistes de la justice, des sciences sociales et de la culture",
        description: "Juristes, avocats, sociologues, anthropologues, experts culturels.",
        category: "Cadre",
        requiredSkills: ["juridique", "communication", "ecriture"],
        educationLevel: ["1", "2"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau"],
        salaryRange: "Moyen à Élevé",
        demand: "Moyenne"
    },

    // Catégorie 3: Professions intermédiaires
    "30": {
        name: "Professions intermédiaires",
        description: "Techniciens, contremaîtres, professionnels qualifiés dans divers domaines.",
        category: "Technicien",
        requiredSkills: ["technical-skills", "gestion-projet"],
        educationLevel: ["3", "4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["bureau", "terrain", "mixte"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "31": {
        name: "Professions intermédiaires des sciences et techniques",
        description: "Techniciens de laboratoire, dessinateurs industriels, assistants ingénieurs.",
        category: "Technicien",
        requiredSkills: ["technical-skills", "math-skills", "analyse-donnees"],
        educationLevel: ["3", "4"],
        experience: ["1", "2", "3"],
        workEnvironment: ["bureau", "terrain", "mixte"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "32": {
        name: "Professions intermédiaires de la santé",
        description: "Infirmiers spécialisés, techniciens médicaux, assistants sociaux.",
        category: "Technicien",
        requiredSkills: ["soins-infirmiers", "sante", "social"],
        educationLevel: ["3", "4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Très élevée"
    },
    "33": {
        name: "Professions intermédiaires, finance et administration",
        description: "Comptables, assistants administratifs, gestionnaires de paie.",
        category: "Technicien",
        requiredSkills: ["comptabilite", "administration", "gestion-projet"],
        educationLevel: ["3", "4", "5"],
        experience: ["1", "2", "3"],
        workEnvironment: ["bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "34": {
        name: "Professions intermédiaires des services juridiques, des services sociaux",
        description: "Assistants juridiques, travailleurs sociaux, médiateurs.",
        category: "Technicien",
        requiredSkills: ["juridique", "social", "communication"],
        educationLevel: ["3", "4"],
        experience: ["1", "2", "3"],
        workEnvironment: ["bureau", "terrain"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },
    "35": {
        name: "Techniciens de l'information et des communications",
        description: "Techniciens informatiques, support technique, administrateurs réseau.",
        category: "Technicien",
        requiredSkills: ["programmation", "reseaux", "bases-donnees", "maintenance"],
        educationLevel: ["3", "4"],
        experience: ["1", "2", "3"],
        workEnvironment: ["bureau", "tele"],
        salaryRange: "Moyen à Élevé",
        demand: "Très élevée"
    },

    // Catégorie 4: Employés de type administratif
    "40": {
        name: "Employés de type administratif",
        description: "Secrétaires, assistants administratifs, employés de bureau.",
        category: "Employé",
        requiredSkills: ["administration", "communication", "it-skills"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "41": {
        name: "Employés de bureau",
        description: "Saisie de données, classement, gestion de fichiers.",
        category: "Employé",
        requiredSkills: ["administration", "it-skills"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2"],
        workEnvironment: ["bureau"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },
    "42": {
        name: "Employés de réception, guichetiers",
        description: "Accueil, orientation, gestion des clients et visiteurs.",
        category: "Employé",
        requiredSkills: ["relation-client", "communication"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2"],
        workEnvironment: ["bureau", "terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "43": {
        name: "Employés des services comptables et d'approvisionnement",
        description: "Comptabilité basique, gestion des stocks, commandes.",
        category: "Employé",
        requiredSkills: ["comptabilite", "administration", "math-skills"],
        educationLevel: ["4", "5"],
        experience: ["1", "2", "3"],
        workEnvironment: ["bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },

    // Catégorie 5: Personnel des services directs
    "50": {
        name: "Personnel des services directs aux particuliers, commerçants et vendeurs",
        description: "Services à la personne, commerce de détail, vente.",
        category: "Employé",
        requiredSkills: ["relation-client", "vente", "communication"],
        educationLevel: ["4", "5", "6", "7"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "51": {
        name: "Personnel des services directs aux particuliers",
        description: "Aide à domicile, services de proximité, assistance aux personnes.",
        category: "Employé",
        requiredSkills: ["social", "relation-client"],
        educationLevel: ["4", "5", "6", "7"],
        experience: ["0", "1", "2"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Très élevée"
    },
    "52": {
        name: "Commerçants et vendeurs",
        description: "Vente en magasin, commerce, relation client.",
        category: "Employé",
        requiredSkills: ["vente", "relation-client", "negociation"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "53": {
        name: "Personnel soignant",
        description: "Aides-soignants, auxiliaires de puériculture, assistants médicaux.",
        category: "Employé",
        requiredSkills: ["soins-infirmiers", "sante", "social"],
        educationLevel: ["4", "5"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Très élevée"
    },
    "54": {
        name: "Personnel des services de protection et de sécurité",
        description: "Agents de sécurité, pompiers, policiers.",
        category: "Employé",
        requiredSkills: ["securite", "relation-client"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },

    // Catégorie 6: Agriculteurs et ouvriers qualifiés
    "60": {
        name: "Agriculteurs et ouvriers qualifiés de l'agriculture",
        description: "Production agricole, élevage, gestion des exploitations.",
        category: "Ouvrier",
        requiredSkills: ["agriculture", "maintenance"],
        educationLevel: ["4", "5", "6", "7"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },
    "61": {
        name: "Agriculteurs et ouvriers qualifiés de l'agriculture commerciale",
        description: "Culture intensive, gestion des récoltes, utilisation de machines agricoles.",
        category: "Ouvrier",
        requiredSkills: ["agriculture", "mecanique"],
        educationLevel: ["4", "5", "6"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },

    // Catégorie 7: Métiers qualifiés de l'industrie et de l'artisanat
    "70": {
        name: "Métiers qualifiés de l'industrie et de l'artisanat",
        description: "Production industrielle, artisanat, fabrication de produits.",
        category: "Ouvrier",
        requiredSkills: ["mecanique", "electrique", "batiment", "production"],
        educationLevel: ["4", "5", "6"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "71": {
        name: "Métiers qualifiés du bâtiment et assimilés",
        description: "Construction, rénovation, installation de systèmes.",
        category: "Ouvrier",
        requiredSkills: ["batiment", "mecanique", "electrique"],
        educationLevel: ["4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "72": {
        name: "Métiers qualifiés de la métallurgie, de la construction mécanique",
        description: "Usinage, soudure, fabrication mécanique.",
        category: "Ouvrier",
        requiredSkills: ["mecanique", "maintenance", "production"],
        educationLevel: ["4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "73": {
        name: "Métiers qualifiés de l'artisanat et de l'imprimerie",
        description: "Artisanat d'art, imprimerie, fabrication de produits artisanaux.",
        category: "Ouvrier",
        requiredSkills: ["art", "design", "production"],
        educationLevel: ["4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },
    "74": {
        name: "Métiers de l'électricité et de l'électrotechnique",
        description: "Installation électrique, maintenance des systèmes électriques.",
        category: "Ouvrier",
        requiredSkills: ["electrique", "maintenance", "technical-skills"],
        educationLevel: ["4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "75": {
        name: "Métiers de l'alimentation, du travail sur bois, de l'habillement",
        description: "Transformation alimentaire, menuiserie, couture, fabrication de vêtements.",
        category: "Ouvrier",
        requiredSkills: ["production", "art", "maintenance"],
        educationLevel: ["4", "5"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Moyen",
        demand: "Moyenne"
    },

    // Catégorie 8: Conducteurs d'installations et ouvriers
    "80": {
        name: "Conducteurs d'installations et de machines, et ouvriers de l'assemblage",
        description: "Conduite de machines, assemblage de produits, production en série.",
        category: "Ouvrier",
        requiredSkills: ["production", "maintenance", "mecanique"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2", "3", "4"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "81": {
        name: "Conducteurs de machines et d'installations fixes",
        description: "Opération de machines industrielles, contrôle de la production.",
        category: "Ouvrier",
        requiredSkills: ["production", "maintenance", "technical-skills"],
        educationLevel: ["4", "5", "6"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "82": {
        name: "Ouvriers de l'assemblage",
        description: "Assemblage de composants, montage de produits.",
        category: "Ouvrier",
        requiredSkills: ["production", "mecanique"],
        educationLevel: ["4", "5", "6", "7"],
        experience: ["0", "1", "2", "3"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },
    "83": {
        name: "Conducteurs de véhicules et d'engins lourds",
        description: "Conduite de camions, engins de chantier, véhicules spéciaux.",
        category: "Ouvrier",
        requiredSkills: ["transport", "mecanique"],
        educationLevel: ["4", "5", "6"],
        experience: ["1", "2", "3", "4"],
        workEnvironment: ["terrain"],
        salaryRange: "Moyen",
        demand: "Élevée"
    },

    // Catégorie 9: Professions élémentaires
    "90": {
        name: "Professions élémentaires",
        description: "Travaux simples, manutention, nettoyage, services basiques.",
        category: "Ouvrier",
        requiredSkills: [],
        educationLevel: ["6", "7"],
        experience: ["0", "1", "2"],
        workEnvironment: ["terrain", "bureau"],
        salaryRange: "Faible à Moyen",
        demand: "Élevée"
    },
    "91": {
        name: "Aides de ménage",
        description: "Nettoyage, entretien des locaux, services domestiques.",
        category: "Ouvrier",
        requiredSkills: [],
        educationLevel: ["6", "7"],
        experience: ["0", "1", "2"],
        workEnvironment: ["terrain"],
        salaryRange: "Faible",
        demand: "Élevée"
    },
    "92": {
        name: "Manoeuvres de l'agriculture, de la pêche et de la sylviculture",
        description: "Travaux agricoles manuels, pêche, exploitation forestière.",
        category: "Ouvrier",
        requiredSkills: ["agriculture"],
        educationLevel: ["6", "7"],
        experience: ["0", "1", "2"],
        workEnvironment: ["terrain"],
        salaryRange: "Faible",
        demand: "Moyenne"
    },
    "93": {
        name: "Manoeuvres des mines, du bâtiment et des travaux publics",
        description: "Travaux manuels dans la construction, les mines, les travaux publics.",
        category: "Ouvrier",
        requiredSkills: ["batiment", "mecanique"],
        educationLevel: ["6", "7"],
        experience: ["0", "1", "2"],
        workEnvironment: ["terrain"],
        salaryRange: "Faible à Moyen",
        demand: "Élevée"
    }
};

// Mapping des compétences aux codes ISCO
const SKILL_TO_ISCO = {
    // Compétences Administratives
    "gestion-projet": ["12", "13", "14", "24", "33", "34", "43"],
    "comptabilite": ["24", "33", "43"],
    "rh": ["24", "33"],
    "logistique": ["13", "33", "83"],
    "administration": ["12", "24", "33", "40", "41", "43", "44"],
    "juridique": ["26", "34"],

    // Compétences Informatique
    "programmation": ["25", "35", "72"],
    "web-design": ["25", "35", "73"],
    "bases-donnees": ["25", "35"],
    "reseaux": ["25", "35", "74"],
    "analyse-donnees": ["20", "21", "25", "31", "35"],
    "ia": ["25"],

    // Compétences Santé
    "soins-infirmiers": ["22", "32", "53"],
    "medecine": ["22"],
    "social": ["26", "32", "34", "51", "53"],
    "psychologie": ["26", "34"],
    "pharmacie": ["22"],
    "urgences": ["54"],

    // Compétences Technique
    "mecanique": ["13", "31", "71", "72", "80", "81", "82", "83", "93"],
    "electrique": ["31", "72", "74", "80", "81"],
    "batiment": ["71", "74", "80", "83", "93"],
    "maintenance": ["31", "71", "72", "74", "80", "81", "82"],
    "production": ["13", "31", "70", "71", "72", "74", "75", "80", "81", "82"],
    "qualite": ["31", "72", "80", "81"],

    // Compétences Éducation
    "enseignement": ["23", "42"],
    "formation": ["23", "42"],
    "coaching": ["23", "42"],
    "pedagogie": ["23", "42"],
    "conseil": ["24", "25", "26"],

    // Compétences Commerce
    "vente": ["14", "50", "52"],
    "marketing": ["12", "14", "52"],
    "negociation": ["14", "52"],
    "relation-client": ["14", "42", "50", "51", "52", "54"],
    "achats": ["14", "52"],

    // Compétences Art
    "design": ["26", "73", "75"],
    "communication": ["12", "26", "42", "50", "52"],
    "ecriture": ["26", "42"],
    "musique": ["26"],
    "arts": ["26", "73", "75"],

    // Autres Compétences
    "agriculture": ["60", "61", "62", "63", "92"],
    "transport": ["83", "93"],
    "securite": ["54", "93"],
    "environnement": ["60", "61"],
    "recherche": ["20", "21", "22", "23", "24", "25", "26"]
};

// Mapping des questions simples aux compétences
const SIMPLE_QUESTIONS_MAPPING = {
    "education-level": {
        "1": ["math-skills", "analyse-donnees", "recherche"],
        "2": ["management-skills", "communication-skills", "responsibility-level"],
        "3": ["technical-skills", "gestion-projet"],
        "4": ["administration", "relation-client"],
        "5": ["production", "maintenance"],
        "6": ["administration"],
        "7": []
    },
    "experience": {
        "0": [],
        "1": ["it-skills"],
        "2": ["gestion-projet", "communication-skills"],
        "3": ["management-skills", "responsibility-level"],
        "4": ["management-skills", "responsibility-level", "strategic-planning"]
    },
    "main-domain": {
        "administration": ["gestion-projet", "comptabilite", "rh", "administration", "juridique"],
        "sante": ["soins-infirmiers", "medecine", "social", "psychologie", "pharmacie", "urgences"],
        "technique": ["mecanique", "electrique", "batiment", "maintenance", "production", "qualite"],
        "commerce": ["vente", "marketing", "negociation", "relation-client", "achats"],
        "education": ["enseignement", "formation", "coaching", "pedagogie", "conseil"],
        "art": ["design", "communication", "ecriture", "musique", "arts"],
        "informatique": ["programmation", "web-design", "bases-donnees", "reseaux", "analyse-donnees", "ia"],
        "bâtiment": ["batiment", "mecanique", "electrique", "maintenance"],
        "industrie": ["production", "maintenance", "mecanique", "electrique", "qualite"],
        "autre": []
    },
    "it-skills": {
        "0": [],
        "1": ["it-skills"],
        "2": ["it-skills", "programmation", "bases-donnees"],
        "3": ["it-skills", "programmation", "bases-donnees", "reseaux", "analyse-donnees"]
    },
    "management-skills": {
        "0": [],
        "1": ["gestion-projet"],
        "2": ["gestion-projet", "management-skills"],
        "3": ["gestion-projet", "management-skills", "responsibility-level"]
    },
    "language-skills": {
        "0": [],
        "1": ["communication"],
        "2": ["communication", "relation-client"],
        "3": ["communication", "relation-client", "negociation"]
    },
    "technical-skills": {
        "0": [],
        "1": ["mecanique", "electrique"],
        "2": ["mecanique", "electrique", "batiment", "maintenance"],
        "3": ["mecanique", "electrique", "batiment", "maintenance", "production"],
        "4": ["mecanique", "electrique", "batiment", "maintenance", "production", "qualite"]
    },
    "work-preference": {
        "bureau": ["administration", "it-skills", "gestion-projet", "comptabilite"],
        "terrain": ["batiment", "mecanique", "electrique", "maintenance", "production", "agriculture", "transport"],
        "mixte": ["gestion-projet", "management-skills", "relation-client", "vente"],
        "tele": ["programmation", "bases-donnees", "reseaux", "analyse-donnees"]
    },
    "contract-type": {
        "cdi": ["responsibility-level", "management-skills"],
        "cdd": ["gestion-projet"],
        "freelance": ["management-skills", "responsibility-level", "communication-skills"],
        "temp": ["production", "maintenance", "mecanique"],
        "indifferent": []
    },
    "training-willingness": {
        "0": [],
        "1": ["it-skills", "communication"],
        "2": ["technical-skills", "gestion-projet", "management-skills"],
        "3": ["recherche", "analyse-donnees", "programmation"]
    },
    "communication-skills": {
        "0": [],
        "1": ["communication"],
        "2": ["communication", "relation-client"],
        "3": ["communication", "relation-client", "negociation"]
    },
    "math-skills": {
        "0": [],
        "1": ["math-skills"],
        "2": ["math-skills", "analyse-donnees"],
        "3": ["math-skills", "analyse-donnees", "recherche"]
    },
    "creative-skills": {
        "0": [],
        "1": ["design", "communication"],
        "2": ["design", "communication", "ecriture", "arts"],
        "3": ["design", "communication", "ecriture", "arts", "musique"]
    },
    "work-style": {
        "alone": ["recherche", "analyse-donnees", "programmation"],
        "team": ["gestion-projet", "management-skills", "communication-skills"],
        "mix": ["relation-client", "vente", "negociation"]
    },
    "responsibility-level": {
        "0": [],
        "1": ["gestion-projet"],
        "2": ["gestion-projet", "management-skills"],
        "3": ["gestion-projet", "management-skills", "responsibility-level"]
    }
};

// Catégories de métiers
const JOB_CATEGORIES = {
    "Cadre": {
        name: "Cadres et Professions Intellectuelles Supérieures",
        description: "Métiers de direction, gestion, expertise et recherche.",
        color: "#3498db"
    },
    "Technicien": {
        name: "Techniciens et Professions Intermédiaires",
        description: "Métiers techniques nécessitant une qualification spécifique.",
        color: "#2ecc71"
    },
    "Employé": {
        name: "Employés",
        description: "Métiers administratifs, commerciaux et de services.",
        color: "#e74c3c"
    },
    "Ouvrier": {
        name: "Ouvriers",
        description: "Métiers manuels et de production.",
        color: "#f39c12"
    }
};

// Niveaux d'éducation
const EDUCATION_LEVELS = {
    "1": "Bac+5 ou plus (Master, Doctorat)",
    "2": "Bac+3/4 (Licence, Maîtrise)",
    "3": "Bac+2 (BTS, DUT)",
    "4": "Bac général, technologique ou professionnel",
    "5": "CAP / BEP",
    "6": "BEPC / Brevet des collèges",
    "7": "Aucun diplôme"
};

// Expérience
const EXPERIENCE_LEVELS = {
    "0": "Aucune expérience",
    "1": "Moins de 1 an",
    "2": "1 à 5 ans",
    "3": "5 à 10 ans",
    "4": "Plus de 10 ans"
};

// Environnements de travail
const WORK_ENVIRONMENTS = {
    "bureau": "Bureau",
    "terrain": "Terrain",
    "mixte": "Mixte (Bureau + Terrain)",
    "tele": "Télétravail"
};

// Export pour utilisation dans app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        JOB_DATA,
        SKILL_TO_ISCO,
        SIMPLE_QUESTIONS_MAPPING,
        JOB_CATEGORIES,
        EDUCATION_LEVELS,
        EXPERIENCE_LEVELS,
        WORK_ENVIRONMENTS
    };
}
