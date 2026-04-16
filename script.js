let currentTime = new Date();
const timeDisplay = document.getElementById("time");

function updateTime() {
  currentTime = new Date();
  timeDisplay.textContent = currentTime.toLocaleTimeString();
}

const timer = setInterval(updateTime, 1000);
