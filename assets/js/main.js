// Evento con JavaScript puro para mostrar alerta al enviar el formulario
const form = document.getElementById('form-contacto');
const alerta = document.getElementById('alerta-contacto');
if(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alerta.style.display = 'block';
        setTimeout(() => alerta.style.display = 'none', 3000);
        form.reset();
    });
}

// jQuery para mostrar/ocultar información extra en los proyectos
$(document).ready(function(){
    $('.ver-mas').click(function(){
        $(this).siblings('.info-extra').slideToggle();
    });
});
