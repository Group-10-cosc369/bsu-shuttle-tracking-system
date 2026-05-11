let shuttle = document.getElementById("shuttle");
let shuttle2 = document.getElementById("shuttle2");

let eta = document.getElementById("eta");
let nextStop = document.getElementById("nextStop");
let alertBox = document.getElementById("alertMessage");
let logList = document.getElementById("logList");
let statusText = document.getElementById("status");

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

let currentStopIndex2 = 1;
let position2 = 50;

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
    updateCapacity();
    addLog("Capacity updated at " + stops[currentStopIndex] + ".");
  }

  shuttle.style.left = position + "px";
  nextStop.textContent = stops[nextIndex];

  let distance = Math.abs(targetPosition - position);
  let etaValue = Math.max(1, Math.ceil(distance / 120));
  eta.textContent = etaValue + " minutes";

  if (position === targetPosition) {
    eta.textContent = "Arrived";
  }

  highlightNextStop(nextIndex);

  if (currentStopIndex === stops.length - 1 && position === stopPositions[stops.length - 1]) {
    setTimeout(() => {
      currentStopIndex = 0;
      position = stopPositions[0];
      shuttle.style.left = position + "px";
    }, 2000);
  }
}

function moveSecondShuttle() {
  if (!moving || !shuttle2) return;

  position2 += 1.5;

  if (position2 > 760) {
    position2 = 50;
  }

  shuttle2.style.left = position2 + "px";
}

function highlightNextStop(nextIndex) {
  let allStops = document.querySelectorAll(".stop");

  allStops.forEach(stop => {
    stop.classList.remove("active-stop");
  });

  if (allStops[nextIndex]) {
    allStops[nextIndex].classList.add("active-stop");
  }
}

function sendAlert() {
  alertBox.textContent = "Shuttle delayed due to traffic.";
  statusText.textContent = "Delayed";
  addLog("Admin sent a service alert.");
  updateLastUpdated("Service alert sent");
}

function clearAlert() {
  alertBox.textContent = "No current alerts.";
  statusText.textContent = "On Time";
  addLog("Alert cleared.");
  updateLastUpdated("Alert cleared");
}

function updateRouteStatus() {
  statusText.textContent = "Route status updated by driver.";
  addLog("Driver updated route status.");
  updateLastUpdated("Route status updated");
}

function reportIssue() {
  alertBox.textContent = "Driver reported a service issue.";
  statusText.textContent = "Issue Reported";
  addLog("Driver reported a service issue.");
  updateLastUpdated("Service issue reported");
}

function toggleMovement() {
  moving = !moving;

  if (moving) {
    addLog("Shuttle movement resumed.");
    updateLastUpdated("Shuttle resumed");
  } else {
    addLog("Shuttle movement paused.");
    updateLastUpdated("Shuttle paused");
  }
}

function changeRoute() {
  let selectedRoute = document.getElementById("routeSelect").value;

  currentRoute = selectedRoute;
  stops = routes[currentRoute].stops;
  stopPositions = routes[currentRoute].positions;

  currentStopIndex = 0;
  position = stopPositions[0];
  shuttle.style.left = position + "px";

  document.getElementById("routeName").textContent = selectedRoute;

  addLog("User switched to " + selectedRoute + ".");
  updateLastUpdated("Route changed");

  if (selectedRoute === "Express Route") {
    alertBox.textContent = "Express Route selected. Fewer stops available.";
  } else {
    alertBox.textContent = "No current alerts.";
  }
}

function updateCapacity() {
  let occupiedSeats = Math.floor(Math.random() * 21);
  document.getElementById("capacity").textContent = occupiedSeats + " / 20 seats occupied";
}

function addLog(message) {
  let li = document.createElement("li");
  li.textContent = message;
  logList.appendChild(li);
}

function updateCurrentTime() {
  let now = new Date();
  document.getElementById("currentTime").textContent =
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function updateLastUpdated(message) {
  let now = new Date();
  document.getElementById("lastUpdated").textContent =
    message + " at " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

setInterval(moveShuttle, 80);
setInterval(moveSecondShuttle, 80);
setInterval(updateCurrentTime, 1000);

updateCurrentTime();
updateLastUpdated("System started");
function changeView() {
  let selectedView = document.getElementById("viewSelect").value;

  let userDashboard = document.querySelector(".user-dashboard");
  let adminControls = document.getElementById("adminControls");
  let driverControls = document.getElementById("driverControls");

  // reset
  userDashboard.style.display = "block";
  adminControls.style.display = "block";
  driverControls.style.display = "block";

  if (selectedView === "user") {
    adminControls.style.display = "none";
    driverControls.style.display = "none";
  }

  if (selectedView === "admin") {
    userDashboard.style.display = "none";
    driverControls.style.display = "none";
  }

  if (selectedView === "driver") {
    userDashboard.style.display = "none";
    adminControls.style.display = "none";
  }

  addLog(selectedView + " interface selected.");
}