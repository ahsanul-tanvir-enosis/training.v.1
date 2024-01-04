
function startWatch(){
    console.log('Stop watch Begin');
    let inputHour = document.getElementById('timer_hour');
    let inputMinute = document.getElementById('timer_minute');

    let totalMinute = inputHour.value*60 + inputMinute.value;
    console.log(`totalMinute: ${totalMinute}`);
    if(totalMinute==0){
        return;
    }
    let countDown = document.getElementById('count-down');
    countDown.disabled = true;
    let lblHour = document.getElementById('hour');
    let lblMinute = document.getElementById('minute');
    let lblSecond = document.getElementById('second');

    // lblMinute.innerHTML = totalMinute;
    let totalSecond = totalMinute*60;

    let secondValue = -1;
    let minuteValue = (inputMinute.value==''? 0 : inputMinute.value);
    let hourValue = (inputHour.value==''? 0 : inputHour.value);

    lblHour.innerHTML = (hourValue < 10? '0' + hourValue: hourValue);
    lblMinute.innerHTML = (minuteValue < 10? '0' + minuteValue: minuteValue);

    console.log(`totalSecond: ${totalSecond}`);

    let clock = setInterval(function(){
        if(secondValue==0 && minuteValue==0 && hourValue==0){
            countDown.disabled = false;
            let timeUp = document.getElementById('time-up');
            timeUp.innerHTML = "Your time has finished! Thank you for your time!";
            timeUp.style.color = "red";
            clearInterval(clock);
        }
        if(secondValue==-1){
            secondValue = 59;
            minuteValue--;
        }
        if(minuteValue==-1){
            minuteValue = 59;
            hourValue--;
        }
        lblHour.innerHTML = (hourValue < 10? '0' + hourValue: hourValue);
        lblMinute.innerHTML = (minuteValue < 10? '0' + minuteValue: minuteValue);
        lblSecond.innerHTML = (secondValue < 10? '0' + secondValue: secondValue);
        
        secondValue--;
        totalSecond--;
        console.log('Start');
    },1000);

    console.log('Stop Watch End');
}