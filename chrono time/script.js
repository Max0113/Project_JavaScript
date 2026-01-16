const chrono_time_bord2 = document.getElementById("chrono_time_bord")
let timer = null; // Make timer accessible globally
let ms_sec = 0
let sec = 0;
let min = 0;
let hour = 0;
let isRunning = false;

function start(){
    if (isRunning) return ;

    isRunning = true ;
    
    if (timer) {
        clearInterval(timer);
    }

    timer = setInterval(() => {
        ms_sec++;

        if (ms_sec === 60) {
            ms_sec = 0;
            sec++;
        }

        if (sec === 60) {
            sec = 0;
            min++;
        }

        if (min === 60) {
            min = 0;
            hour++;
        }

        if (hour === 24) {
            clearInterval(timer);
            alert("Stop time");
        }

        chrono_time_bord2.innerHTML =
            `${hour.toString().padStart(2, '0')}:` +
            `${min.toString().padStart(2, '0')}:` +
            `${sec.toString().padStart(2, '0')}.` +
            `${ms_sec.toString().padStart(2, '0')}`;

    }, 10);  
    console.log(timer)                                           
}

function stop(){
    if (timer) {
        clearInterval(timer);
        isRunning = false;
        timer = null;
    }
}

function reset() {
    stop();
    sec = 0;
    min = 0;
    hour = 0;
    chrono_time_bord2.innerHTML = "00:00:00.00";
}

