const modal = document.querySelector('.modal');
const mascaraModal = document.querySelector('.mascara-modal');

function mostrarModal () {
   modal.style.left = '50%';
   mascaraModal.style.visibility = 'visible';
}

function fecharModal () {
    modal.style.left = '-40%';
    mascaraModal.style.visibility = 'hidden';
}