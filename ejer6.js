
function agregarTarea() {
    const inputTarea = document.getElementById('nuevaTarea');
    const texto = inputTarea.value.trim();
    
    if (texto === "") {
        alert("Por favor, escribe una tarea");
        return;
    }
    
    const tareaItem = document.createElement('div');
    tareaItem.className = 'tarea-item';
    
    const textoTarea = document.createElement('span');
    textoTarea.textContent = texto;
    
    const iconoCompletar = document.createElement('span');
    iconoCompletar.className = 'icono completar';
    iconoCompletar.innerHTML = '✓';
    iconoCompletar.title = 'Marcar como completada';
    
    const iconoEliminar = document.createElement('span');
    iconoEliminar.className = 'icono eliminar';
    iconoEliminar.innerHTML = '×';
    iconoEliminar.title = 'Eliminar tarea';
    
    iconoCompletar.addEventListener('click', function() {
        tareaItem.classList.toggle('completada');
        iconoCompletar.classList.toggle('activo');
    });
    
    iconoEliminar.addEventListener('click', function() {
        if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
            tareaItem.remove();
        }
    });
    
    tareaItem.appendChild(textoTarea);
    tareaItem.appendChild(iconoCompletar);
    tareaItem.appendChild(iconoEliminar);
    
    document.getElementById('listaTareas').appendChild(tareaItem);
    
    inputTarea.value = "";
}

document.getElementById('nuevaTarea').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});