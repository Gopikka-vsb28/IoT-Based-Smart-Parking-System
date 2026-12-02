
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

    // Update Dashboard
    const total = slots.length;
    const occupied = slots.filter(slot => slot.occupied).length;
    const available = total - occupied;

    document.getElementById("totalSlots").textContent = total;
    document.getElementById("availableSlots").textContent = available;
    document.getElementById("occupiedSlots").textContent = occupied;
}


function allocateSlot() {
    const category = document.getElementById("category").value;
    const model = document.getElementById("model").value;
    const vehicle = vehicles[category][model];

    const suitableSlots = slots.filter(slot =>
        slot.type === category &&
        !slot.occupied &&
        slot.length >= vehicle.length + 0.2 &&
        slot.width >= vehicle.width + 0.2
    );

    suitableSlots.sort((a, b) =>
        (a.length * a.width) - (b.length * b.width)
    );

    const result = document.getElementById("result");

    if (suitableSlots.length === 0) {
        result.textContent = "No Suitable Parking Slot Available.";
        return;
    }

    const selected = suitableSlots[0];
    selected.occupied = true;

    result.textContent =
        `Your Parking Slot is ${selected.id}`;

    displaySlots();
}

function releaseSlot(id) {
    const slot = slots.find(s => s.id === id);

    if (slot) {
        slot.occupied = false;
        document.getElementById("result").textContent =
            `${id} is now available.`;
        displaySlots();
    }
}

updateModels();
displaySlots();
