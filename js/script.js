/* =====================================================
   HERRAMIENTAS360 TEMPLATE
   script.js
   Versión 3.0 Stable
   © 2026 José Carlos Núñez Florido

   Aquí SOLO debe existir la lógica propia de
   la herramienta.

   Todo lo demás pertenece a core.js
===================================================== */

"use strict";


/* =====================================================
   INICIALIZACIÓN
===================================================== */

document.addEventListener("DOMContentLoaded", iniciarHerramienta);


function iniciarHerramienta() {

    const formulario = $(CONFIG.selectores.formulario);

    const botonReiniciar = $(CONFIG.selectores.botonReiniciar);

    formulario.addEventListener("submit", procesarFormulario);

    botonReiniciar.addEventListener("click", reiniciarHerramientaBase);

}


/* =====================================================
   PROCESAR FORMULARIO
===================================================== */

function procesarFormulario(evento) {

    evento.preventDefault();

    establecerEstadoCalculando(true);

    const validacion = validarFormulario();

    if (!validacion.valido) {

        establecerEstadoCalculando(false);

        return;

    }

    const datos = validacion.valores;

    const resultado = calcular(datos);

    pintarResultados(resultado);

    establecerEstadoCalculando(false);

}


/* =====================================================
   LÓGICA DE LA HERRAMIENTA

   ESTA ES LA ÚNICA FUNCIÓN QUE CAMBIARÁ
   EN CADA NUEVA CALCULADORA.
===================================================== */

function calcular(datos) {

    /*
       EJEMPLO

       Sustituir completamente por el cálculo
       de la herramienta correspondiente.
    */

    const principal = datos.datoUno * datos.datoDos;

    return {

        principal,

        secundarios: {

            secundarioUno: principal / 2,

            secundarioDos: principal * 2,

            secundarioTres: principal + 10

        },

        resumen:
            CONFIG.textosResultado.resumen,

        descripcion:
            CONFIG.resultadoPrincipal.descripcion,

        interpretacion:
            CONFIG.textosResultado.interpretacion,

        recomendaciones:
            CONFIG.recomendaciones

    };

}