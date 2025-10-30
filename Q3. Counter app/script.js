let count = 0;

const countDisplay = document.getElementById('count');
const message = document.getElementById('message');

document.getElementById('increase').addEventListener('click', () => {
  count++;
  updateDisplay();
});

document.getElementById('decrease').addEventListener('click', () => {
  count--;
  updateDisplay();
});

document.getElementById('reset').addEventListener('click', () => {
  count = 0;
  updateDisplay();
});

function updateDisplay() {
  countDisplay.textContent = count;

  if (count < 0) {
    message.textContent = 'Low Count';
    message.style.color = 'red';
  } else if (count > 10) {
    message.textContent = 'High Count';
    message.style.color = 'orange';
  } else {
    message.textContent = '';
  }
}
