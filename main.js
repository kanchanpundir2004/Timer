// function timing() {
//   const dive = document.getElementById("head");
//   // dive.innerHTML = "time=";
//   const timer = new Date();
//   const result = timer.toLocaleTimeString();
//   dive.innerText = result;
// }
// setInterval(timing, 1000);
// const dive = document.getElementById("head");
// dive.style.fontSize = "80px";
// dive.style.display = "flex";
// dive.style.height = "100vh";
// dive.style.justifyContent = "center";
// dive.style.alignItems = "center";

// Array of world cities and their corresponding IANA timezones
const worldCities = [
  { id: "time-ny", timeZone: "America/New_York" },
  { id: "time-london", timeZone: "Europe/London" },
  { id: "time-dubai", timeZone: "Asia/Dubai" },
  { id: "time-tokyo", timeZone: "Asia/Tokyo" },
  { id: "time-sydney", timeZone: "Australia/Sydney" },
  { id: "time-singapore", timeZone: "Asia/Singapore" },
];

function updateClocks() {
  const timer = new Date();

  // 1. Update Primary Local Clock (#head)
  const head = document.getElementById("head");
  if (head) {
    head.innerText = timer.toLocaleTimeString();
  }

  // 2. Update Primary Date Display (#date-display)
  const dateDisplay = document.getElementById("date-display");
  if (dateDisplay) {
    dateDisplay.innerText = timer
      .toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
      .toUpperCase();
  }

  // 3. Update all 6 World Clock Cards
  worldCities.forEach((city) => {
    const cityElement = document.getElementById(city.id);
    if (cityElement) {
      cityElement.innerText = timer.toLocaleTimeString("en-US", {
        timeZone: city.timeZone,
      });
    }
  });
}

// Run immediately when loaded
updateClocks();

// Update every second (1000ms)
setInterval(updateClocks, 1000);
