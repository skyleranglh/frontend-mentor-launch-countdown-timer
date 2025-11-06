const countdown = document.querySelector(".countdown");
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const pad = (num) => String(num).padStart(2, "0");

document.addEventListener("DOMContentLoaded", () => {
  const days = daysElement.querySelector(".value");
  const hours = hoursElement.querySelector(".value");
  const minutes = minutesElement.querySelector(".value");
  const seconds = secondsElement.querySelector(".value");

  const timer = setInterval(() => {
    let d = parseInt(days.textContent);
    let h = parseInt(hours.textContent);
    let m = parseInt(minutes.textContent);
    let s = parseInt(seconds.textContent);

    if (d === 0 && h === 0 && m === 0 && s === 0) {
      clearInterval(timer);
      return;
    }

    if (s === 0) {
      s = 59;
      if (m === 0) {
        m = 59;
        if (h === 0) {
          h = 23;
          if (d > 0) {
            h = 23;
            d = 0;
          } else {
            h = 0;
            m = 0;
            s = 0;
          }
        } else {
          h--;
        }
      } else {
        m--;
      }
    } else {
      s--;
    }

    days.textContent = pad(d);
    hours.textContent = pad(h);
    minutes.textContent = pad(m);
    seconds.textContent = pad(s);
  }, 0.0000000000000000000000000000001);
});
