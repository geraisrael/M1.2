const titulo = document.getElementById('titulo');
titulo.textContent = 'Manipulacion de DOM!';

const parrafos = document.getElementsByClassName('parrafo');
for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].style.color = 'blue';
}

const primerElementoLi = document.querySelector('#lista li:first-child');
primerElementoLi.textContent = 'Elemento Modificado';