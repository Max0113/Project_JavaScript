
const time_day = document.getElementById("time_day");

function time() {
    const date = new Date();
    const hours_time = String(date.getHours() % 12 || 12).padStart(2, "0");
    const minutes_time = String(date.getMinutes()).padStart(2, "0");
    const seconds_time = String(date.getSeconds()).padStart(2, "0");
    const ampm_time = date.getHours() >= 12 ? "PM" : "AM";

    time_day.textContent = `${hours_time}:${minutes_time}:${seconds_time} ${ampm_time}`;
}

time();
setInterval(time, 1000);
