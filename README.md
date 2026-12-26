# Interface Web - Bilan de Compétences Professionnel

Une application web pour aider les personnes qui desir un changement à identifier les métiers qui correspondent à leurs compétences et aspirations professionnelles.
C'est gratuit et 15 questions cela vous donne une orientation facile !

https://indomptablebar.github.io/Bilan-de-Competences-Professionnel/


<img src="background.png" align="center"/>


## Structure du Projet

```
web-interface/
├── index.html          # Page principale avec les questionnaires
├── styles.css          # Styles CSS pour l'interface
├── app.js              # Logique principale de l'application
├── data.js             # Données des métiers et mappings des compétences
└── README.md           # Ce fichier
```

## Fonctionnalités

### 1. Questionnaire Simple (15 questions)
- Évalue rapidement le profil de l'utilisateur
- Questions sur :
  - Niveau d'études
  - Expérience professionnelle
  - Domaine de compétence principal
  - Compétences informatiques
  - Compétences en gestion
  - Compétences linguistiques
  - Compétences techniques
  - Préférences de travail
  - Type de contrat recherché
  - Volonté de formation
  - Compétences en communication
  - Compétences en mathématiques
  - Compétences créatives
  - Style de travail
  - Niveau de responsabilité souhaité

### 2. Analyse Avancée
- Sélection de compétences spécifiques parmi 8 catégories :
  - Compétences Administratives
  - Compétences Informatique & Numérique
  - Compétences Santé & Social
  - Compétences Technique & Industrie
  - Compétences Éducation & Formation
  - Compétences Commerce & Vente
  - Compétences Art & Culture
  - Autres Compétences

### 3. Système de Recommandation
- Correspondance entre compétences et métiers (classification ISCO)
- Calcul de score de correspondance
- Affichage des métiers par catégorie
- Filtrage par niveau d'éducation, expérience, environnement de travail
- Indication du pourcentage de correspondance

## Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles et mise en page responsive
- **JavaScript (ES6+)** : Logique de l'application
- **Aucun framework** : Application légère et autonome

## Données

Les données sont basées sur :
- Classification ISCO (International Standard Classification of Occupations)
- Classification PCS (Professions et Catégories Socioprofessionnelles)
- Données INSEE et Enquête Emploi en Continu 2023

### Structure des données

#### Métiers (JOB_DATA)
Chaque métier est défini par :
- `name` : Nom du métier
- `description` : Description du métier
- `category` : Catégorie (Cadre, Technicien, Employé, Ouvrier)
- `requiredSkills` : Compétences requises
- `educationLevel` : Niveaux d'éducation acceptés
- `experience` : Niveaux d'expérience acceptés
- `workEnvironment` : Environnements de travail
- `salaryRange` : Fourchette de salaire
- `demand` : Demande sur le marché

#### Mapping des Compétences (SKILL_TO_ISCO)
Mapping entre les compétences sélectionnées et les codes ISCO des métiers.

#### Mapping des Questions (SIMPLE_QUESTIONS_MAPPING)
Mapping entre les réponses du questionnaire simple et les compétences.

## Installation et Utilisation

### Méthode 1 : Ouverture directe
1. Ouvrir le fichier `index.html` dans un navigateur web
2. L'application fonctionne localement sans serveur

### Méthode 2 : Avec un serveur local
```bash
# Avec Python 3
python3 -m http.server 8000

# Avec Node.js (nécessite npm)
npx serve

# Avec PHP
php -S localhost:8000
```

Puis ouvrir `http://localhost:8000` dans votre navigateur.

### Méthode 3 : Déploiement
Copier les fichiers sur un serveur web (Apache, Nginx, etc.).

## Personnalisation

### Ajouter un nouveau métier
1. Ajouter une nouvelle entrée dans `JOB_DATA` dans `data.js`
2. Mettre à jour `SKILL_TO_ISCO` pour lier les compétences au nouveau métier

### Ajouter une nouvelle compétence
1. Ajouter la compétence dans les questionnaires (HTML)
2. Ajouter la compétence dans `SKILL_TO_ISCO` avec les métiers correspondants

### Modifier les questions
Modifier le fichier `index.html` pour ajouter/supprimer/modifier les questions.

## Compatibilité

- Chrome (recommandé)
- Firefox
- Safari
- Edge
- Mobile (responsive design)

## Contribuer

1. Forker le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/nouvelle-fonctionnalité`)
3. Commiter vos changements (`git commit -m 'Ajout de la nouvelle fonctionnalité'`)
4. Pousser vers la branche (`git push origin feature/nouvelle-fonctionnalité`)
5. Ouvrir une Pull Request

## Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, modifier et distribuer.

## Remerciements

- INSEE pour les données statistiques
- ILO (International Labour Organization) pour la classification ISCO
- Tous les contributeurs qui améliorent ce projet

---

**Note** : Cette application est conçue pour fournir des orientations générales. Pour un bilan de compétences professionnel complet, il est recommandé de consulter un conseiller en orientation ou un professionnel des ressources humaines.
