
function ejercicio1() {
    const divInfo = document.getElementById('info');
    console.log('Texto del div con ID info:', divInfo.textContent);
    
    const detalle = document.querySelector('.detalle');
    detalle.textContent = "Este es un detalle modificado";
    
    const parrafos = document.querySelectorAll('p');
    parrafos.forEach(p => {
        p.style.backgroundColor = 'lightblue';
    });
}

function resetEjercicio1() {
    const divInfo = document.getElementById('info');
    divInfo.textContent = "Este es el contenido del div con ID 'info'";
    
    const detalle = document.querySelector('.detalle');
    detalle.textContent = "Este es un párrafo con clase 'detalle'";
    
    const parrafos = document.querySelectorAll('p');
    parrafos.forEach(p => {
        p.style.backgroundColor = '';
    });
}