
function ejercicio2() {
    const enlace = document.getElementsByTagName('a')[0];
    enlace.href = "https://www.google.com";
    enlace.textContent = "Ir a Google";
    
    const titulo = document.querySelector('.titulo');
    titulo.textContent = "Título Modificado";
    
    document.body.style.backgroundColor = "#e8f4f8";
}

function resetEjercicio2() {
    const enlace = document.getElementsByTagName('a')[0];
    enlace.href = "#";
    enlace.textContent = "Enlace a modificar";
    
    const titulo = document.querySelector('.titulo');
    titulo.textContent = "Título original";
    
    document.body.style.backgroundColor = "#f5f5f5";
}