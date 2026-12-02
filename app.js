// console.log("hi");

function updateDateTime() {
    const now = new Date();
    document.getElementById("currentDate").textContent =
        now.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    document.getElementById("currentTime").textContent =
        now.toLocaleTimeString("en-US");
}
updateDateTime();
setInterval(updateDateTime, 1000);

