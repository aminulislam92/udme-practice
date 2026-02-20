let appleInput = document.getElementById("apple");
let orangeInput = document.getElementById("orange");
let form = document.getElementById("form");
let info = document.getElementById("info");
let hidden = document.querySelector("#hidden");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  hidden.classList.remove("hidden");
  hidden.classList.add("flex");

  // form এর input empty check
  if (!appleInput.value || !orangeInput.value) {
    info.innerText = "Please enter both numbers!";
    info.style.color = "red";
    return;
  }

  // from থেকে value receive
  let appleNum = Number(appleInput.value);
  let orangeNum = Number(orangeInput.value);

  // form এর input negative value check
  if (appleNum <= 0 || orangeNum <= 0) {
    info.innerText = "Numbers must be greater than 0!";
    info.style.color = "red";
    return;
  }

  // Data pass করা হয়েছে html-এ ও function-এর ভিতর
  info.innerText = fruitProcessor(appleNum, orangeNum);

  // form submit হওয়ার পর input empty করে দাও
  form.reset();
});

//একটি ফলকে চার টুকরা করার function
const cutPieces = function (fruit) {
  return fruit * 4;
};

// juice বানানোর function
const fruitProcessor = function (apples, oranges) {
  //
  const applePieces = cutPieces(apples);
  const orangePieces = cutPieces(oranges);
  const juice = `Juice with ${applePieces} pieces of apple and ${orangePieces} pieces of orange.`;
  return juice;
};
