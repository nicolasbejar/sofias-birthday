/**
 * MOTOR DEL JUEGO
 * ===============
 * Maneja el estado del juego, transiciones, puntaje y actualizaciones del DOM.
 */

// ---- ESTADO DEL JUEGO ----
var GameState = {
    currentQuestion: 0,
    score: 0,
    maxScore: 0,
    answers: [],
    isAnswered: false
};

// ---- REFERENCIAS DEL DOM ----
var DOM = {};

// ---- NIVELES DE PUNTAJE ----
var SCORE_TIERS = [
    {
        minPercent: 90,
        title: "ALMA GEMELA CERTIFICADA",
        emoji: "🏆",
        message: "Ok, REALMENTE me conoces. Esto da miedo. ¿Eres adivina?! Eres literalmente la mejor novia del universo entero y yo soy el humano más suertudo. ¡¡¡FELIZ CUMPLEAÑOS!!! 🎂🎉💖"
    },
    {
        minPercent: 70,
        title: "Casi que me Lees la Mente",
        emoji: "💕",
        message: "No fue perfecto, pero estuviste cerquita. Unas cuantas citas más y llegas al 100%. Te lo permito porque es tu cumple. 🎂"
    },
    {
        minPercent: 50,
        title: "Trabajo en Progreso",
        emoji: "🤔",
        message: "Hmm... acertaste como la mitad. ¿Segura que no me estás confundiendo con tu otro novio? (MENTIRAS! ...¿O no? 👀)"
    },
    {
        minPercent: 25,
        title: "¿¡Siquiera Me Conoces!?",
        emoji: "😬",
        message: "Ok esto es preocupante. Necesitamos una cita de emergencia para repasar lo básico. Voy a hacer flashcards. 📝"
    },
    {
        minPercent: 0,
        title: "Tenemos que Hablar",
        emoji: "💀",
        message: "¿¡QUIÉN ERES Y QUÉ HAS HECHO CON MI NOVIA?! Pero es tu cumple así que igual te quiero. Apenas. 😂💕"
    }
];

// ---- EMOJIS DE REACCIÓN ----
var CORRECT_EMOJIS = ['🎉', '🔥', '💯', '😎', '🥳', '✨', '👏', '💪'];
var WRONG_EMOJIS = ['😭', '💀', '🫠', '😱', '🤦', '😅', '👀', '🙃'];

// ---- VARIEDAD EN LABELS DE PREGUNTAS ----
var QUESTION_LABELS = ['Pregunta', 'Nivel', 'Ronda', 'Reto', 'Desafío', 'P'];


// ============================================
//  INICIALIZACIÓN
// ============================================

function initGame() {
    // Cache de referencias DOM
    DOM = {
        screenWelcome: document.getElementById('screen-welcome'),
        screenGame: document.getElementById('screen-game'),
        screenResults: document.getElementById('screen-results'),

        btnStart: document.getElementById('btn-start'),
        btnNext: document.getElementById('btn-next'),
        btnRestart: document.getElementById('btn-restart'),
        btnLetter: document.getElementById('btn-letter'),

        progressBar: document.getElementById('progress-bar'),
        progressText: document.getElementById('progress-text'),
        scoreValue: document.getElementById('score-value'),
        scoreEmoji: document.getElementById('score-emoji'),
        questionArea: document.getElementById('question-area'),
        questionNumber: document.getElementById('question-number'),
        questionText: document.getElementById('question-text'),
        questionImageContainer: document.getElementById('question-image-container'),
        questionImage: document.getElementById('question-image'),
        optionsContainer: document.getElementById('options-container'),

        feedbackOverlay: document.getElementById('feedback-overlay'),
        feedbackMeme: document.getElementById('feedback-meme'),
        feedbackEmoji: document.getElementById('feedback-emoji'),
        feedbackText: document.getElementById('feedback-text'),
        feedbackPoints: document.getElementById('feedback-points'),

        resultsTitle: document.getElementById('results-title'),
        resultsScoreNumber: document.getElementById('results-score-number'),
        resultsScoreOutof: document.getElementById('results-score-outof'),
        resultsMessage: document.getElementById('results-message'),
        loveLetter: document.getElementById('love-letter'),
        loveLetterText: document.getElementById('love-letter-text')
    };

    // Calcular puntaje máximo posible
    GameState.maxScore = 0;
    for (var i = 0; i < QUESTIONS.length; i++) {
        GameState.maxScore += (QUESTIONS[i].points || 10);
    }

    // Inicializar efectos
    ConfettiEngine.init();

    // Cargar sonidos (opcional)
    SoundFX.load('correct', 'sounds/correct.mp3');
    SoundFX.load('wrong', 'sounds/wrong.mp3');
    SoundFX.load('confetti', 'sounds/confetti.mp3');
    SoundFX.load('fanfare', 'sounds/fanfare.mp3');

    // Event listeners
    DOM.btnStart.addEventListener('click', startGame);
    DOM.btnNext.addEventListener('click', nextQuestion);
    DOM.btnRestart.addEventListener('click', restartGame);
    DOM.btnLetter.addEventListener('click', revealLoveLetter);
}


// ============================================
//  TRANSICIONES DE PANTALLA
// ============================================

function showScreen(screenToShow) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
        screens[i].classList.remove('active');
    }
    requestAnimationFrame(function () {
        screenToShow.classList.add('active');
        window.scrollTo(0, 0);
    });
}


// ============================================
//  INICIAR JUEGO
// ============================================

function startGame() {
    GameState.currentQuestion = 0;
    GameState.score = 0;
    GameState.answers = [];
    GameState.isAnswered = false;

    DOM.scoreValue.textContent = '0';
    DOM.scoreEmoji.textContent = '😐';

    showScreen(DOM.screenGame);

    setTimeout(function () {
        loadQuestion(0);
    }, 100);
}


// ============================================
//  CARGAR PREGUNTA
// ============================================

function loadQuestion(index) {
    var q = QUESTIONS[index];
    GameState.isAnswered = false;

    // Actualizar barra de progreso
    var progress = (index / QUESTIONS.length) * 100;
    DOM.progressBar.style.width = progress + '%';
    DOM.progressText.textContent = (index + 1) + ' / ' + QUESTIONS.length;

    // Número de pregunta con labels variados
    var label = QUESTION_LABELS[index % QUESTION_LABELS.length];
    DOM.questionNumber.textContent = label + ' ' + (index + 1);

    // Resetear animación del área de pregunta
    DOM.questionArea.style.animation = 'none';
    DOM.questionArea.offsetHeight;
    DOM.questionArea.style.animation = 'slide-up 0.4s ease-out';

    // Texto de la pregunta
    DOM.questionText.textContent = q.question;

    // Manejar imagen
    if (q.type === 'photo' && q.image) {
        DOM.questionImageContainer.classList.remove('hidden');
        DOM.questionImage.src = q.image;
        DOM.questionImage.alt = 'Foto pregunta ' + (index + 1);
    } else {
        DOM.questionImageContainer.classList.add('hidden');
    }

    // Generar botones de opciones
    DOM.optionsContainer.innerHTML = '';
    for (var i = 0; i < q.options.length; i++) {
        (function (optIndex) {
            var btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = q.options[optIndex];
            btn.style.animation = 'slide-up 0.3s ease ' + (optIndex * 0.08) + 's both';
            btn.addEventListener('click', function () {
                selectAnswer(optIndex);
            });
            DOM.optionsContainer.appendChild(btn);
        })(i);
    }

    // Ocultar feedback de la pregunta anterior
    DOM.feedbackOverlay.classList.add('hidden');
}


// ============================================
//  MANEJAR SELECCIÓN DE RESPUESTA
// ============================================

function selectAnswer(selectedIndex) {
    if (GameState.isAnswered) return;
    GameState.isAnswered = true;

    var q = QUESTIONS[GameState.currentQuestion];
    var isCorrect = selectedIndex === q.correct;
    var points = isCorrect ? (q.points || 10) : 0;

    // Registrar respuesta
    GameState.answers.push({
        questionIndex: GameState.currentQuestion,
        selectedIndex: selectedIndex,
        correct: isCorrect,
        points: points
    });

    // Actualizar puntaje
    GameState.score += points;
    DOM.scoreValue.textContent = GameState.score;

    // Actualizar emoji del puntaje
    updateScoreEmoji();

    // Resaltar correcta/incorrecta en botones
    var buttons = DOM.optionsContainer.querySelectorAll('.option-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.add('disabled');
        if (i === q.correct) {
            buttons[i].classList.add('correct');
        }
        if (i === selectedIndex && !isCorrect) {
            buttons[i].classList.add('wrong');
        }
        if (i === q.correct && !isCorrect) {
            buttons[i].classList.add('was-correct');
        }
    }

    // Disparar efectos
    if (isCorrect) {
        ConfettiEngine.launch(60, 2500);
        SoundFX.play('correct');
    } else {
        shakeScreen(4, 300);
        SoundFX.play('wrong');
    }

    // Mostrar feedback después de un breve delay
    setTimeout(function () {
        showFeedback(q, isCorrect, points);
    }, 700);
}


// ============================================
//  ACTUALIZAR EMOJI DEL PUNTAJE
// ============================================

function updateScoreEmoji() {
    var answered = GameState.answers.length;
    var correctCount = 0;
    for (var i = 0; i < GameState.answers.length; i++) {
        if (GameState.answers[i].correct) correctCount++;
    }
    var percent = (correctCount / answered) * 100;

    if (percent >= 80) {
        DOM.scoreEmoji.textContent = '🔥';
    } else if (percent >= 60) {
        DOM.scoreEmoji.textContent = '😊';
    } else if (percent >= 40) {
        DOM.scoreEmoji.textContent = '😅';
    } else {
        DOM.scoreEmoji.textContent = '💀';
    }

    DOM.scoreEmoji.style.transform = 'scale(1.4)';
    setTimeout(function () {
        DOM.scoreEmoji.style.transform = 'scale(1)';
    }, 200);
}


// ============================================
//  MOSTRAR FEEDBACK
// ============================================

function showFeedback(question, isCorrect, points) {
    // Emoji de reacción aleatorio
    var emojiList = isCorrect ? CORRECT_EMOJIS : WRONG_EMOJIS;
    DOM.feedbackEmoji.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];

    // Mostrar meme de reacción si existe
    var memeSrc = isCorrect ? question.memeCorrect : question.memeWrong;
    if (memeSrc && DOM.feedbackMeme) {
        DOM.feedbackMeme.src = memeSrc;
        DOM.feedbackMeme.classList.remove('hidden');
        DOM.feedbackMeme.onerror = function () {
            this.classList.add('hidden');
        };
    } else if (DOM.feedbackMeme) {
        DOM.feedbackMeme.classList.add('hidden');
    }

    // Texto del feedback
    DOM.feedbackText.textContent = isCorrect ? question.feedbackCorrect : question.feedbackWrong;

    // Texto de puntos
    if (isCorrect) {
        DOM.feedbackPoints.textContent = '+' + points + ' puntos! 🎯';
        DOM.feedbackPoints.className = 'feedback-points correct-points';
    } else {
        DOM.feedbackPoints.textContent = '+0 puntos 😢';
        DOM.feedbackPoints.className = 'feedback-points wrong-points';
    }

    // Actualizar texto del botón en la última pregunta
    if (GameState.currentQuestion >= QUESTIONS.length - 1) {
        DOM.btnNext.textContent = 'VER MIS RESULTADOS 🏆';
    } else {
        DOM.btnNext.textContent = 'SIGUIENTE ➡️';
    }

    // Mostrar overlay
    DOM.feedbackOverlay.classList.remove('hidden');
}


// ============================================
//  SIGUIENTE PREGUNTA
// ============================================

function nextQuestion() {
    GameState.currentQuestion++;

    if (GameState.currentQuestion >= QUESTIONS.length) {
        showResults();
    } else {
        loadQuestion(GameState.currentQuestion);
    }
}


// ============================================
//  MOSTRAR RESULTADOS
// ============================================

function showResults() {
    showScreen(DOM.screenResults);

    var percent = (GameState.score / GameState.maxScore) * 100;

    // Encontrar el nivel de puntaje apropiado
    var tier = SCORE_TIERS[SCORE_TIERS.length - 1];
    for (var i = 0; i < SCORE_TIERS.length; i++) {
        if (percent >= SCORE_TIERS[i].minPercent) {
            tier = SCORE_TIERS[i];
            break;
        }
    }

    // Contenido de resultados
    DOM.resultsTitle.textContent = tier.emoji + ' ' + tier.title + ' ' + tier.emoji;
    DOM.resultsScoreOutof.textContent = 'de ' + GameState.maxScore;
    DOM.resultsMessage.textContent = tier.message;

    // Contador animado de puntaje
    DOM.resultsScoreNumber.textContent = '0';
    setTimeout(function () {
        animateCounter(DOM.resultsScoreNumber, 0, GameState.score, 1500);
    }, 400);

    // Gran explosión de confetti
    setTimeout(function () {
        ConfettiEngine.launch(200, 5000);
        SoundFX.play('fanfare');
    }, 600);

    // Corazones flotantes
    setTimeout(function () {
        launchFloatingHearts(document.body, 25);
    }, 800);

    // Mostrar botón de carta de amor después de un delay
    DOM.btnLetter.classList.add('hidden');
    DOM.loveLetter.classList.add('hidden');
    setTimeout(function () {
        DOM.btnLetter.classList.remove('hidden');
        DOM.btnLetter.style.animation = 'slide-up 0.5s ease both';
    }, 3000);
}


// ============================================
//  CONTADOR ANIMADO DE NÚMEROS
// ============================================

function animateCounter(element, from, to, duration) {
    var startTime = Date.now();

    function update() {
        var elapsed = Date.now() - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(from + (to - from) * eased);
        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.style.animation = 'count-up-pop 0.3s ease';
        }
    }

    requestAnimationFrame(update);
}


// ============================================
//  REVELAR CARTA DE AMOR
// ============================================

function revealLoveLetter() {
    DOM.loveLetterText.textContent = LOVE_LETTER;
    DOM.loveLetter.classList.remove('hidden');
    DOM.btnLetter.classList.add('hidden');

    ConfettiEngine.launch(150, 4000);
    SoundFX.play('confetti');

    setTimeout(function () {
        DOM.loveLetter.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}


// ============================================
//  REINICIAR JUEGO
// ============================================

function restartGame() {
    DOM.loveLetter.classList.add('hidden');
    DOM.btnLetter.classList.add('hidden');
    showScreen(DOM.screenWelcome);
}


// ============================================
//  ARRANCAR
// ============================================

document.addEventListener('DOMContentLoaded', initGame);
