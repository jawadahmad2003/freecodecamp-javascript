
function fortuneTeller() {
  const fortune1 = "You will have a great day!";
  const fortune2 = "You will learn something new.";
  const fortune3 = "Good luck is coming your way.";
  const fortune4 = "You will meet a new friend.";
  const fortune5 = "Your hard work will pay off.";

  const randomNumber = Math.floor(Math.random() * 5) + 1;

  let selectedFortune;

  if (randomNumber === 1) {
    selectedFortune = fortune1;
  } else if (randomNumber === 2) {
    selectedFortune = fortune2;
  } else if (randomNumber === 3) {
    selectedFortune = fortune3;
  } else if (randomNumber === 4) {
    selectedFortune = fortune4;
  } else {
    selectedFortune = fortune5;
  }

  console.log(selectedFortune);
}

fortuneTeller();
