window.onload = function() {
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

    if (!formulario || !resultado) {
        alert("ERROR: No se encuentra el formulario o el resultado.");
        return;
    }

    alert("Responda a las preguntas del formulario");

    formulario.onsubmit = function(evento) {

        evento.preventDefault();

        const respuestas = {
            pregunta1: "a",
            pregunta2: "b",
            pregunta3: "c",
            pregunta4: "a",
            pregunta5: "b"
        };

        let puntos = 0;

        for (let pregunta in respuestas) {

            const bloque = document.querySelector(
                `input[name="${pregunta}"]`
            ).closest(".pregunta");

            const elegida = document.querySelector(
                `input[name="${pregunta}"]:checked`
            );

            const correcta = respuestas[pregunta];

            const mensaje = bloque.querySelector(".correccion");

            bloque.classList.remove("correcta", "incorrecta");

            if (elegida && elegida.value === correcta) {

                puntos++;

                bloque.classList.add("correcta");

                mensaje.textContent = "¡CORRECTO!";

            } else {

                bloque.classList.add("incorrecta");

                const textoCorrecto = bloque.querySelector(
                    `input[value="${correcta}"]`
                ).parentElement.textContent.trim();

                mensaje.textContent =
                    "INCORRECTO. La respuesta correcta era: " +
                    textoCorrecto;
            }
        }

        resultado.innerHTML = `
            <h2>Resultado final</h2>
            <p>Has acertado ${puntos} de 5 preguntas.</p>
            <p>${puntos === 5 ? "¡Excelente!" :
                puntos >= 3 ? "¡Buen trabajo!" :
                "¡Sigue practicando!"}</p>
        `;
    };
};
