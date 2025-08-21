var countDownDate = new Date("August 7, 2024 18:30:00").getTime();

// Update the count down every 1 second
var x = setInterval(function () {

    // Get today's date and time
    var now = new Date().getTime();

    // Find the distance between now and the count down date
    var distance = countDownDate - now;

    // Time calculations for days, hours, minutes and seconds
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    function minTwoDigits(n) {
        return (n < 10 ? '0' : '') + n;
    }

    hours = minTwoDigits(hours);
    minutes = minTwoDigits(minutes);
    seconds = minTwoDigits(seconds);

    // Display the result in the element with id="demo"
    //   days + "d " + hours + "h " + minutes + "m " + seconds + "s "
    document.getElementById("timer").innerHTML = `
        <div class='w-full flex flex-row gap-10 gap-y-3 items-center justify-center'>
            <div class='w-full flex flex-row sm:gap-10 gap-x-5 items-center justify-center'>
            <div class="flex-col flex items-center justify-start">
                <p class="count-text text-4xl font-bold text-lightBlue">${days}</p>
                <p class="count-text text-lg font-bold text-white">Days</p>
            </div>
            <div class="flex-col flex items-center justify-start">
                <p class="count-text text-4xl font-bold text-lightBlue">${hours}</p>
                <p class="count-text text-lg font-bold text-white">Hours</p>
            </div>
            <div class="flex-col flex items-center justify-start">
                <p class="count-text text-4xl font-bold text-lightBlue">${minutes}</p>
                <p class="count-text text-lg font-bold text-white">Minutes</p>
            </div>
            <div class="flex-col flex items-center justify-start">
                <p class="count-text text-4xl font-bold text-lightBlue">${seconds}</p>
                <p class="count-text text-lg font-bold text-white">Seconds</p>
            </div>
        </div>
    </div>`;

    // If the count down is finished, write some text
    if (distance < 0) {
        clearInterval(x);
        document.getElementById("timer").innerHTML = `<p class="font-bold text-xl text-darkBlue">EXPIRED</p>`;
    }
}, 1000);
