let homeScore = 0;
let guestScore = 0;
let homeScoreDisplay = document.getElementById("home-score");
let guestScoreDisplay = document.getElementById("guest-score");

let clockEl = document.getElementById("game-clock");
let clockMinuteDec = 4;
let clockMinuteUni = 8;
let clockSecondsDec = 0;
let clockSecondsUni = 0;

let clockInterval;

updateClock();

function addHome1() {
    homeScore += 1;
    homeScoreDisplay.textContent = homeScore;
}

function addHome2() {
    homeScore += 2;
    homeScoreDisplay.textContent = homeScore;
}

function addHome3() {
    homeScore += 3;
    homeScoreDisplay.textContent = homeScore;
}


function addGuest1() {
    guestScore += 1;
    guestScoreDisplay.textContent = guestScore;
}

function addGuest2() {
    guestScore += 2;
    guestScoreDisplay.textContent = guestScore;
}

function addGuest3() {
    guestScore += 3;
    guestScoreDisplay.textContent = guestScore;
}

function resetGuest() {
    guestScore = 0;
    guestScoreDisplay.textContent = guestScore;
}

function resetHome() {
    homeScore = 0;
    homeScoreDisplay.textContent = homeScore;
}

function startClock() {
    if (!clockInterval) {
        clockInterval = setInterval(decSecond, 1000);
        updateClock();
    }
}

function stopClock() {
    clearInterval(clockInterval);
    clockInterval = null;
}

function resetClock() {
    clockMinuteDec = 4;
    clockMinuteUni = 8;
    clockSecondsDec = 0;
    clockSecondsUni = 0;
    updateClock();
}

function updateClock() {
    // clockEl.textContent = clockMinuteDec * 10 + clockMinuteUni + ":" + clockSecondsDec * 10 + clockSecondsUni;
        clockEl.textContent = clockMinuteDec * 10 + clockMinuteUni + ":" + clockSecondsDec + clockSecondsUni;

}


function decSecond() {
    if (clockSecondsUni > 0) {
        clockSecondsUni--;
    } else if (clockSecondsDec > 0) {
        clockSecondsDec--;
        clockSecondsUni = 9;
    } else if (clockMinuteUni > 0) {
        clockMinuteUni--;
        clockSecondsDec = 5;
        clockSecondsUni = 9;
    } else if (clockMinuteDec > 0) {
        clockMinuteDec--;
        clockMinuteUni = 9;
        clockSecondsDec = 5;
        clockSecondsUni = 9;
    } else {
        clearInterval(clockInterval);
    }
    updateClock();
}
