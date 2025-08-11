let startTime;
let running = false;
let elapsedTime = 0;
let interval;

function updateDisplay() {
  const time = elapsedTime + (running ? Date.now() - startTime : 0);
  const hours = Math.floor(time / 3600000);
  const minutes = Math.floor((time % 3600000) / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = time % 1000;

  document.getElementById('display').textContent =
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(seconds).padStart(2, '0')}.` +
    `${String(milliseconds).padStart(3, '0')}`;
}

function start() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    interval = setInterval(updateDisplay, 50); // Update every 50ms
    running = true;
  }
}

function pause() {
  if (running) {
    elapsedTime += Date.now() - startTime;
    clearInterval(interval);
    running = false;
  }
}

function reset() {
  clearInterval(interval);
  running = false;
  elapsedTime = 0;
  document.getElementById('display').textContent = '00:00:00.000';
  document.getElementById('laps').innerHTML = '';
}

function lap() {
  if (running) {
    const li = document.createElement('li');
    li.textContent = document.getElementById('display').textContent;
    document.getElementById('laps').appendChild(li);
  }
}
