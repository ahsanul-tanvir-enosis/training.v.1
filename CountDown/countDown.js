function makeTwoDigitSign(value) {
  if (value < 10) return "0" + value;
  return value;
}

// 1. startWatch() implementation
function startWatch() {
  // 1.1 geting inputs using ID
  let inputHour = document.getElementById("timer_hour");
  let inputMinute = document.getElementById("timer_minute");

  let totalMinute = inputHour.value * 60 + inputMinute.value;

  // 1.2 checking if totalMinute is zero
  if (totalMinute == 0) {
    return false;
  }

  // 2. getting all display id
  let countDown = document.getElementById("count-down");
  countDown.disabled = true;
  let lblHour = document.getElementById("hour");
  let lblMinute = document.getElementById("minute");
  let lblSecond = document.getElementById("second");

  let totalSecond = totalMinute * 60;

  // 2.1 checking if there is a null value
  let secondValue = -1;
  let minuteValue = inputMinute.value == "" ? 0 : inputMinute.value;
  let hourValue = inputHour.value == "" ? 0 : inputHour.value;

  // 2.2 ensure to display two digits in the beginning.
  lblHour.innerHTML = makeTwoDigitSign(hourValue);
  lblMinute.innerHTML = makeTwoDigitSign(minuteValue);

  // 3. setInterval implementation
  let clock = setInterval(function () {
    // 3.1 checking conditions to break Interval
    if (secondValue == 0 && minuteValue == 0 && hourValue == 0) {
      countDown.disabled = false;
      let timeUp = document.getElementById("time-up");
      timeUp.innerHTML = "Your time has finished! Thank you for your time!";
      timeUp.style.color = "red";
      timeUp.style.backgroundColor = "black";
      clearInterval(clock);
    }

    // 3.2 checking if second goes lower than 0 to decrease a minute
    if (secondValue == -1) {
      secondValue = 59;
      minuteValue--;
    }

    // 3.3 checking if minute goes lower than 0 to decrease an hour
    if (minuteValue == -1) {
      minuteValue = 59;
      hourValue--;
    }

    // 3.4 ensure to display two digits always.
    lblHour.innerHTML = makeTwoDigitSign(hourValue);
    lblMinute.innerHTML = makeTwoDigitSign(minuteValue);
    lblSecond.innerHTML = makeTwoDigitSign(secondValue);

    secondValue--;
    totalSecond--;
  }, 1000);
}
