let shuttle = document.getElementById("shuttle");
let eta = document.getElementById("eta");
let nextStop = document.getElementById("nextStop");
let alertBox = document.getElementById("alertMessage");
let logList = document.getElementById("logList");
let statusText = document.getElementById("status");

let shuttle2 = document.getElementById("shuttle2");
let position2 = 50;
let currentStopIndex2 = 1;

let routes = {
  "Campus Loop": {
    stops: ["Student Center", "Library", "Computer Science Building", "Parking Lot"],
    positions: [50, 260, 500, 720]
  },
  "Express Route": {
    stops: ["Student Center", "Computer Science Building", "Parking Lot"],
    positions: [50, 500, 720]
  }
};

let currentRoute = "Campus Loop";
let stops = routes[currentRoute].stops;
let stopPositions = routes[currentRoute].positions;
let currentStopIndex = 0;
let position = stopPositions[currentStopIndex];
let moving = true;

function moveShuttle() {
  if (!moving) return;

  let nextIndex = currentStopIndex + 1;

  if (nextIndex >= stops.length) {
    nextIndex = 0;
  }

  let targetPosition = stopPositions[nextIndex];

  if (position < targetPosition) {
    position += 1;
  } else {
    currentStopIndex = nextIndex;
  }

  shuttle.style.left = position + "px";

  nextStop.textContent = stops[nextIndex];
  // Highlight next stop
document.querySelectorAll(".stop").forEach(stop => {
  stop.classList.remove("active-stop");
});

let allStops = document.querySelectorAll(".stop");

allStops.forEach((stop, index) => {
  stop.classList.remove("active-stop");

  if (index < stops.length && index === nextIndex) {
    stop.classList.add("active-stop");
  }
});

  let distance = Math.abs(targetPosition - position);
  let etaValue = Math.max(1, Math.ceil(distance / 120));
  eta.textContent = etaValue + " minutes";

  if (position === targetPosition) {
  eta.textContent = "Arrived";
  updateCapacity();
  addLog("Capacity updated at " + stops[currentStopIndex] + ".");
}

  if (currentStopIndex === stops.length - 1) {
    setTimeout(() => {
      currentStopIndex = 0;
      position = stopPositions[0];
      shuttle.style.left = position + "px";
    }, 2000);
  }
}

setInterval(moveShuttle, 80);

function sendAlert() {
  alertBox.textContent = "Shuttle delayed due to traffic.";
  statusText.textContent = "Delayed";
  addLog("Admin sent a service alert.");
}

function clearAlert() {
  alertBox.textContent = "No current alerts.";
  statusText.textContent = "On Time";
  addLog("Alert cleared.");
}

function updateRouteStatus() {
  statusText.textContent = "Route status updated by driver.";
  addLog("Driver updated route status.");
}

function reportIssue() {
  alertBox.textContent = "Driver reported a service issue.";
  statusText.textContent = "Issue Reported";
  addLog("Driver reported a service issue.");
}

function addLog(message) {
  let li = document.createElement("li");
  li.textContent = message;
  logList.appendChild(li);
}
function toggleMovement() {
  moving = !moving;

  if (moving) {
    addLog("Shuttle movement resumed.");
  } else {
    addLog("Shuttle movement paused.");
  }
}function changeRoute() {
  let selectedRoute = document.getElementById("routeSelect").value;

  currentRoute = selectedRoute;
  stops = routes[currentRoute].stops;
  stopPositions = routes[currentRoute].positions;

  currentStopIndex = 0;
  position = stopPositions[0];
  shuttle.style.left = position + "px";

  document.getElementById("routeName").textContent = selectedRoute;

  addLog("User switched to " + selectedRoute);

  if (selectedRoute === "Express Route") {
    alertBox.textContent = "Express Route selected (fewer stops).";
  } else {
    alertBox.textContent = "No current alerts.";
  }
}
function updateCapacity() {
  let occupiedSeats = Math.floor(Math.random() * 21);
  document.getElementById("capacity").textContent = occupiedSeats + " / 20 seats occupied";
}
function moveSecondShuttle() {
  let nextIndex = currentStopIndex2 + 1;

  if (nextIndex >= stops.length) {
    nextIndex = 0;
  }

  let targetPosition = stopPositions[nextIndex];

  if (position2 < targetPosition) {
    position2 += 1.5; // slightly different speed
  } else {
    currentStopIndex2 = nextIndex;
  }

  shuttle2.style.left = position2 + "px";
}
setInterval(moveSecondShuttle, 80);

