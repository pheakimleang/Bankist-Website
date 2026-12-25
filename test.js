console.log('testing node console');

//Secting Elements
console.log(document.documentElement);
console.log(document.head);
console.log(document.body);

document.querySelector = '.header';
const allSections = document.querySelectorAll('.section');
console.log(allSections);

document.getElementById('section--1');
const allButton = document.getElementsByTagName('button');
console.log(allButton);

console.log(document.getElementsByClassName('btn'));

// creating and inserting elements
// .insertAdjacentHTML
