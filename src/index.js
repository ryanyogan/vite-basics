import './style.css';

import image from './steve-after-a-workshop.jpg?h=400&format=webp';

const img = document.createElement('img');
img.src = image;

document.querySelector('#content').appendChild(img);

import('./counter').then(({ initializeCounter }) => {
  initializeCounter();
});
