const titulo = document.getElementById('titulo');
titulo.style.fontSize = '48px';


const primerParrafo = document.querySelector('.parrafo');
primerParrafo.style.border = '2px solid red';


const listaUl = document.getElementById('lista');
const elementosLi = listaUl.querySelectorAll('li');
for (let i = 0; i < elementosLi.length; i++) {
    elementosLi[i].style.display = 'inline-block';
    elementosLi[i].style.marginRight = '10px'; 
}