
const vehicles = {
    two: {
        "Bike": { length: 2.0, width: 0.8 },
        "Scooter": { length: 1.9, width: 0.7 },
        "Electric Bike": { length: 1.8, width: 0.7 }
    },

    four: {
        "Hatchback": { length: 3.8, width: 1.7 },
        "Sedan": { length: 4.4, width: 1.8 },
        "SUV": { length: 4.8, width: 2.0 },
        "Tempo": { length: 5.5, width: 2.3 }
    }
};

const slots = [
    { id: "S1", type: "two", length: 2.2, width: 1.2, occupied: false },
    { id: "S2", type: "two", length: 2.2, width: 1.2, occupied: false },
    { id: "S3", type: "two", length: 2.2, width: 1.2, occupied: false },
    { id: "S4", type: "four", length: 4.5, width: 2.2, occupied: false },
    { id: "S5", type: "four", length: 5.0, width: 2.5, occupied: false },
    { id: "S6", type: "four", length: 6.0, width: 2.8, occupied: false }
];
// Vehicle Entry & Exit History
const savedSlots = JSON.parse(
    localStorage.getItem("parkingSlots")
);

if (savedSlots) {
    savedSlots.forEach(savedSlot => {
        const slot = slots.find(s => s.id === savedSlot.id);

        if (slot) {
            slot.occupied = savedSlot.occupied;
        }
    });
}
const parkingHistory = JSON.parse(
    localStorage.getItem("parkingHistory")
) || [];

function updateModels() {
    const category = document.getElementById("category").value;
    const model = document.getElementById("model");

    model.innerHTML = "";

    Object.keys(vehicles[category]).forEach(name => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        model.appendChild(option);
    });

    showDimensions();
}

function showDimensions() {
    const category = document.getElementById("category").value;
    const model = document.getElementById("model").value;

    if (!model) return;

    const vehicle = vehicles[category][model];

    document.getElementById("dimensions").textContent =
        `Length: ${vehicle.length} m | Width: ${vehicle.width} m`;
}



function displaySlots() {
    const container = document.getElementById("slots");

    if (!container) return;

    container.innerHTML = "";

    slots.forEach(slot => {
        const div = document.createElement("div");

        div.className = "slot " +
            (slot.occupied ? "occupied" : "available") +
            (slot.type === "two" ? " bike-slot" : " car-slot");

        div.innerHTML = `
            <h3>${slot.id}</h3>
            <p>${slot.type === "two" ? "Two Wheeler" : "Four Wheeler"}</p>
            <p>Size: ${slot.length}m × ${slot.width}m</p>
            <strong>${slot.occupied ? "Occupied" : "Available"}</strong>
            <br>
            <button onclick="releaseSlot('${slot.id}')">
                Release Slot
            </button>
        `;

        container.appendChild(div);
    });

    const total = slots.length;
    const occupied = slots.filter(slot => slot.occupied).length;

    document.getElementById("totalSlots").textContent = total;
    document.getElementById("availableSlots").textContent = total - occupied;
    document.getElementById("occupiedSlots").textContent = occupied;
}
function saveHistory() {
    localStorage.setItem(
        "parkingHistory",
        JSON.stringify(parkingHistory)
    );
}
function displayHistory() {
    const body = document.getElementById("historyBody");

    if (!body) return;

    body.innerHTML = "";

    if (parkingHistory.length === 0) {
        body.innerHTML = `
            <tr>
                <td colspan="5">No parking history available.</td>
            </tr>
        `;
        return;
    }

    parkingHistory.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.vehicle}</td>
            <td>${item.vehicleNumber}</td>
            <td>${item.slot}</td>
            <td>${item.entryTime}</td>
            <td>${item.exitTime}</td>
            <td>${item.status}</td>
        `;

        body.appendChild(row);
    });
}


function allocateSlot() {
    const category = document.getElementById("category").value;
    const model = document.getElementById("model").value;
    const vehicle = vehicles[category][model];
    const vehicleNumber = document.getElementById("vehicleNumber").value.trim().toUpperCase();
    if (vehicleNumber === "") {
    document.getElementById("result").textContent =
        "Please Enter Vehicle Registration Number.";
    return;
}

const alreadyParked = parkingHistory.some(item =>
    item.vehicleNumber === vehicleNumber &&
    item.status === "Parked"
);

if (alreadyParked) {
    document.getElementById("result").textContent =
        "Vehicle Already Parked!";
    return;
}

    const suitableSlots = slots.filter(slot =>
        slot.type === category &&
        !slot.occupied &&
        slot.length >= vehicle.length + 0.2 &&
        slot.width >= vehicle.width + 0.2
    );

    suitableSlots.sort((a, b) =>
        (a.length * a.width) - (b.length * b.width)
    );
    alert(
    "Category: " + category +
    "\nModel: " + model +
    "\nVehicle: " + JSON.stringify(vehicle) +
    "\nSuitable Slots: " + suitableSlots.length
);

    const result = document.getElementById("result");

    if (suitableSlots.length === 0) {
        result.textContent = "No Suitable Parking Slot Available.";
        return;
    }

    const selected = suitableSlots[0];
    alert("Selected Slot: " + selected.id);
    selected.occupied = true;
    saveSlots();
    const entry = {
    vehicle: model,
    vehicleNumber: vehicleNumber,
    slot: selected.id,
    entryTime: new Date().toLocaleTimeString(),
    exitTime: "-",
    status: "Parked"
};

parkingHistory.unshift(entry);
saveHistory();
selected.historyEntry = entry;


displayHistory();

    result.textContent =
    `Your Parking Slot is ${selected.id}`;

alert("Allocation Completed Successfully!");

displaySlots();
}

function releaseSlot(id) {
    const slot = slots.find(s => s.id === id);

    if (slot) {

    if (slot.historyEntry) {
        slot.historyEntry.exitTime = new Date().toLocaleTimeString();
        slot.historyEntry.status = "Exited";
        slot.historyEntry = null;
    }

    slot.occupied = false;
    saveSlots();
    saveHistory();
    displayHistory();
        document.getElementById("result").textContent =
            `${id} is now available.`;
        displaySlots();
    }
}

updateModels();
displaySlots();
displayHistory();