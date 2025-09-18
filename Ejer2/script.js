const titulo = document.getElementById('titulo');
titulo.textContent = 'Manipulacion de DOM!';

const parrafos = document.getElementsByClassName('parrafo');
for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].style.color = 'blue';
}

const primerElementoLi = document.querySelector('#lista li:first-child');
primerElementoLi.textContent = 'Elemento Modificado';

const newElem = document.createElement('li');
newElem.textContent = 'Elemento 3';
const lista = document.getElementById('lista');
lista.appendChild(newElem);

const newPar = document.createElement('p');
newPar.textContent = 'Este es un parrafo nuevo';
newPar.className = 'parrafo';
newPar.style.color = 'blue';
const segParr = document.querySelectorAll('.parrafo')[1];
segParr.insertAdjacentElement('afterend', newPar);

const segundoElementoLi = document.querySelector('#lista li:nth-child(2)');
segundoElementoLi.remove();