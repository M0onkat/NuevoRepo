// 1. La lista inicial de nombres (Tus datos)
let listaDeNombres = [
    "BONILLA GUTIERREZ DAVID ALEJANDRO",
    "CERVANTES GUERRERO VANESSA",
    "CORTES MARTINEZ RICARDO",
    "DIAZ HERNANDEZ PEDRO ALEJANDRO",
    "FLORES NAVARRETE DANNA PAOLA",
    "FUENTES MARTINEZ IVAN DARIO",
    "GARCIA SANCHEZ OMAR ALEJANDRO",
    "HERNANDEZ HERNANDEZ CRISTIAN HERNAN",
    "HERNANDEZ PEÑALOZA JOSE JESUS",
    "HUERTA MACIAS LUIS ISRAEL",
    "JUAREZ FIGUEROA JOAN JAVIER",
    "LEMUS HUERTA GUADALUPE",
    "LOPEZ PARRA ANGEL GABRIEL",
    "MATAMOROS TAPIA PAOLA ESTEFANY",
    "MOLINA DE LA CRUZ AARON",
    "MONJARAZ CRUZ LESLY GUADALUPE",
    "MORALES RIVERA AXEL",
    "RIOS PEREZ ANDRES EDUARDO",
    "SALAZAR AMBROSIO MARISOL"
];

// 2. Referencias a los elementos HTML
const boton = document.getElementById('mostrarNombre');
const resultadoDiv = document.getElementById('resultado');
const mensajeFinalDiv = document.getElementById('mensajeFinal');
const cantidadRestanteSpan = document.getElementById('cantidadRestante');

// Función para actualizar el contador en pantalla
function actualizarContador() {
    cantidadRestanteSpan.textContent = listaDeNombres.length;
}

// Inicializar el contador al cargar la página
actualizarContador();

// 3. Función principal que se ejecuta al hacer clic
function mostrarYEliminarNombre() {
    // Verificar si aún quedan nombres
    if (listaDeNombres.length > 0) {
        
        // Calcular un índice aleatorio
        const indiceAleatorio = Math.floor(Math.random() * listaDeNombres.length);

        // Obtener el nombre seleccionado
        const nombreSeleccionado = listaDeNombres[indiceAleatorio];

        // Mostrar el nombre en el div de resultado
        resultadoDiv.textContent = nombreSeleccionado;
        
        // *** Eliminar el nombre de la lista (lo más importante) ***
        listaDeNombres.splice(indiceAleatorio, 1); 

        // Actualizar el contador en la interfaz
        actualizarContador();

    } else {
        // La lista está vacía
        resultadoDiv.textContent = ""; 
        mensajeFinalDiv.textContent = "✅ ¡Todos los nombres han sido seleccionados! ✅";
        
        // Desactivar el botón para que ya no se pueda pulsar
        boton.disabled = true; 
        boton.textContent = "Sorteo Finalizado";
    }
}

// 4. Asignar la función al evento 'click' del botón
boton.addEventListener('click', mostrarYEliminarNombre);