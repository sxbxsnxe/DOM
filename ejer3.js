
function ejercicio3() {
    const nuevoParrafo = document.createElement('p');
    nuevoParrafo.textContent = "Este es un párrafo creado dinámicamente";
    
    document.body.appendChild(nuevoParrafo);
    
    const botonEliminar = document.getElementById('eliminar');
    botonEliminar.addEventListener('click', function() {
        const primerParrafo = document.querySelector('p');
        if (primerParrafo) {
            primerParrafo.remove();
        }
    });
}

function resetEjercicio3() {
    const parrafos = document.querySelectorAll('p');
    parrafos.forEach(p => {
        if (p.textContent === "Este es un párrafo creado dinámicamente") {
            p.remove();
        }
    });
    
    const ejercicio3Section = document.querySelector('main');
    if (!ejercicio3Section.querySelector('p')) {
        const parrafo1 = document.createElement('p');
        parrafo1.textContent = "Este es el primer párrafo";
        ejercicio3Section.querySelector('.ejercicio').prepend(parrafo1);
        
        const parrafo2 = document.createElement('p');
        parrafo2.textContent = "Este es el segundo párrafo";
        ejercicio3Section.querySelector('.ejercicio').insertBefore(parrafo2, ejercicio3Section.querySelector('button'));
    }
}