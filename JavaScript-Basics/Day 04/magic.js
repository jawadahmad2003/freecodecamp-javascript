
const answer1 = "Yes, definitely!";
const answer2 = "No, not today.";
const answer3 = "Maybe, try again.";
const answer4 = "You can count on it.";
const answer5 = "The future is uncertain.";

const randomNumber = Math.floor(Math.random() * 5) + 1;

let selectedAnswer;

if (randomNumber === 1) {
  selectedAnswer = answer1;
} else if (randomNumber === 2) {
  selectedAnswer = answer2;
} else if (randomNumber === 3) {
  selectedAnswer = answer3;
} else if (randomNumber === 4) {
  selectedAnswer = answer4;
} else {
  selectedAnswer = answer5;
}

console.log(selectedAnswer);
