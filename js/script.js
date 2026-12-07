// Obtiene los elementos de la pagina que se actualizaran durante la partida.
const formularioTrivia = document.querySelector("#formulario-trivia");
const tituloPregunta = document.querySelector("#titulo-pregunta");
const enunciadoPregunta = document.querySelector("#enunciado-pregunta");
const opcionesRespuesta = document.querySelector("#opciones-respuesta");
const mensajeResultado = document.querySelector("#resultado-respuesta");
const elementoPuntuacion = document.querySelector("#puntuacion");
const textoProgreso = document.querySelector("#texto-progreso");
const barraProgreso = document.querySelector("#barra-progreso");
const botonResponder = formularioTrivia.querySelector('button[type="submit"]');

// Reune preguntas, opciones y la posicion de la respuesta correcta de cada una.
const preguntas = [
    {
        enunciado: "¿Cual es el nombre real de Spider-Man?",
        opciones: ["Clark Kent", "Bruce Wayne", "Peter Parker", "Tony Stark"],
        respuestaCorrecta: 2
    },
    {
        enunciado: "¿En que distrito de Nueva York crecio Peter Parker?",
        opciones: ["Queens", "Brooklyn", "Manhattan", "El Bronx"],
        respuestaCorrecta: 0
    },
    {
        enunciado: "¿Quien le dio a Peter Parker el consejo que resume su responsabilidad como heroe?",
        opciones: ["J. Jonah Jameson", "Tio Ben", "Flash Thompson", "Norman Osborn"],
        respuestaCorrecta: 1
    },
    {
        enunciado: "¿Que causo los poderes de Peter Parker en su historia de origen clasica?",
        opciones: [
            "Un experimento con rayos gamma",
            "Un suero de super soldado",
            "La mordedura de una araña radiactiva",
            "Un accidente con tecnologia alienigena"
        ],
        respuestaCorrecta: 2
    },
    {
        enunciado: "¿Como se llama el periodico donde trabaja Peter Parker como fotografo?",
        opciones: ["Daily Bugle", "Daily Planet", "The New York Bulletin", "The Globe"],
        respuestaCorrecta: 0
    },
    {
        enunciado: "¿Quien es el editor del Daily Bugle conocido por criticar a Spider-Man?",
        opciones: ["Eddie Brock", "Robbie Robertson", "J. Jonah Jameson", "Ben Urich"],
        respuestaCorrecta: 2
    },
    {
        enunciado: "¿Como se llama la tia que cuido de Peter Parker?",
        opciones: ["Tia May", "Tia Anna", "Tia Harriet", "Tia June"],
        respuestaCorrecta: 0
    },
    {
        enunciado: "En muchas versiones, ¿que habilidad invento Peter para lanzar telaranas?",
        opciones: [
            "Unas telaranas sinteticas y lanzatelaranas",
            "Unas alas mecanicas",
            "Un dispositivo para volverse invisible",
            "Un robot araña gigante"
        ],
        respuestaCorrecta: 0
    },
    {
        enunciado: "¿Que personaje fue una de las parejas mas conocidas de Peter Parker?",
        opciones: ["Lois Lane", "Gwen Stacy", "Selina Kyle", "Carol Danvers"],
        respuestaCorrecta: 1
    },
    {
        enunciado: "¿Que Spider-Man es conocido por su nombre real Miles Morales?",
        opciones: ["Spider-Man 2099", "Ben Reilly", "Miles Morales", "Miguel O'Hara"],
        respuestaCorrecta: 2
    }
];

// Lleva el puntaje, la pregunta visible y el estado de respuesta de la partida.
let puntuacion = 0;
let indicePregunta = 0;
let respuestaComprobada = false;
let triviaFinalizada = false;

// Dibuja la pregunta actual y sus opciones usando texto seguro para el HTML.
function mostrarPregunta() {
    const preguntaActual = preguntas[indicePregunta];

    tituloPregunta.textContent = `Pregunta ${indicePregunta + 1}`;
    enunciadoPregunta.textContent = preguntaActual.enunciado;
    textoProgreso.textContent = `Pregunta ${indicePregunta + 1} de ${preguntas.length}`;
    barraProgreso.max = preguntas.length;
    barraProgreso.value = indicePregunta + 1;
    barraProgreso.textContent = `${indicePregunta + 1} de ${preguntas.length}`;
    mensajeResultado.textContent = "";
    mensajeResultado.className = "";
    opcionesRespuesta.hidden = false;
    opcionesRespuesta.replaceChildren(opcionesRespuesta.querySelector("legend"));
    botonResponder.textContent = "Responder";
    botonResponder.disabled = false;
    respuestaComprobada = false;

    // Crea una opcion de radio etiquetada para cada respuesta posible.
    preguntaActual.opciones.forEach((opcion, indiceOpcion) => {
        const etiqueta = document.createElement("label");
        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "respuesta";
        radio.value = String(indiceOpcion);
        etiqueta.append(radio, document.createTextNode(opcion));
        opcionesRespuesta.append(etiqueta);
    });
}

// Muestra el resultado final, el puntaje y la opcion para volver a jugar.
function mostrarResultadoFinal() {
    triviaFinalizada = true;
    tituloPregunta.textContent = "Trivia completada";
    enunciadoPregunta.textContent = `Obtuviste ${puntuacion} de ${preguntas.length} puntos.`;
    textoProgreso.textContent = `Completaste ${preguntas.length} preguntas`;
    barraProgreso.value = preguntas.length;
    barraProgreso.textContent = `${preguntas.length} de ${preguntas.length}`;
    opcionesRespuesta.hidden = true;
    mensajeResultado.textContent = "¡Gracias por jugar!";
    mensajeResultado.className = "resultado--correcto";
    botonResponder.textContent = "Jugar de nuevo";
    botonResponder.disabled = false;
}

// Reinicia todos los valores de la partida y vuelve a mostrar la primera pregunta.
function reiniciarTrivia() {
    puntuacion = 0;
    indicePregunta = 0;
    respuestaComprobada = false;
    triviaFinalizada = false;
    elementoPuntuacion.textContent = puntuacion;
    mostrarPregunta();
}

// Comprueba cada respuesta y avanza solo despues de mostrar su resultado.
formularioTrivia.addEventListener("submit", (evento) => {
    evento.preventDefault();

    // Reinicia la partida cuando el jugador pulsa el boton al final.
    if (triviaFinalizada) {
        reiniciarTrivia();
        return;
    }

    // Si la respuesta ya se comprobo, avanza a la siguiente pregunta.
    if (respuestaComprobada) {
        if (indicePregunta < preguntas.length - 1) {
            indicePregunta += 1;
            mostrarPregunta();
        } else {
            mostrarResultadoFinal();
        }
        return;
    }

    // Busca la respuesta marcada para la pregunta actual.
    const respuestaSeleccionada = formularioTrivia.querySelector(
        'input[name="respuesta"]:checked'
    );

    // Pide seleccionar una opcion antes de comprobar la respuesta.
    if (!respuestaSeleccionada) {
        mensajeResultado.textContent = "Selecciona una respuesta antes de continuar.";
        mensajeResultado.className = "resultado--aviso";
        return;
    }

    // Compara la opcion elegida con la respuesta correcta de esta pregunta.
    const preguntaActual = preguntas[indicePregunta];
    respuestaComprobada = true;
    if (Number(respuestaSeleccionada.value) === preguntaActual.respuestaCorrecta) {
        puntuacion += 1;
        elementoPuntuacion.textContent = puntuacion;
        mensajeResultado.textContent = "¡Correcto!";
        mensajeResultado.className = "resultado--correcto";
    } else {
        mensajeResultado.textContent =
            `Incorrecto. La respuesta correcta es ${preguntaActual.opciones[preguntaActual.respuestaCorrecta]}.`;
        mensajeResultado.className = "resultado--incorrecto";
    }

    // Bloquea las opciones para que el resultado de esta pregunta no cambie.
    formularioTrivia
        .querySelectorAll('input[name="respuesta"]')
        .forEach((opcion) => {
            opcion.disabled = true;
        });

    // Cambia el texto del boton segun queden preguntas o se termine la ronda.
    botonResponder.textContent =
        indicePregunta < preguntas.length - 1 ? "Siguiente pregunta" : "Ver resultado";
});

// Prepara la interfaz con la primera pregunta al cargar el juego.
mostrarPregunta();