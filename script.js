'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let highscore = 0;
const message = function(message){
 document.querySelector('.message').textContent = message;
}

document.querySelector('.check').addEventListener('click', function () {
    let guess = Number(document.querySelector('.guess').value);
    let score = Number(document.querySelector('.score').textContent);
    if (!guess) {
        message("No Number yet") ;
    }
    else if (guess === secretNumber) {
        message("Correct Number") ;
        document.querySelector('body').style.background = '#32e425';
        document.querySelector('.number').style.width = '30rem';
        document.querySelector('.number').textContent = secretNumber;

        if (score > highscore) {
            highscore = score;
            document.querySelector('.highscore').textContent = highscore;
        }

    }
    else if (guess !== secretNumber) {
        if (score > 1) {
            message(guess > secretNumber ? "Too High" : "Too Low") ;
            score--;
            document.querySelector('.score').textContent = score;
        }
        else {
            message("You Lost Game!!");
            document.querySelector('.score').textContent = 0;
        }
    }
    else if (guess > secretNumber) {
        if (score > 1) {
            message("Too High");
            score--;
            document.querySelector('.score').textContent = score;
        }
        else {
            message("You Lost Game!!");
            document.querySelector('.score').textContent = 0;
        }

    }
    else if (guess < secretNumber) {
        if (score > 1) {
            message("Too Low");
            score--;
            document.querySelector('.score').textContent = score;
        }
        else {
            message("You Lost Game!!");
            document.querySelector('.score').textContent = 0;
        }

    }

});

document.querySelector('.again').addEventListener('click', function () {
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    document.querySelector('.score').textContent = 20;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.message').textContent = "Start guessing...";
    document.querySelector('body').style.background = '#222';
    document.querySelector('.number').style.width = '15rem';
    document.querySelector('.guess').value = '';
});
