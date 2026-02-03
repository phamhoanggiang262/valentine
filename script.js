let messageIndex = 0;

const messages = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again 🥺",
  "Pleaseee 💔",
  "Last chance 😢"
];

// Get music element
const music = document.getElementById("bg-music");

function playMusic() {
  if (music && music.paused) {
    music.play();
  }
}

// When NO is clicked
function handleNoClick() {
  playMusic();

  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  // Change NO button text
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // Make YES button bigger
  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );

  yesButton.style.fontSize = (currentSize * 1.3) + "px";
}

// When YES is clicked
function handleYesClick() {
  playMusic();
  window.location.href = "yes_page.html";
}

// Make NO button run away
function moveNoButton() {
  const noButton = document.querySelector(".no-button");

  const maxX = window.innerWidth - noButton.offsetWidth;
  const maxY = window.innerHeight - noButton.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noButton.style.left = randomX + "px";
  noButton.style.top = randomY + "px";
}


