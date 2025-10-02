// Your code here
const counterEl = document.querySelector('#counter-value');
const buttonIn = document.querySelector('#counter-increment');
const buttonDe = document.querySelector('#counter-decrement');
let count = Number(counterEl.textContent);

buttonIn.addEventListener('click', incrementCounter);
buttonDe.addEventListener('click', decrementCounter);

function renderCounter() {
  counterEl.textContent = count;
}

function incrementCounter() {
  count++;
  renderCounter();
}

function decrementCounter() {
  if (count > 0) {
    count--;
    renderCounter();
  }
}


//SOLUTION:
/* const incrementButton = document.getElementById("counter-increment");
const decrementButton = document.getElementById("counter-decrement");
const counter = document.getElementById("counter-value");

incrementButton.addEventListener('click', () => {
  const counterValue = Number(counter.textContent);
  counter.textContent = counterValue + 1;
});

decrementButton.addEventListener('click', () => {
  const counterValue = Number(counter.textContent);
  if (counterValue <= 0) return;
  counter.textContent = counterValue - 1;
}); */