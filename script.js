// ════════════════════════════════════════════
//   ADAQUIZ — script.js
//   Certaines fonctions sont déjà écrites.
//   Les fonctions marquées TODO sont à compléter.
// ════════════════════════════════════════════


// ── Sélection des éléments DOM ──────────────
// Ces lignes récupèrent les éléments HTML par leur id.
// Tu n'as pas besoin de les modifier.

const btnCommencer = document.getElementById('btn-commencer');
//-- Les 3 écrans sont appelés ici -- 
const ecranAccueil = document.querySelector("#ecran-accueil");
const ecranQuestion = document.querySelector("#ecran-question");
const ecranResultats = document.querySelector("#ecran-resultats");

// -- Appels pour écran d'accueil --
const titreQuiz = document.querySelector("header span");
const descriptionQuiz = document.querySelector("#ecran-accueil p");
const nbQuestions = document.querySelector("#nbQuestions");

// -- Appels pour écran questions --
const film = document.querySelector(".questions h2");
const questionActuelle = document.querySelector(".questions h3");
const progression = document.querySelector("#progress-bar");
const buttonsTab = document.querySelectorAll("#zone-reponses button");
const buttonSuivant = document.querySelector("#btn-suivant");

// -- Appels pour écran des scores --
const titreScoreResultat = document.querySelector("#ecran-resultats h3");
const scoreResultat = document.querySelector("#scoreResultat");
const conclusion = document.querySelector("#scoreConclusion");


//... Crée autant de constantes que d'éléments HTML à récupérer

// ACCUEIL
const titreQuiz = document.getElementById('titre-quiz')
const descriptionQuiz = document.getElementById('description-quiz')
const nbQuestions = document.getElementById('nb-questions')

// POUR LES ECRANS
const ecranAccueil  = document.getElementById('ecran-accueil')
const ecranQuestion = document.getElementById('ecran-question')
const ecranResultats= document.getElementById('ecran-resultats')

// POUR LES BOUTTONS
const btnCommencer  = document.getElementById('btn-commencer')
const btnSuivant    = document.getElementById('btn-suivant')
const btnAccueil    = document.getElementById('btn-accueil')
const btnRejouer    = document.getElementById('btn-rejouer')

// QUESTION
const compteurQuestion = document.getElementById('compteur-question')
const texteQuestion = document.getElementById('texte-question')

// RESULTAT
const resultatDefaite  = document.getElementById('resultat-defaite')
const resultatPassable = document.getElementById('resultat-passable')
const resultatVictoire = document.getElementById('resultat-victoire')

//
const progressBar   = document.getElementById('progress-bar')
const zoneReponses  = document.getElementById('zone-reponses')

// SCORE
const scoreDefaite  = document.getElementById('score-defaite')
const scorePassable = document.getElementById('score-passable')
const scoreVictoire = document.getElementById('score-victoire')



// ── État du quiz ─────────────────────────────
// Ces variables stockent les données en cours de partie.
// Tu n'as pas besoin de les modifier.

let questions = []   // tableau des questions chargées depuis le JSON
let indexCourant = 0    // numéro de la question en cours (commence à 0)
let score = 0    // nombre de bonnes réponses


// ── Chargement du JSON ───────────────────────
// Cette fonction est déjà écrite.
// Elle charge le fichier questions.json et remplit l'écran d'accueil.

fetch('./questions.json')
  .then(response => response.json())
  .then(data => {
    questions = randomizer(data);
    afficherQuestion();
    titreQuiz.textContent = 'AdaQuiz';
    descriptionQuiz.textContent = 'Ton quiz personnalisé';
    nbQuestions.textContent = questions.length + ' questions';
  })


// ── Navigation entre les écrans ──────────────
// Cette fonction est déjà écrite.
// Elle cache tous les écrans puis affiche celui qu'on lui donne.

const afficher = (ecran) => {
  ecranAccueil.classList.add('cache')
  ecranQuestion.classList.add('cache')
  ecranResultats.classList.add('cache')
  ecran.classList.remove('cache')
}





// ════════════════════════════════════════════
//   TODO — Fonctions à compléter
// ════════════════════════════════════════════

//--- Function pour randomiser l'ordre des questions ----

function randomizer(tableau){
    let tableauLength = tableau.length;
    let randomizedTableau = [];

    for(let i = 0; i < tableauLength; i++) {
        let random = Math.floor(Math.random() * (tableauLength-i));
        randomizedTableau.push(tableau[random]);
        tableau.splice(random,1);
    }
    return randomizedTableau;
}


// ── TODO : afficherQuestion ──────────────────
// Cette fonction doit afficher la question en cours.
// Elle est appelée au début de chaque nouvelle question.
//
// Ce qu'elle doit faire :
//   1. Récupérer la question courante : questions[indexCourant]
//   2. Mettre à jour la barre de progression
//   3. Mettre à jour le compteur ("Question X / Y")
//   4. Afficher le texte de la question dans #texte-question
//   5. Cacher le bouton "Question suivante"
//   6. Vider #liste-reponses, puis créer un bouton pour chaque réponse
//      Chaque bouton doit appeler verifierReponse() au clic

// RANDOMIZER

function randomizer(tab){
      let tabLength = tab.length;
      let randomizedTab = [];
  
      for(let i = 0; i < tabLength; i++) {
          let random = Math.floor(Math.random() * (tabLength-i));
          randomizedTab.push(tab[random]);
          tab.splice(random,1);
      }
      return randomizedTab;
  };



const afficherQuestion = () => {
  // Écris ton code ici
  film.textContent = `Question / ${questions[indexCourant].film}`
  questionActuelle.textContent = questions[indexCourant].question;
  progression.ariaValueText = (`Question ${indexCourant+1} sur 10`);
  progression.value = indexCourant+1;
  progressBar.max = questions.length;

  buttonsTab.forEach((button, indexElement) => {
    button.textContent = questions[indexCourant].reponses[indexElement];
    button.addEventListener("click", () => { 
        verifierReponse(indexElement);
      });
  });
}



// ── TODO : verifierReponse ───────────────────
// Cette fonction est appelée quand une apprenante clique sur une réponse.
// Elle reçoit en paramètre l'index de la réponse choisie (0, 1, 2 ou 3).
//
// Ce qu'elle doit faire :
//   1. Récupérer la question courante
//   2. Désactiver tous les boutons de réponse
//   3. Colorier en vert la bonne réponse (ajouter la classe "correcte")
//   4. Si la réponse choisie est mauvaise, la colorier en rouge ("incorrecte")
//   5. Si la réponse est bonne, incrémenter le score
//   6. Afficher le bouton "Question suivante"

const verifierReponse = (indexChoisi) => {
  // Écris ton code ici
buttonSuivant.classList.remove("cache");
console.log(indexChoisi, questions[indexCourant].bonne_reponse);

if(indexChoisi === questions[indexCourant].bonne_reponse) {
  buttonsTab[indexChoisi].classList.add("correct");
  score++;
  } 
else if (indexChoisi !== questions[indexCourant].bonne_reponse) {
    buttonsTab[indexChoisi].classList.add("faux");
    buttonsTab[questions[indexCourant].bonne_reponse].classList.add("correct");
  }

}


// ── TODO : afficherResultats ─────────────────
// Cette fonction est appelée quand toutes les questions ont été répondues.
//
// Ce qu'elle doit faire :
//   1. Afficher le score dans #score-final (ex. "4 / 7")
//   2. Afficher un message dans #message-fin selon le score
//   3. Appeler afficher(ecranResultats) pour passer à l'écran résultats

const afficherResultats = () => {
  // Écris ton code ici

  afficher(ecranResultats);

  if(score <= 5 ){
    titreScoreResultat.textContent = "DÉFAITE";
    scoreResultat.textContent = score;
    conclusion.textContent = "Quelqu'un a besoin de revoir certains classiques…";
  } 
  else if ( score > 5 && score < 8 ) {
    titreScoreResultat.textContent = "PASSABLE";
    scoreResultat.textContent = score;
    conclusion.textContent = "T'as le droit à un bonbon. Bravo !";
  } 
  else {
    titreScoreResultat.textContent = "VICTOIRE";
    scoreResultat.textContent = score;
    conclusion.textContent = "Bien joué ! Que veux-tu, on n'a pas tous ton temps !";
  }
}


// ── TODO : écouteurs d'événements ───────────
// Branche les boutons sur les bonnes fonctions.
//
// À faire :
//   - btn-commencer → afficher l'écran question + appeler afficherQuestion()
//   - btn-suivant   → passer à la question suivante ou aux résultats
//   - btn-rejouer   → remettre indexCourant et score à 0, revenir à l'accueil

// Écris ton code ici
