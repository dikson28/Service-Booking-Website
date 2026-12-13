// TASK 1 + TASK 2: SERVICE BOOKING WEBSITE

const serviceContainer = document.getElementById("serviceContainer");
const searchInput = document.getElementById("searchInput");

const bookingForm = document.getElementById("bookingForm");
const customerName = document.getElementById("customerName");
const serviceSelect = document.getElementById("serviceSelect");
const bookingDate = document.getElementById("bookingDate");
const bookingSlot = document.getElementById("bookingSlot");
const serviceDetails = document.getElementById("serviceDetails");
const bookingMessage = document.getElementById("bookingMessage");

let allServices = [];

// Set today's date as the minimum booking date
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

bookingDate.min = localToday;

// Load CSV data
async function loadServices() {
    try {
        const response = await fetch("./practice-data.csv");

        if (!response.ok) {
            throw new Error("Unable to load practice-data.csv");
        }

        const csvText = await response.text();
        const rows = csvText.trim().split(/\r?\n/);

        const headers = rows[0]
            .replace(/^\uFEFF/, "")
            .split(",")
            .map(h => h.trim().toLowerCase());

        allServices = rows.slice(1).map(row => {
            const values = row.split(",");
            const service = {};

            headers.forEach((header, index) => {
                service[header] = (values[index] || "").trim();
            });

            return service;
        }).filter(service => service.service_id);

        displayServices(allServices);
        populateBookingServices();

    } catch (error) {
        serviceContainer.textContent = error.message;
        console.error(error);
    }
}

// Display service cards
function displayServices(services) {
    serviceContainer.replaceChildren();

    if (services.length === 0) {
        serviceContainer.textContent = "No matching services found.";
        return;
    }

    services.forEach(service => {
        const card = document.createElement("div");
        card.className = "service-card";

        const title = document.createElement("h3");
        title.textContent = service.name;

        const id = document.createElement("p");
        id.textContent = "Service ID: " + service.service_id;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + service.duration_min + " minutes";

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + service.price;

        const slot = document.createElement("p");
        slot.textContent = "Available Slot: " + service.available_slot;

        card.append(title, id, duration, price, slot);
        serviceContainer.appendChild(card);
    });
}

// Task 1 search functionality
searchInput.addEventListener("input", function () {
    const searchValue = this.value.trim().toLowerCase();

    const filteredServices = allServices.filter(service =>
        service.name.toLowerCase().includes(searchValue) ||
        service.service_id.toLowerCase().includes(searchValue)
    );

    displayServices(filteredServices);
});

// Fill service dropdown
function populateBookingServices() {
    allServices.forEach(service => {
        const option = document.createElement("option");

        option.value = service.service_id;
        option.textContent = service.name + " (" + service.service_id + ")";

        serviceSelect.appendChild(option);
    });
}

// Show selected service details and available slot
serviceSelect.addEventListener("change", function () {

    const selectedService = allServices.find(
        service => service.service_id === this.value
    );

    serviceDetails.textContent = "";
    bookingSlot.innerHTML =
        '<option value="">Select a time slot</option>';

    if (!selectedService) {
        return;
    }

    serviceDetails.textContent =
        "Service: " + selectedService.name +
        " | Duration: " + selectedService.duration_min +
        " minutes | Price: ₹" + selectedService.price;

    const option = document.createElement("option");

    option.value = selectedService.available_slot;
    option.textContent = selectedService.available_slot;

    bookingSlot.appendChild(option);

});
// Show validation errors
function showError(id, message) {
    document.getElementById(id).textContent = message;
}

// Clear previous errors
function clearErrors() {
    ["nameError", "serviceError", "dateError", "slotError"]
        .forEach(id => showError(id, ""));
}

// Booking form validation
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors();
    bookingMessage.textContent = "";
    bookingMessage.style.color = "green";

    let valid = true;

    const name = customerName.value.trim();
    const selectedService = allServices.find(
        service => service.service_id === serviceSelect.value
    );

    if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(name)) {
        showError("nameError", "Enter a valid name (at least 2 letters).");
        valid = false;
    }

    if (!selectedService) {
        showError("serviceError", "Please select a service.");
        valid = false;
    }

    if (!bookingDate.value) {
        showError("dateError", "Please select a booking date.");
        valid = false;
    } else if (bookingDate.value < localToday) {
        showError("dateError", "Past dates are not allowed.");
        valid = false;
    }

    if (!bookingSlot.value) {
        showError("slotError", "Please select an available time slot.");
        valid = false;
    }

    if (!valid) {
        bookingMessage.style.color = "red";
        bookingMessage.textContent =
            "Please correct the errors and try again.";
        return;
    }

    // Simulated booking confirmation only
    bookingMessage.style.color = "green";
    bookingMessage.textContent =
        "Booking successful! Your demo booking details: " +
        selectedService.name + " | Date: " +
        bookingDate.value + " | Time: " + bookingSlot.value;

    bookingForm.reset();
    bookingDate.min = localToday;
    serviceDetails.textContent = "";
    bookingSlot.innerHTML =
        '<option value="">Select a time slot</option>';
});

// Start website
loadServices();