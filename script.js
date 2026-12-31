function updateDateTime() {
    const now = new Date();

    const dateElement = document.getElementById("date");
    const timeElement = document.getElementById("time");

    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString("en-MY", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString("en-MY", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });
    }
}

updateDateTime();
setInterval(updateDateTime, 1000);


// Welcome popup on Home page only
if (document.body.dataset.welcome === "true") {
    window.addEventListener("load", function () {
        alert("Welcome to Ariana's Personal Website! ♡");
    });
}