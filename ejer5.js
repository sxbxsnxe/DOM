
let eventoClick;

function ejercicio5() {
    const botonClickMe = document.getElementById('clickMe');
    const botonRemoveEvent = document.getElementById('removeEvent');
    
    function mostrarAlerta() {
        alert("¡Botón clickeado!");
    }
    
    botonClickMe.addEventListener('click', mostrarAlerta);
    
    eventoClick = mostrarAlerta;
    
    botonRemoveEvent.addEventListener('click', function() {
        botonClickMe.removeEventListener('click', eventoClick);
        alert("Evento eliminado. El botón ya no mostrará la alerta.");
    });
}

function resetEjercicio5() {
    ejercicio5();
}

document.addEventListener('DOMContentLoaded', function() {
    ejercicio5();
});