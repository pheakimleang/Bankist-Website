console.log('testing node console');

// console.log(document.documentElement);
// console.log(document.body);
// console.log(document.head);

// document.querySelector('.header');
// const allSections = document.querySelectorAll('.section');

// console.log(allSections);

// const allButton = document.getElementsByTagName('button');
// console.log(allButton);

// console.log(document.getElementsByClassName('btn'));

// //creating and inserting elements
// // .insertAdjacentHTML

////////////////////////////////////
//DOM Traversing

// const h1 = document.querySelector('h1');
//Going Downward: child
// console.log(h1.querySelectorAll('.highlight'));
// console.log(h1.childNodes);
// console.log(h1.children);
// h1.firstElementChild.style.color = 'white';
// h1.lastElementChild.style.color = 'red';

// // Going upward
// console.log(h1.parentNode);
// console.log(h1.parentElement);

// h1.closest('.header').style.background = 'var(--gradient-secondary)';
// h1.closest('h1').style.background = 'var(--gradient-secondary)';

// //Going sideway: sibling
// console.log(h1.previousElementSibling);
// console.log(h1.nextElementSibling);

// console.log(h1.previousSibling);
// console.log(h1.nextSibling);

// console.log(h1.parentElement.children);
// [...h1.parentElement.children].forEach(function (e) {
//   if (e !== h1) {
//     e.style.transform = 'scale(0.5)';
//   }
// });
