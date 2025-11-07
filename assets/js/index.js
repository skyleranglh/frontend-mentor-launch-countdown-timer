const getElements = () => ({
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
});

const getInitialTime = ({ days, hours, minutes, seconds }) => ({
  days: parseInt(days.querySelector(".value").textContent),
  hours: parseInt(hours.querySelector(".value").textContent),
  minutes: parseInt(minutes.querySelector(".value").textContent),
  seconds: parseInt(seconds.querySelector(".value").textContent),
});

const pad = (num) => String(num).padStart(2, "0");

const updateDisplay = (elements, time) => {
  Object.keys(time).forEach((timeUnit) => {
    elements[timeUnit].querySelector(".value").textContent = pad(
      time[timeUnit]
    );
  });
};

const decrementTime = ({ days, hours, minutes, seconds }) => {
  seconds--;
  if (seconds < 0) {
    seconds = 59;
    minutes--;
  }
  if (minutes < 0) {
    minutes = 59;
    hours--;
  }
  if (hours < 0) {
    hours = 23;
    days--;
  }

  return { days, hours, minutes, seconds };
};

const isTimeUp = ({ days, hours, minutes, seconds }) =>
  days === 0 && hours === 0 && minutes === 0 && seconds === 0;

document.addEventListener("DOMContentLoaded", () => {
  const elements = getElements();
  let time = getInitialTime(elements);

  const timer = setInterval(() => {
    if (isTimeUp(time)) {
      clearInterval(timer);
      return;
    }

    time = decrementTime(time);
    updateDisplay(elements, time);
  }, 1000);
});
