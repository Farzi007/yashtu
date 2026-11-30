const form = document.querySelector("#ride-form");
const pickup = document.querySelector("#pickup");
const destination = document.querySelector("#destination");
const dateInput = document.querySelector("#travel-date");
const message = document.querySelector("#form-message");
const directionButtons = document.querySelectorAll(".direction-option");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const AIRPORT = "Kempegowda International Airport";

let direction = "to";

function setDirection(button) {
  direction = button.dataset.direction;
  const toAirport = direction === "to";
  directionButtons.forEach((item) => {
    const isActive = item === button;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
  pickup.placeholder = toAirport ? "Where should we pick you up?" : AIRPORT;
  destination.placeholder = toAirport ? AIRPORT : "Where are you headed?";
  message.textContent = "";
}

directionButtons.forEach((button) => {
  button.addEventListener("click", () => setDirection(button));
});

function localISODate(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
dateInput.min = localISODate(new Date());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const from = pickup.value.trim();
  const to = destination.value.trim();
  const date = dateInput.value;
  if (!from || !to || !date) {
    message.textContent = "Add your route and travel date to continue.";
    return;
  }
  const readableDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const journey = direction === "to" ? "to-airport" : "from-airport";
  message.textContent = `Your ${journey} search is ready: ${from} → ${to}, ${readableDate}. Ride search will be connected when bookings are enabled.`;
});

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileMenu.addEventListener("click", (event) => {
  if (event.target.tagName !== "A") return;
  mobileMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

document.querySelector("#year").textContent = new Date().getFullYear();
