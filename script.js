// TASK 1 + TASK 2 + TASK 3: SERVICE BOOKING WEBSITE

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

// TASK 3: Load services using Mock API
async function loadServices() {
    serviceContainer.textContent = "Loading services...";

    try {
        const data = await getMockServices();

        // Support JSON array or an object containing services
        allServices = Array.isArray(data) ? data : data.services;

        if (!Array.isArray(allServices)) {
            throw new Error("Invalid service data format.");
        }

        allServices = allServices.filter(service => service.service_id);

        displayServices(allServices);
        populateBookingServices();

    } catch (error) {
        serviceContainer.textContent =
            "Unable to load services. Please try again.";

        console.error("Mock API Error:", error);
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
        duration.textContent =
            "Duration: " + service.duration_min + " minutes";

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + service.price;

        const slot = document.createElement("p");
        slot.textContent = "Available Slot: " + service.available_slot;

        card.append(title, id, duration, price, slot);
        serviceContainer.appendChild(card);
    });
}

// Task 1: Search functionality
searchInput.addEventListener("input", function () {
    const searchValue = this.value.trim().toLowerCase();

    const filteredServices = allServices.filter(service =>
        String(service.name).toLowerCase().includes(searchValue) ||
        String(service.service_id).toLowerCase().includes(searchValue)
    );

    displayServices(filteredServices);
});

// Fill service dropdown
function populateBookingServices() {
    serviceSelect.innerHTML =
        '<option value="">Select a service</option>';

    allServices.forEach(service => {
        const option = document.createElement("option");

        option.value = service.service_id;
        option.textContent =
            service.name + " (" + service.service_id + ")";

        serviceSelect.appendChild(option);
    });
}

// Show selected service details and available slot
serviceSelect.addEventListener("change", function () {
    const selectedService = allServices.find(
        service => String(service.service_id) === this.value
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

// TASK 2 + TASK 3: Booking form with Mock API
bookingForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    clearErrors();

    bookingMessage.textContent = "";
    bookingMessage.style.color = "green";

    let valid = true;

    const name = customerName.value.trim();

    const selectedService = allServices.find(
        service => String(service.service_id) === serviceSelect.value
    );

    if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(name)) {
        showError(
            "nameError",
            "Enter a valid name (at least 2 letters)."
        );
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
        showError(
            "slotError",
            "Please select an available time slot."
        );
        valid = false;
    }

    if (!valid) {
        bookingMessage.style.color = "red";
        bookingMessage.textContent =
            "Please correct the errors and try again.";
        return;
    }

    // TASK 3: Show booking loading state
    const submitButton = bookingForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Processing...";
    }

    bookingMessage.style.color = "blue";
    bookingMessage.textContent = "Processing your booking...";

    try {
        // Send booking data to Mock API
        const bookingData = {
            name: name,
            service_id: selectedService.service_id,
            date: bookingDate.value,
            time_slot: bookingSlot.value
        };

        const response = await createMockBooking(bookingData);

        if (!response.success) {
            throw new Error("Booking could not be completed.");
        }

        bookingMessage.style.color = "green";

        bookingMessage.textContent =
            response.message +
            " Booking ID: " + response.booking.booking_id +
            " | Service: " + selectedService.name +
            " | Date: " + bookingDate.value +
            " | Time: " + bookingSlot.value;

        bookingForm.reset();

        bookingDate.min = localToday;

        serviceDetails.textContent = "";

        bookingSlot.innerHTML =
            '<option value="">Select a time slot</option>';

    } catch (error) {
        bookingMessage.style.color = "red";

        bookingMessage.textContent =
            "Booking failed: " + error.message;

        console.error("Booking API Error:", error);

    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Confirm Booking";
        }
    }
});

// Start website
loadServices();