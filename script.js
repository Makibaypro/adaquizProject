// ════════════════════════════════════════════
//   ADAQUIZ — script.js
//   Certaines fonctions sont déjà écrites.
//   Les fonctions marquées TODO sont à compléter.
// ════════════════════════════════════════════


// ── Sélection des éléments DOM ──────────────
// Ces lignes récupèrent les éléments HTML par leur id.
// Tu n'as pas besoin de les modifier.

const btnCommencer = document.getElementById('btn-commencer');
const buttonAccueil = document.querySelector("#btn-accueil");

//-- Les 3 écrans sont attribués ici -- 
const ecranAccueil = document.querySelector("#ecran-accueil");
const ecranQuestion = document.querySelector("#ecran-question");
const ecranResultats = document.querySelector("#ecran-resultats");

// -- Variables pour écran d'accueil --
const titreQuiz = document.querySelector("header span");
const descriptionQuiz = document.querySelector("#ecran-accueil p");
const nbQuestions = document.querySelector("#nbQuestions");

// -- Variables pour écran questions --
const film = document.querySelector(".questions h2");
const questionActuelle = document.querySelector(".questions h3");
const progression = document.querySelector("#progress-bar");
const buttonSuivant = document.querySelector("#btn-suivant");
const buttonsTab = document.querySelectorAll("#zone-reponses button");


// -- Variables pour écran des scores --
const titreScoreResultat = document.querySelector("#ecran-resultats h3");
const scoreResultat = document.querySelector("#score-victoire");
const conclusion = document.querySelector("#scoreConclusion");
const buttonRejouer = document.querySelector("#btn-rejouer");


//... Crée autant de constantes que d'éléments HTML à récupérer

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

    // -- Ici on fait un aléatoire pour l'ordre des questions à chaque chargement de page --
    questions = randomizer(data);
    // -- Ici on fait un aléatoire pour l'ordre des réponses à chaque chargement de page --
    questions.forEach((question) => {
      question.reponses = randomizer(question.reponses);
    })

    // -- Ici on change le titre, description et l'affichage du nombre de question --
    titreQuiz.textContent = 'AdaQuiz';
    descriptionQuiz.textContent = 'Bienvenu(e) sur notre Quizz sur le thème du cinéma des années 90 !';
    nbQuestions.textContent = " " + questions.length + ' questions';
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
//--- Récupère un tableau, prend un élément via l'index et le copie dans un nouveau tableau,
//--- Puis supprime l'élément copié sur le tableau d'origine pour ne pas retomber sur la même
//--- question.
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

const afficherQuestion = () => {
  // Écris ton code ici

  //---Ici on affiche les informations liés à la question ---
  film.textContent = `Question / ${questions[indexCourant].film}`
  questionActuelle.textContent = questions[indexCourant].question;
  progression.ariaValueText = (`Question ${indexCourant+1} sur 10`);
  progression.value = indexCourant+1;
  progression.max = questions.length;

  //--- Affichage des réponses possible sur chaque boutons ---
  buttonsTab.forEach((button, indexElement) => {
      button.textContent = questions[indexCourant].reponses[indexElement];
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
  //--- on vérifie si la réponse choisi correspond avec la bonne réponse.
  //--- La comparaison se fait en "string" pour pouvoir suivre l'aléatoire
  //--- et non avec un index. Puis on chance la couleur grâce à l'ajout de la classe.
  if(buttonsTab[indexChoisi].textContent === questions[indexCourant].bonne_reponse) {
    buttonsTab[indexChoisi].classList.add("correct");
    score++;
    } 
  //--- si la réponse n'est pas la même alors on on change la classe pour que le 
  //--- bouton soit rouge. Puis on vérifie quel bouton à la bonne réponse pour lui
  //--- attribuer la bonne classe pour une couleur verte.
  else if (buttonsTab[indexChoisi].textContent !== questions[indexCourant].bonne_reponse) {
    buttonsTab[indexChoisi].classList.add("faux");
    for (let i = 0; i < buttonsTab.length;i++){
      if(buttonsTab[i].textContent === questions[indexCourant].bonne_reponse){
          buttonsTab[i].classList.add("correct");
        }
      }
    }
  //--- On désactive ensuite les boutons pour éviter la triche et autre soucis.
  buttonsTab.forEach((button) => {
    button.disabled = true;
    });
  //--- On affiche enfin le bouton suivant.
  buttonSuivant.classList.remove("cache");
      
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

//--- On affiche via cette fonction l'ecran des résultats.
  afficher(ecranResultats);

  //--- On compare le score pour définir quelle conclusion on affichera.
    //--- Simple sécurité en cas de bug de score si il sort de la zone prévue.
  if (score < 0 || score > questions.length) {
    titreScoreResultat.textContent = "Ooops";
    scoreResultat.textContent = score;
    conclusion.textContent = "Des lutins malicieux ont joué avec ton score !";
  }
  else if (score <= 4 ){
    titreScoreResultat.textContent = "DÉFAITE";
    scoreResultat.textContent = score;
    conclusion.textContent = "Quelqu'un a besoin de revoir certains classiques…";
  } 
  else if ( score > 4 && score < 8 ) {
    titreScoreResultat.textContent = "PASSABLE";
    scoreResultat.textContent = score;
    conclusion.textContent = "T'as le droit à un bonbon. Bravo !";
  } 
  else if ( score >= 8 ) {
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

//--- Bouton de lancement du quizz. Change l'affichage et met le score et index 
//--- de question a 0. On ajoute la classe cache au bouton suivant par sécurité.
//--- On enlève aussi les classes de vérification sur les boutons et on les activent.
btnCommencer.addEventListener("click", () => {
  afficher(ecranQuestion);
  indexCourant = 0;
  score = 0;
  afficherQuestion();
  buttonSuivant.classList.add("cache");

  buttonsTab.forEach((button) => {
    button.classList.remove("faux");
    button.classList.remove("correct");
    button.disabled = false;
  });
});


//--- Bouton de retour à l'accueil. On remet les compteurs à 0 et on rend les 
//--- questions et les réponses aléatoires à nouveau. On recache aussi le bouton
//--- suivant.
buttonAccueil.addEventListener("click", () =>{
  afficher(ecranAccueil);
  indexCourant = 0;
  score = 0;
  questions = randomizer(questions);
  questions.forEach((question) => {
      question.reponses = randomizer(question.reponses);
    })
  buttonSuivant.classList.add("cache");

})


//--- Bouton pour afficher la question suivante. On ajoute 1 à l'index pour 
//--- accéder à la prochaine question. On vérifie que l'index ne va pas chercher
//--- une question qui ne serait pas dans le tableau avec if. Si l'index sort
//--- alors on affiche l'écran des résultats.
buttonSuivant.addEventListener("click",() => {
    indexCourant++;
    if(indexCourant === questions.length) {
      afficherResultats();
      } else {
      afficherQuestion();
    };

    //--- On actualise les classes des boutons pour cacher suivant et réactiver
    //--- les autres boutons.
    buttonSuivant.classList.add("cache");
    buttonsTab.forEach((button) => {
      button.classList.remove("faux");
      button.classList.remove("correct");
      button.disabled = false;
    })
});

//--- Ici on viens chercher nos boutons réponses individuellement pour avoir 
//--- un détecteur de click sur chacun d'eux.
buttonsTab[0].addEventListener("click", () => {
  verifierReponse(0)
});

buttonsTab[1].addEventListener("click", () => {
  verifierReponse(1)
});

buttonsTab[2].addEventListener("click", () => {
  verifierReponse(2)
});

buttonsTab[3].addEventListener("click", () => {
  verifierReponse(3)
});

//--- Le bouton rejouer nous permet de revenir sur la première question après
//--- avec refait un aléatoire sur les questions et les réponses et remis les 
//--- scores à 0.
buttonRejouer.addEventListener("click", () => {
  afficher(ecranQuestion);
  indexCourant = 0;
  score = 0;
  questions = randomizer(questions);
  questions.forEach((question) => {
      question.reponses = randomizer(question.reponses);
    })
  afficherQuestion();
})