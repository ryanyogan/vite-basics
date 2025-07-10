console.log('Hello World');

import './style.css';

import('./counter').then(({ initializeCounter }) => {
  initializeCounter();
});
