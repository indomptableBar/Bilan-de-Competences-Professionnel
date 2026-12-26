// Variables globales
let currentQuestion = 1;
let totalQuestions = 15;
let userSkills = new Set();
let userResponses = {};
let currentMode = 'simple';

// DOM Elements
const simpleQuestionnaire = document.getElementById('simple-questionnaire');
const advancedQuestionnaire = document.getElementById('advanced-questionnaire');
const resultsSection = document.getElementById('results-section');
const loading = document.getElementById('loading');
const simpleModeBtn = document.getElementById('simple-mode');
const advancedModeBtn = document.getElementById('advanced-mode');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitSimpleBtn = document.getElementById('submit-simple');
const submitAdvancedBtn = document.getElementById('submit-advanced');
const restartBtn = document.getElementById('restart-btn');
const resultsContent = document.getElementById('results-content');

// Initialisation
function init() {
    // Gestion des modes
    simpleModeBtn.addEventListener('click', () => switchMode('simple'));
    advancedModeBtn.addEventListener('click', () => switchMode('advanced'));

    // Navigation du questionnaire simple
    prevBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', showNextQuestion);

    // Soumission des formulaires
    document.getElementById('simple-form').addEventListener('submit', handleSimpleSubmit);
    document.getElementById('submit-advanced').addEventListener('click', handleAdvancedSubmit);

    // Bouton recommencer
    restartBtn.addEventListener('click', restartQuiz);

    // Initialisation du questionnaire simple
    updateQuestionVisibility();
    updateProgressBar();

    // Chargement des compétences sélectionnées dans le mode avancé
    loadAdvancedSkills();
}

// Changement de mode
function switchMode(mode) {
    currentMode = mode;
    
    // Mise à jour des boutons
    simpleModeBtn.classList.toggle('active', mode === 'simple');
    advancedModeBtn.classList.toggle('active', mode === 'advanced');

    // Affichage des sections
    simpleQuestionnaire.classList.toggle('hidden', mode !== 'simple');
    advancedQuestionnaire.classList.toggle('hidden', mode !== 'advanced');
    resultsSection.classList.add('hidden');

    // Réinitialisation
    resetQuiz();
}

// Réinitialisation du quiz
function resetQuiz() {
    currentQuestion = 1;
    userSkills = new Set();
    userResponses = {};
    
    // Réinitialisation du formulaire simple
    const simpleForm = document.getElementById('simple-form');
    simpleForm.reset();
    
    // Réinitialisation des cases à cocher dans le mode avancé
    const checkboxes = document.querySelectorAll('input[name="skills"]');
    checkboxes.forEach(cb => cb.checked = false);
    
    // Réinitialisation de l'affichage
    updateQuestionVisibility();
    updateProgressBar();
    
    // Masquage des résultats
    resultsSection.classList.add('hidden');
}

// Recommencer le quiz
function restartQuiz() {
    switchMode(currentMode);
}

// Mise à jour de la visibilité des questions
function updateQuestionVisibility() {
    const questions = document.querySelectorAll('.question');
    
    questions.forEach((question, index) => {
        const questionNumber = parseInt(question.getAttribute('data-question'));
        question.style.display = (questionNumber === currentQuestion) ? 'block' : 'none';
    });

    // Mise à jour des boutons de navigation
    prevBtn.disabled = currentQuestion === 1;
    nextBtn.style.display = (currentQuestion === totalQuestions) ? 'none' : 'inline-block';
    submitSimpleBtn.style.display = (currentQuestion === totalQuestions) ? 'inline-block' : 'none';
}

// Mise à jour de la barre de progression
function updateProgressBar() {
    const progress = (currentQuestion / totalQuestions) * 100;
    const progressBar = document.querySelector('.progress-bar');
    
    if (!progressBar) {
        // Création de la barre de progression si elle n'existe pas
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-container';
        progressContainer.innerHTML = '<div class="progress-bar" style="width: 0%"></div>';
        simpleQuestionnaire.insertBefore(progressContainer, simpleQuestionnaire.firstChild.nextSibling);
    }
    
    const bar = document.querySelector('.progress-bar');
    if (bar) {
        bar.style.width = `${progress}%`;
    }
}

// Affichage de la question suivante
function showNextQuestion() {
    if (currentQuestion < totalQuestions) {
        currentQuestion++;
        updateQuestionVisibility();
        updateProgressBar();
    }
}

// Affichage de la question précédente
function showPreviousQuestion() {
    if (currentQuestion > 1) {
        currentQuestion--;
        updateQuestionVisibility();
        updateProgressBar();
    }
}

// Chargement des compétences dans le mode avancé
function loadAdvancedSkills() {
    const checkboxes = document.querySelectorAll('input[name="skills"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                userSkills.add(this.value);
            } else {
                userSkills.delete(this.value);
            }
        });
    });
}

// Soumission du questionnaire simple
function handleSimpleSubmit(e) {
    e.preventDefault();
    
    // Affichage du chargement
    loading.classList.remove('hidden');
    
    // Récupération des réponses
    const form = e.target;
    const formData = new FormData(form);
    
    userResponses = {};
    userSkills = new Set();
    
    // Traitement des réponses
    for (let [key, value] of formData.entries()) {
        userResponses[key] = value;
        
        // Mapping des réponses aux compétences
        if (SIMPLE_QUESTIONS_MAPPING[key] && SIMPLE_QUESTIONS_MAPPING[key][value]) {
            SIMPLE_QUESTIONS_MAPPING[key][value].forEach(skill => {
                userSkills.add(skill);
            });
        }
    }
    
    // Ajout des compétences basées sur le domaine principal
    if (userResponses['main-domain']) {
        SIMPLE_QUESTIONS_MAPPING['main-domain'][userResponses['main-domain']].forEach(skill => {
            userSkills.add(skill);
        });
    }
    
    // Calcul des résultats
    setTimeout(() => {
        calculateResults();
        loading.classList.add('hidden');
    }, 1000);
}

// Soumission du questionnaire avancé
function handleAdvancedSubmit() {
    // Affichage du chargement
    loading.classList.remove('hidden');
    
    // Récupération des compétences sélectionnées
    const checkboxes = document.querySelectorAll('input[name="skills"]:checked');
    userSkills = new Set();
    
    checkboxes.forEach(checkbox => {
        userSkills.add(checkbox.value);
    });
    
    // Calcul des résultats
    setTimeout(() => {
        calculateResults();
        loading.classList.add('hidden');
    }, 1000);
}

// Calcul des résultats
function calculateResults() {
    // Conversion du Set en tableau
    const skillsArray = Array.from(userSkills);
    
    // Trouver les métiers correspondants
    const matchingJobs = {};
    
    // Pour chaque compétence, trouver les métiers correspondants
    skillsArray.forEach(skill => {
        if (SKILL_TO_ISCO[skill]) {
            SKILL_TO_ISCO[skill].forEach(jobCode => {
                if (JOB_DATA[jobCode]) {
                    if (!matchingJobs[jobCode]) {
                        matchingJobs[jobCode] = {
                            job: JOB_DATA[jobCode],
                            matchingSkills: new Set(),
                            score: 0
                        };
                    }
                    matchingJobs[jobCode].matchingSkills.add(skill);
                }
            });
        }
    });
    
    // Calcul du score pour chaque métier
    const jobsWithScores = [];
    
    for (const jobCode in matchingJobs) {
        const match = matchingJobs[jobCode];
        const job = match.job;
        
        // Calcul du score basé sur le nombre de compétences correspondantes
        let score = match.matchingSkills.size;
        
        // Bonus pour les compétences rares ou très demandées
        const rareSkills = ['programmation', 'ia', 'analyse-donnees', 'medecine', 'juridique'];
        rareSkills.forEach(rareSkill => {
            if (match.matchingSkills.has(rareSkill)) {
                score += 2;
            }
        });
        
        // Bonus pour l'expérience et l'éducation
        if (currentMode === 'simple') {
            if (userResponses['education-level'] && job.educationLevel.includes(userResponses['education-level'])) {
                score += 1;
            }
            if (userResponses['experience'] && job.experience.includes(userResponses['experience'])) {
                score += 1;
            }
        }
        
        jobsWithScores.push({
            code: jobCode,
            job: job,
            matchingSkills: Array.from(match.matchingSkills),
            score: score
        });
    }
    
    // Tri par score décroissant
    jobsWithScores.sort((a, b) => b.score - a.score);
    
    // Affichage des résultats
    displayResults(jobsWithScores, skillsArray);
}

// Affichage des résultats
function displayResults(jobsWithScores, skillsArray) {
    // Masquage des questionnaires
    simpleQuestionnaire.classList.add('hidden');
    advancedQuestionnaire.classList.add('hidden');
    
    // Affichage de la section résultats
    resultsSection.classList.remove('hidden');
    
    // Génération du contenu des résultats
    let resultsHTML = '';
    
    // Résumé des compétences
    resultsHTML += `
        <div class="results-summary">
            <h2>Vos Compétences Identifiées</h2>
            <p>Nous avons identifié ${skillsArray.length} compétence(s) correspondante(s) à votre profil.</p>
            <div class="skill-tags">
    `;
    
    // Affichage des compétences
    skillsArray.slice(0, 10).forEach(skill => {
        const skillNames = {
            'gestion-projet': 'Gestion de projet',
            'comptabilite': 'Comptabilité',
            'rh': 'Ressources Humaines',
            'logistique': 'Logistique',
            'administration': 'Administration',
            'juridique': 'Juridique',
            'programmation': 'Programmation',
            'web-design': 'Design Web',
            'bases-donnees': 'Bases de données',
            'reseaux': 'Réseaux',
            'analyse-donnees': 'Analyse de données',
            'ia': 'Intelligence Artificielle',
            'soins-infirmiers': 'Soins infirmiers',
            'medecine': 'Médecine',
            'social': 'Travail social',
            'psychologie': 'Psychologie',
            'pharmacie': 'Pharmacie',
            'urgences': 'Urgences / Secours',
            'mecanique': 'Mécanique',
            'electrique': 'Électricité',
            'batiment': 'Bâtiment',
            'maintenance': 'Maintenance',
            'production': 'Production',
            'qualite': 'Contrôle qualité',
            'enseignement': 'Enseignement',
            'formation': 'Formation',
            'coaching': 'Coaching',
            'pedagogie': 'Pédagogie',
            'conseil': 'Conseil',
            'vente': 'Vente',
            'marketing': 'Marketing',
            'negociation': 'Négociation',
            'relation-client': 'Relation client',
            'achats': 'Achats',
            'design': 'Design graphique',
            'communication': 'Communication',
            'ecriture': 'Écriture',
            'musique': 'Musique',
            'arts': 'Arts plastiques',
            'agriculture': 'Agriculture',
            'transport': 'Transport',
            'securite': 'Sécurité',
            'environnement': 'Environnement',
            'recherche': 'Recherche',
            'it-skills': 'Compétences informatiques',
            'management-skills': 'Management',
            'communication-skills': 'Communication',
            'math-skills': 'Mathématiques',
            'creative-skills': 'Créativité',
            'responsibility-level': 'Responsabilité'
        };
        
        const skillName = skillNames[skill] || skill;
        resultsHTML += `<span class="skill-tag">${skillName}</span>`;
    });
    
    resultsHTML += `
            </div>
        </div>
    `;
    
    // Affichage par catégories
    resultsHTML += `<div class="category-results">`;
    
    // Filtrer les métiers par catégorie
    const categories = {};
    jobsWithScores.forEach(jobWithScore => {
        const category = jobWithScore.job.category;
        if (!categories[category]) {
            categories[category] = [];
        }
        categories[category].push(jobWithScore);
    });
    
    // Affichage par catégorie
    for (const category in categories) {
        if (JOB_CATEGORIES[category]) {
            resultsHTML += `
                <h3 style="color: ${JOB_CATEGORIES[category].color}">
                    ${JOB_CATEGORIES[category].name}
                </h3>
                <p>${JOB_CATEGORIES[category].description}</p>
                <div class="jobs-list">
            `;
            
            categories[category].slice(0, 5).forEach(jobWithScore => {
                const job = jobWithScore.job;
                const matchPercentage = Math.min(100, Math.round((jobWithScore.score / 10) * 100));
                
                resultsHTML += `
                    <div class="job-card">
                        <h3>${job.name} <span class="match-percentage">${matchPercentage}%</span></h3>
                        <div class="job-code">Code ISCO: ${jobWithScore.code}</div>
                        <p class="job-description">${job.description}</p>
                        <div class="job-meta">
                            <span>📚 ${EDUCATION_LEVELS[job.educationLevel[0]] || 'Tout niveau'}</span>
                            <span>💼 ${EXPERIENCE_LEVELS[job.experience[0]] || 'Toute expérience'}</span>
                            <span>🌍 ${job.workEnvironment.map(env => WORK_ENVIRONMENTS[env] || env).join(' / ')}</span>
                            <span>💰 ${job.salaryRange}</span>
                            <span>📈 ${job.demand}</span>
                        </div>
                        <div class="matching-skills">
                            <strong>Compétences correspondantes:</strong>
                            ${jobWithScore.matchingSkills.map(skill => {
                                const skillName = {
                                    'gestion-projet': 'Gestion de projet',
                                    'comptabilite': 'Comptabilité',
                                    'rh': 'Ressources Humaines',
                                    'administration': 'Administration',
                                    'programmation': 'Programmation',
                                    'analyse-donnees': 'Analyse de données',
                                    'soins-infirmiers': 'Soins infirmiers',
                                    'mecanique': 'Mécanique',
                                    'electrique': 'Électricité',
                                    'batiment': 'Bâtiment',
                                    'vente': 'Vente',
                                    'relation-client': 'Relation client'
                                }[skill] || skill;
                                return `<span class="skill-tag">${skillName}</span>`;
                            }).join('')}
                        </div>
                    </div>
                `;
            });
            
            resultsHTML += `
                </div>
            `;
        }
    }
    
    resultsHTML += `</div>`;
    
    // Si aucun métier n'a été trouvé
    if (jobsWithScores.length === 0) {
        resultsHTML += `
            <div class="no-results">
                <h3>Aucun métier ne correspond exactement à votre profil</h3>
                <p>Cela peut signifier que :</p>
                <ul>
                    <li>Vos compétences sont très spécifiques</li>
                    <li>Vous avez un profil très polyvalent</li>
                    <li>Vous pourriez envisager une formation complémentaire</li>
                </ul>
                <p>Nous vous recommandons d'explorer les métiers dans les catégories suivantes :</p>
                <div class="recommended-categories">
                    <div class="job-card">
                        <h3>📊 Administration / Gestion</h3>
                        <p>Métiers nécessitant des compétences organisationnelles et de gestion.</p>
                    </div>
                    <div class="job-card">
                        <h3>💻 Informatique / Numérique</h3>
                        <p>Métiers en forte demande avec des perspectives d'évolution intéressantes.</p>
                    </div>
                    <div class="job-card">
                        <h3>🏥 Santé / Social</h3>
                        <p>Métiers porteurs de sens avec de nombreuses opportunités.</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Ajout des recommandations générales
    resultsHTML += `
        <div class="general-recommendations">
            <h3>Recommandations Générales</h3>
            <div class="recommendation-cards">
    `;
    
    // Recommandations basées sur le mode
    if (currentMode === 'simple') {
        // Recommandations basées sur le niveau d'éducation
        if (userResponses['education-level'] && ['1', '2'].includes(userResponses['education-level'])) {
            resultsHTML += `
                <div class="job-card">
                    <h3>🎓 Poursuivre des études spécialisées</h3>
                    <p>Avec votre niveau d'éducation élevé, vous pourriez viser des postes de cadre ou de spécialiste dans votre domaine.</p>
                </div>
            `;
        }
        
        // Recommandations basées sur l'expérience
        if (userResponses['experience'] && ['3', '4'].includes(userResponses['experience'])) {
            resultsHTML += `
                <div class="job-card">
                    <h3>👔 Évoluer vers des postes à responsabilité</h3>
                    <p>Votre expérience significative vous permet de prétendre à des postes de management ou de gestion de projet.</p>
                </div>
            `;
        }
        
        // Recommandations basées sur la volonté de formation
        if (userResponses['training-willingness'] && ['2', '3'].includes(userResponses['training-willingness'])) {
            resultsHTML += `
                <div class="job-card">
                    <h3>📚 Envisager une reconversion ou spécialisation</h3>
                    <p>Votre ouverture à la formation vous ouvre des portes vers de nouveaux domaines porteurs.</p>
                </div>
            `;
        }
    } else {
        // Recommandations pour le mode avancé
        if (userSkills.size > 5) {
            resultsHTML += `
                <div class="job-card">
                    <h3>🌟 Profil Polyvalent</h3>
                    <p>Vous avez un profil très complet avec de nombreuses compétences. Vous pourriez viser des postes transversaux ou de coordination.</p>
                </div>
            `;
        }
        
        if (userSkills.size === 0) {
            resultsHTML += `
                <div class="job-card">
                    <h3>💡 Explorer de nouveaux horizons</h3>
                    <p>Vous n'avez pas sélectionné de compétences spécifiques. Cela peut être l'occasion de découvrir de nouveaux domaines.</p>
                </div>
            `;
        }
    }
    
    resultsHTML += `
            </div>
        </div>
    `;
    
    // Ajout des informations sur le marché du travail
    resultsHTML += `
        <div class="market-info">
            <h3>📊 Informations sur le Marché du Travail</h3>
            <p>Basé sur les données de l'INSEE et de l'Enquête Emploi en Continu 2023 :</p>
            <ul>
                <li><strong>Métiers les plus demandés:</strong> Informatique, Santé, Bâtiment, Commerce</li>
                <li><strong>Métiers en tension:</strong> Conducteurs d'engins, Techniciens de maintenance, Développeurs</li>
                <li><strong>Secteurs porteurs:</strong> Numérique, Transition écologique, Santé, Logistique</li>
                <li><strong>Compétences transversales recherchées:</strong> Informatique, Langues, Gestion de projet</li>
            </ul>
        </div>
    `;
    
    // Affichage des résultats
    resultsContent.innerHTML = resultsHTML;
    
    // Défilement vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', init);
