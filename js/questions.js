/**
 * PREGUNTAS DEL JUEGO - TRIVIA DE CUMPLE DE SOFIA
 * ================================================
 * Edita este archivo para personalizar las preguntas, respuestas y mensajes.
 *
 * FORMATO:
 *   type     : "text" | "photo"
 *   question : texto de la pregunta
 *   image    : ruta de la imagen (solo para type "photo")
 *   options  : array de 4 opciones
 *   correct  : indice de la respuesta correcta (empieza en 0)
 *   points   : puntos (10 normal, 15 foto, 20 bonus)
 *   feedbackCorrect : mensaje gracioso si acierta
 *   feedbackWrong   : mensaje gracioso si falla
 *   memeCorrect : ruta a imagen/meme de reaccion correcta
 *   memeWrong   : ruta a imagen/meme de reaccion incorrecta
 */

var QUESTIONS = [

    // === PREGUNTA 1: BARCELONA ===
    {
        type: "photo",
        question: "¿En qué ciudad famosa se tomó esta foto?",
        image: "images/photos/photo01_barcelona.jpeg",
        options: ["Barcelona", "Madrid", "Roma", "Lisboa"],
        correct: 0,
        points: 15,
        feedbackCorrect: "¡SIIII! La Sagrada Familia, esta es mega tranqui arrancaste bien . Ese viaje estuvo una nota !!",
        feedbackWrong: "NOMBEEEEEEE como te equivovaste en esta . 📸",
        memeCorrect: "images/reactions/wow_correcto.png",
        memeWrong: "images/reactions/nutria_mal.png"
    },

    // === PREGUNTA 2: DEPORTE FAVORITO ===
    {
        type: "text",
        question: "¿Cuál es el deporte que Nico podría jugar por 24 horas seguidas?",
        options: ["Kitesurf", "Abrazar a Sofi", "Nadar con tiburones", "Dormir (es un deporte, ¿no?)"],
        correct: 0,
        points: 10,
        feedbackCorrect: "¡Me conoces! Good job. ⚽",
        feedbackWrong: "¿Cómo no sabes esto?! Necesitamos tener una conversación seria. 😤",
        memeCorrect: "images/reactions/pig_correcto.png",
        memeWrong: "images/reactions/chihuahua_mal.png"
    },

    // === PREGUNTA 3: MT. RAINIER ===
    {
        type: "photo",
        question: "¿En qué montaña estábamos haciendo hiking en esta foto?",
        image: "images/photos/photo02_montanas.jpeg",
        options: ["Mt. Rainier", "Los Alpes", "El tercer piso de tu casa ( no llega el wifi) ", "Volcán Nevado del Ruiz"],
        correct: 0,
        points: 15,
        feedbackCorrect: "¡Exacto! Mt. Rainier. Casi morimos subiendo pero la vista valió la pena. 🏔️",
        feedbackWrong: "¡Era Mt. Rainier, amor! ¿No te acuerdas lo cansados que quedamos? Mis piernas sí se acuerdan. 🦵",
        memeCorrect: "images/reactions/birgen_correcto.png",
        memeWrong: "images/reactions/sad_mal.png"
    },

    // === PREGUNTA 4: MELGAR ===
    {
        type: "photo",
        question: "¿En qué pueblo colombiano pasamos esta Navidad?",
        image: "images/photos/photo03_melgar.jpeg",
        options: ["Melgar", "Nueva York", "Bucaramanchester", "Paris"],
        correct: 0,
        points: 15,
        feedbackCorrect: "UPAAAA! Esta estaba dificil crack ;) ",
        feedbackWrong: "¡Dice MELGAR en luces gigantes atrás! Literalmente. En la foto. Te amo pero estás ciega. 😂",
        memeCorrect: "images/reactions/gato_correcto1.jpg",
        memeWrong: "images/reactions/hamster_mal.png"
    },

    // === PREGUNTA 5: COMIDA ROBADA ===
    {
        type: "text",
        question: "¿Qué es lo que SIEMPRE le robo a Sofia de su plato?",
        options: ["Las papitas", "El postre", "La ensalada", "Todo lo anterior"],
        correct: 3,
        points: 10,
        feedbackCorrect: "En mi defensa, tu comida SIEMPRE se ve mejor que el mío. 🍰",
        feedbackWrong: "SIEMPRE te 'robo' aunque tu sabes que me lo estas regalando ;) 🥄",
        memeCorrect: "images/reactions/gato_correcto2.jpg",
        memeWrong: "images/reactions/gato_mal1.jpg"
    },

    // === PREGUNTA 6: MARATÓN ===
    {
        type: "photo",
        question: "¿Para qué carrera se estaba preparando Nico en esta foto?",
        image: "images/photos/photo08_maraton.jpeg",
        options: ["Maratón de Berlín", "Maratón de BESOS", "Maratón de peliculas que Sofi nunca va a ver", "Maratón de el fruti ;)"],
        correct: 0,
        points: 15,
        feedbackCorrect: "¡Maratón de Berlín! 42 km de puro dolor y gloria. Y tú ahí apoyándome. La mejor. 🏃‍♂️💖",
        feedbackWrong: "YO SABIA QUE QUERIAS ESPICHAR ALGO MAL SOLO POR VER LA RESPUESTA !!! HEHE. 🔍",
        memeCorrect: "images/reactions/wow_correcto.png",
        memeWrong: "images/reactions/nutria_mal.png"
    },

    // === PREGUNTA 7: SPACE NEEDLE ===
    {
        type: "photo",
        question: "¿Desde qué mirador famoso se tomó esta foto?",
        image: "images/photos/photo16_space_needle.jpeg",
        options: ["Space Needle (Seattle)", "Torre Eiffel", "Empire State", "Torre Colpatria"],
        correct: 0,
        points: 15,
        feedbackCorrect: "¡Space Needle! Nuestra ciudad. Se veía todo hermoso desde arriba. 🌃",
        feedbackWrong: "¡Es la Space Needle! ¿No reconoces el skyline de Seattle? Flaca y como vas a hacer cuando vengas ah ?! 😅",
        memeCorrect: "images/reactions/pig_correcto.png",
        memeWrong: "images/reactions/gato_mal2.jpg"
    },

    // === PREGUNTA 8: MIEDO IRRACIONAL ===
    {
        type: "text",
        question: "¿Cuál es el miedo más irracional de Nico?",
        options: ["Las agujas", "Las arañas", "Las alturas", "Que Sofi le meta las manos frias debajo de la camiseta"],
        correct: 3,
        points: 10,
        feedbackCorrect: "YES !!!! NO LO HAGAS , THIII MATHOOOO  🐦",
        feedbackWrong: "¿CÓMO NO SABÍAS ESTO? 💀",
        memeCorrect: "images/reactions/birgen_correcto.png",
        memeWrong: "images/reactions/chihuahua_mal.png"
    },

    // === PREGUNTA 9: USS MIDWAY ===
    {
        type: "photo",
        question: "¿Qué barco famoso está detrás de nosotros en San Diego?",
        image: "images/photos/photo11_san_diego.jpeg",
        options: ["USS Midway", "El que me voy a comprar ", "El perla negro", "El barco de Cristóbal Colón"],
        correct: 0,
        points: 15,
        feedbackCorrect: "¡USS Midway! Ese día en San Diego fue perfecto. Sobretodo el surf ;). 🚢☀️",
        feedbackWrong: "JODAAAA , esta estaba breve. 😂🚢",
        memeCorrect: "images/reactions/gato_trophy.jpg",
        memeWrong: "images/reactions/sad_mal.png"
    },

    // === PREGUNTA 10: RETIRO MADRID ===
    {
        type: "photo",
        question: "¿En qué parque famoso está Sofia en esta foto?",
        image: "images/photos/photo17_retiro_madrid.jpeg",
        options: ["Parque del Retiro (Madrid)", "El parque de la calleja", "NPI", "Parque Simón Bolívar (Bogotá)"],
        correct: 0,
        points: 15,
        feedbackCorrect: "¡Parque del Retiro! El monumento a Alfonso XII con los leones. Madrid hermoso. 🇪🇸🦁",
        feedbackWrong: "Es el Retiro en Madrid. Los botes en el lago, la estatua del león... ¡Era obvio! 🤦",
        memeCorrect: "images/reactions/gato_correcto1.jpg",
        memeWrong: "images/reactions/hamster_mal.png"
    },

    // === PREGUNTA 11: NICOLAS CARGANDO A SOFIA ===
    {
        type: "photo",
        question: "¿Qué está haciendo Nico en esta foto?",
        image: "images/photos/photo19_cargando.jpeg",
        options: ["Cargándola como princesa", "Practicando para la boda", "Intentando no caerse", "Todas las anteriores"],
        correct: 3,
        points: 10,
        feedbackCorrect: "¡TODAS! Te cargo como princesa, practico para la boda, y casi me caigo. El combo completo. 👰🤴",
        feedbackWrong: "¡La respuesta correcta era TODAS! Obviamente. Mírame la cara de esfuerzo. 😂💪",
        memeCorrect: "images/reactions/wow_correcto.png",
        memeWrong: "images/reactions/gato_mal1.jpg"
    },

    // === PREGUNTA 12: PELÍCULA MÁS VISTA ===
    {
        type: "text",
        question: "¿Cuál película hemos visto juntos más veces?",
        options: ["Shrek (una obra de arte)", "Star Wars", "Titanic", "Ninguna porque siempre te duermes, y no me dejas escoger"],
        correct: 3,
        points: 10,
        feedbackCorrect: " POSDATA: PLSSS , TENEMOS QUE PODER TERMINAR UNA PELI",
        feedbackWrong: "POSDATA: PLSSS , TENEMOS QUE PODER TERMINAR UNA PELI 🧅",
        memeCorrect: "images/reactions/gato_correcto2.jpg",
        memeWrong: "images/reactions/nutria_mal.png"
    },

    // === PREGUNTA 13: PRIMERA COMIDA ===
    {
        type: "text",
        question: "¿Cuál fue la PRIMERA comida que Nico le cocinó a Sofia?",
        options: ["Pasta", "Tacos", "Ramen", "Caviar con trufas (obvio)"],
        correct: 0,
        points: 10,
        feedbackCorrect: "¡SÍ! Y dijiste que estaba 'decente.' DECENTE. Todavía no me recupero. 💀🍝",
        feedbackWrong: "¡Era Pasta ! Y ella dijo que estaba 'decente.' La audacia. 😤",
        memeCorrect: "images/reactions/pig_correcto.png",
        memeWrong: "images/reactions/chihuahua_mal.png"
    },

    // === PREGUNTA 14: COMIDA DE LA MAMÁ ===
    {
        type: "text",
        question: "Si Nico pudiera comer UNA sola comida por el resto de su vida, ¿cuál sería?",
        options: ["Kebab", "Pizza", "Tacos", "Comida de Mar (ESTA NO ES , ESTA MUY DIFICIL VERDAD ? ) "],
        correct: 3,
        points: 10,
        feedbackCorrect: "WOW !!!! COMO SUPISTE !!!! . 👩‍🍳✨",
        feedbackWrong: "Por dios como fallaste  🙏",
        memeCorrect: "images/reactions/birgen_correcto.png",
        memeWrong: "images/reactions/sad_mal.png"
    },

    // === PREGUNTA 15: FINAL ROMÁNTICA ===
    {
        type: "text",
        question: "Del 1 al 10, ¿cuánto te amo?",
        options: ["10", "100", "∞ (infinito)", "Todas las anteriores, y más"],
        correct: 3,
        points: 20,
        feedbackCorrect: "Esta era la única respuesta correcta. Pasaste la prueba del amor. ✅💖",
        feedbackWrong: "¡PREGUNTA TRAMPA! TODAS eran correctas, pero 'Todas las anteriores y más' es la MÁS correcta. 💖",
        memeCorrect: "images/reactions/gato_soulmate.jpg",
        memeWrong: "images/reactions/gato_mal2.jpg"
    }
];


// Carta de amor (easter egg en la pantalla de resultados)
var LOVE_LETTER = "Querida Sofi,\n\n" +
    "Feliz Cumpleaños a la persona más increíble que conozco. 🎂\n\n" +
    "Cada día contigo es una aventura. Me haces reír, me retas, " +
    "me inspiras, y de alguna manera aguantas todas mis locuras.\n\n" +
    "Hice este jueguito medio bobo porque quería que supieras lo mucho que " +
    "cada momento contigo significa para mí. Cada comida, cada viaje, " +
    "cada chiste ... son todos tesoros para mí.\n\n" +
    "Desde Barcelona hasta Mt. Rainier, desde Melgar hasta Seattle, " +
    "desde la Sagrada Familia hasta el Space Needle... " +
    "cada lugar es mejor porque estás tú.\n\n" +
    "Que vengan muchos más años de robarte la comida, perdernos juntos, " +
    "y decirte 'te amo' demasiadas veces al día.\n\n" +
    "Feliz Cumpleaños, mi guapa. Te amo con todo. ❤️\n\n" +
    "-- Nico";
