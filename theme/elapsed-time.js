function updateElapsedCounter() {
    const counters = document.querySelectorAll(".elapsed-value");

    counters.forEach(counter => {
        const start = new Date(counter.dataset.since);
        const now = new Date();

        if (isNaN(start.getTime())) return;

        let months =
            (now.getUTCFullYear() - start.getUTCFullYear()) * 12 +
            (now.getUTCMonth() - start.getUTCMonth());

        if (now.getUTCDate() < start.getUTCDate()) {
            months--;
        }

        const monthDate = new Date(start);
        monthDate.setUTCMonth(monthDate.getUTCMonth() + months);

        const days = Math.floor(
            (now.getTime() - monthDate.getTime()) / 86400000
        );

        counter.innerHTML =
            `Running as a single continuous iteration for` +
            `<span class="elapsed-time">${months} months and ${days} days</span>`;
    });
}

window.startElapsedCounter = function() {
    updateElapsedCounter();
    setInterval(updateElapsedCounter, 60000);
}

if (document.querySelector("[data-enable-elapsed-counter]")) {
    window.startElapsedCounter();
}