let clock = document.querySelector("#clock");
let startBtn = document.querySelector(".buttons");
let stopBtn = document.querySelector("#stop");

let timer = null; 

startBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (timer !== null) return; 

  console.log("start");

  timer = setInterval(updateValue, 1000); 
});

stopBtn.addEventListener("click", () => {
  console.log("stop");

  clearInterval(timer);
  timer = null;

  clock.textContent = "00:00:00";
});

function updateValue() {
  const date = new Date();

  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");

  clock.textContent = `${hours}:${minutes}:${seconds}`;
}
