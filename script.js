'use strict';

let randomNumber = Math.floor(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  if (score > 1) {
    if (!guess) {
      setValue('message', '⛔ NO Number!');
    } else if (randomNumber === guess) {
      document.body.style.backgroundColor = 'green';
      document.querySelector('.number').style.width = '30rem';
      setValue('message', '🎉 Congrats!');
      setValue('number', randomNumber);
      if (score > highScore) {
        highScore = score;
        document.querySelector('.highscore').textContent = highScore;
      }
    } else if (guess !== randomNumber) {
      setValue('message', guess > randomNumber ? '📈 Too high!' : '📉 Too low');
      document.body.style.backgroundColor = 'red';
      score--;
      setValue('score', score);
    }
  } else {
    document.querySelector('.message').textContent = '🎮 Game Over!';
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  setValue('score', score);
  setValue('message', 'Start guessing...');
  setValue('number', '?');
  setValue('guess', '');
  document.body.style.backgroundColor = '#222';
  randomNumber = Math.floor(Math.random() * 20) + 1;
});

function setValue(className, value) {
  const element = document.querySelector(`.${className}`);

  if (element) {
    // Check if it's an input-like element and set .value
    if (
      element.tagName === 'INPUT' ||
      element.tagName === 'TEXTAREA' ||
      element.tagName === 'SELECT'
    ) {
      element.value = value;
    } else {
      // For other elements, set textContent
      element.textContent = value;
    }
  }
}
