
function ejercicio4() {
    const nuevoDiv = document.createElement('div');
    nuevoDiv.textContent = "Soy un nuevo div";
    nuevoDiv.style.backgroundColor = "#d4edda";
    nuevoDiv.style.padding = "10px";
    nuevoDiv.style.margin = "10px 0";
    
    const divOriginal = document.querySelector('.ejercicio div:first-child');
    const padre = divOriginal.parentNode;
    
    padre.replaceChild(nuevoDiv, divOriginal);
    
    console.log("El div ha sido reemplazado correctamente");
}

function resetEjercicio4() {
    const ejercicioDiv = document.querySelector('.ejercicio');
    
    if (!ejercicioDiv.querySelector('#divOriginal')) {
        const divOriginal = document.createElement('div');
        divOriginal.id = "divOriginal";
        divOriginal.textContent = "Este es el div original que será reemplazado";
        divOriginal.style.backgroundColor = "";
        divOriginal.style.padding = "";
        divOriginal.style.margin = "";
        
        const primerDiv = ejercicioDiv.querySelector('div:first-child');
        ejercicioDiv.insertBefore(divOriginal, primerDiv);
        if (primerDiv && primerDiv.textContent === "Soy un nuevo div") {
            primerDiv.remove();
        }
    }
}