
function logMensaje(mensaje) {
    console.log(`[DOM Actividades] ${mensaje}`);
}

function resetearEstilos(elementos) {
    elementos.forEach(elemento => {
        elemento.style = '';
    });
}

