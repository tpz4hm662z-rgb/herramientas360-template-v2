/* =====================================================
   HERRAMIENTAS360 TEMPLATE
   config.js
   Versión 3.0
   © 2026 José Carlos Núñez Florido

   Centro de configuración de la herramienta.

   IMPORTANTE:
   Este archivo debe cargarse antes que core.js y script.js.
===================================================== */

"use strict";

const CONFIG = {

    /* =================================================
       IDENTIDAD DE LA HERRAMIENTA
    ================================================= */

    herramienta: {

        nombre: "NOMBRE_HERRAMIENTA",

        nombreCorto: "NOMBRE_CORTO",

        proyecto: "NOMBRE_PROYECTO",

        categoria: "CATEGORIA_HERRAMIENTA",

        icono: "ICONO_HERRAMIENTA",

        version: "1.0",

        fechaActualizacion: "FECHA_ACTUALIZACION",

        fechaISO: "2026-07-14",

        autor: "José Carlos Núñez Florido",

        marca: "Herramientas360",

        url:
            "https://tpz4hm662z-rgb.github.io/NOMBRE_PROYECTO/",

        urlPortal:
            "https://tpz4hm662z-rgb.github.io/portal-herramientas/"

    },


    /* =================================================
       FORMATO GENERAL
    ================================================= */

    formato: {

        locale: "es-ES",

        moneda: "EUR",

        decimales: 2,

        decimalesPorcentaje: 2,

        usarSeparadorMiles: true,

        mostrarCerosFinales: true

    },


    /* =================================================
       COMPORTAMIENTO
    ================================================= */

    comportamiento: {

        scrollResultados: true,

        scrollSuave: true,

        enfocarPrimerError: true,

        ocultarResultadosAlEditar: false,

        limpiarErroresAlEditar: true,

        mostrarBotonReiniciar: true,

        bloquearBotonDuranteCalculo: true,

        tiempoBloqueoBoton: 300

    },


    /* =================================================
       CAMPOS DEL FORMULARIO

       Cada campo contiene:

       selector:
       Selector del input o select.

       selectorError:
       Lugar donde se mostrará el error.

       tipo:
       "numero", "select" o "texto".

       obligatorio:
       Determina si debe completarse.

       minimo y maximo:
       Límites permitidos para campos numéricos.
    ================================================= */

    campos: {

        datoUno: {

            nombre: "Dato principal",

            selector: "#datoUno",

            selectorError: "#errorDatoUno",

            tipo: "numero",

            obligatorio: true,

            minimo: 0.01,

            maximo: null,

            permitirCero: false,

            mensajes: {

                obligatorio:
                    "Introduce el dato principal.",

                invalido:
                    "Introduce un número válido.",

                minimo:
                    "El valor debe ser superior a 0.",

                maximo:
                    "El valor introducido es demasiado alto."

            }

        },


        datoDos: {

            nombre: "Segundo dato",

            selector: "#datoDos",

            selectorError: "#errorDatoDos",

            tipo: "numero",

            obligatorio: true,

            minimo: 0.01,

            maximo: null,

            permitirCero: false,

            mensajes: {

                obligatorio:
                    "Introduce el segundo dato.",

                invalido:
                    "Introduce un número válido.",

                minimo:
                    "El valor debe ser superior a 0.",

                maximo:
                    "El valor introducido es demasiado alto."

            }

        },


        opcion: {

            nombre: "Opción",

            selector: "#opcion",

            selectorError: "#errorOpcion",

            tipo: "select",

            obligatorio: true,

            mensajes: {

                obligatorio:
                    "Selecciona una opción.",

                invalido:
                    "La opción seleccionada no es válida."

            }

        }

    },


    /* =================================================
       RESULTADO PRINCIPAL
    ================================================= */

    resultadoPrincipal: {

        selectorValor: "#resultadoPrincipal",

        selectorUnidad: "#unidadResultadoPrincipal",

        selectorDescripcion:
            "#descripcionResultadoPrincipal",

        titulo: "Resultado principal",

        unidad: "unidad",

        icono: "🎯",

        decimales: 2,

        formato: "numero",

        descripcion:
            "Este es un resultado de ejemplo generado por la plantilla."

    },


    /* =================================================
       RESULTADOS SECUNDARIOS

       formato puede ser:

       "numero"
       "moneda"
       "porcentaje"
       "texto"
    ================================================= */

    resultadosSecundarios: [

        {

            clave: "secundarioUno",

            selectorValor:
                "#resultadoSecundarioUno",

            selectorTitulo: null,

            selectorUnidad: null,

            titulo:
                "Resultado secundario 1",

            unidad: "unidad",

            icono: "📊",

            decimales: 2,

            formato: "numero",

            descripcion:
                "Explicación del primer resultado secundario."

        },


        {

            clave: "secundarioDos",

            selectorValor:
                "#resultadoSecundarioDos",

            selectorTitulo: null,

            selectorUnidad: null,

            titulo:
                "Resultado secundario 2",

            unidad: "unidad",

            icono: "📈",

            decimales: 2,

            formato: "numero",

            descripcion:
                "Explicación del segundo resultado secundario."

        },


        {

            clave: "secundarioTres",

            selectorValor:
                "#resultadoSecundarioTres",

            selectorTitulo: null,

            selectorUnidad: null,

            titulo:
                "Resultado secundario 3",

            unidad: "unidad",

            icono: "✅",

            decimales: 2,

            formato: "numero",

            descripcion:
                "Explicación del tercer resultado secundario."

        }

    ],


    /* =================================================
       TEXTOS DE RESULTADOS
    ================================================= */

    textosResultado: {

        resumen:
            "TEXTO_RESULTADO",

        interpretacion:
            "La herramienta funciona correctamente. Sustituye el cálculo de ejemplo por la lógica específica de la nueva herramienta.",

        aviso:
            "Los resultados son orientativos y dependen de los datos introducidos."

    },


    /* =================================================
       RECOMENDACIONES

       script.js podrá reemplazar estas recomendaciones
       según el resultado obtenido.
    ================================================= */

    recomendaciones: [

        "Comprueba que los datos introducidos sean correctos.",

        "Interpreta el resultado teniendo en cuenta tu situación personal.",

        "Consulta a un profesional cuando el resultado afecte a una decisión importante."

    ],


    /* =================================================
       MENSAJES GENERALES
    ================================================= */

    mensajes: {

        errorGeneral:
            "Revisa los campos marcados antes de continuar.",

        errorCalculo:
            "No se ha podido realizar el cálculo.",

        formularioIncompleto:
            "Completa correctamente todos los campos.",

        sinResultados:
            "No hay resultados disponibles.",

        reinicioCorrecto:
            "La herramienta se ha reiniciado correctamente.",

        copiando:
            "Copiando resultado...",

        copiado:
            "Resultado copiado al portapapeles.",

        errorCopiar:
            "No se ha podido copiar el resultado.",

        compartido:
            "Resultado compartido correctamente.",

        errorCompartir:
            "No se ha podido compartir el resultado."

    },


    /* =================================================
       SELECTORES GENERALES
    ================================================= */

    selectores: {

        formulario:
            "#formularioHerramienta",

        botonCalcular:
            "#botonCalcular",

        botonReiniciar:
            "#botonReiniciar",

        seccionResultados:
            "#resultados",

        resumenResultado:
            "#resumenResultado",

        interpretacionResultado:
            "#interpretacionResultado",

        listaRecomendaciones:
            "#listaRecomendaciones"

    },


    /* =================================================
       BOTONES
    ================================================= */

    botones: {

        calcular: {

            textoNormal:
                "Calcular resultado",

            textoProcesando:
                "Calculando...",

            desactivarDuranteCalculo:
                true

        },

        reiniciar: {

            texto:
                "Reiniciar herramienta"

        }

    },


    /* =================================================
       FUNCIONES OPCIONALES

       Preparadas para futuras versiones.
    ================================================= */

    funciones: {

        copiarResultado: false,

        compartirResultado: false,

        exportarPDF: false,

        imprimirResultado: false,

        guardarLocalmente: false,

        recuperarUltimoCalculo: false,

        analiticaEventos: false

    },


    /* =================================================
       ALMACENAMIENTO LOCAL
    ================================================= */

    almacenamiento: {

        prefijo:
            "h360",

        clave:
            "NOMBRE_PROYECTO",

        guardarFormulario:
            false,

        guardarResultado:
            false

    },


    /* =================================================
       ACCESIBILIDAD
    ================================================= */

    accesibilidad: {

        anunciarResultados:
            true,

        anunciarErrores:
            true,

        enfocarResultados:
            false,

        enfocarPrimerError:
            true

    },


    /* =================================================
       DESARROLLO

       Cambiar debug a false antes de publicar.
    ================================================= */

    desarrollo: {

        debug: true,

        mostrarConfiguracion:
            false,

        registrarCalculos:
            false

    }

};


/* =====================================================
   PROTECCIÓN DE CONFIGURACIÓN

   Evita modificaciones accidentales en el objeto principal.
   Los objetos internos permanecen editables durante el
   desarrollo de cada herramienta.
===================================================== */

Object.freeze(CONFIG);