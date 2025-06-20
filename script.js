'use strict';

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
const changeWidth = function (width) {
  document.querySelector('.number').style.width = width;
};

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let highScore = 0;
let score = 20;
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  if (!guess) {
    displayMessage('No Number Entered!🫠');
  } else if (score <= 1 && guess !== secretNumber) {
    displayMessage('You lost the Game😢');
    score--;
    document.querySelector('.score').textContent = score;
  } else if (guess === secretNumber) {
    displayMessage('Correct Number!🥳');

    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').textContent = secretNumber;
    changeWidth('30rem');
  } else if (guess !== secretNumber) {
    score--;
    document.querySelector('.score').textContent = score;
    displayMessage(guess > secretNumber ? 'Too High!📈' : 'Too Low!📉');
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  document.querySelector('.score').textContent = score;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  displayMessage('Start guessing...');

  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';

  document.querySelector('body').style.backgroundColor = '#222';
  changeWidth('15rem');
});
