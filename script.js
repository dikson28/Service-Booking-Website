const serviceContainer = document.getElementById("serviceContainer");
const searchInput = document.getElementById("searchInput");

// Load supplied CSV data
async function loadServices() {
    try {
        const response = await fetch("practice-data.csv");

        if (!response.ok) {
            throw new Error("CSV file could not be loaded");
        }

        const csvText = await response.text();

        const rows = csvText.trim().split(/\r?\n/);

        // Read CSV headings
        const headers = rows[0].split(",").map(h => h.trim());

        const services = rows.slice(1).map(row => {
            const values = row.split(",").map(v => v.trim());

            const service = {};

            headers.forEach((header, index) => {
                service[header] = values[index] || "";
            });

            return service;
        });

        displayServices(services);

        // Search functionality
        searchInput.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase();

            const filteredServices = services.filter(service =>
                service.name.toLowerCase().includes(searchValue) ||
                service.service_id.toLowerCase().includes(searchValue)
            );

            displayServices(filteredServices);
        });

    } catch (error) {
        serviceContainer.textContent =
            "Unable to load services. Please check practice-data.csv and run using Live Server.";

        console.error(error);
    }
}

// Display service cards
function displayServices(services) {

    serviceContainer.replaceChildren();

    if (services.length === 0) {
        const message = document.createElement("p");
        message.className = "no-results";
        message.textContent = "No matching services found.";
        serviceContainer.appendChild(message);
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
        price.className = "price";
        price.textContent = "Price: " + service.price;

        const slot = document.createElement("p");
        slot.textContent =
            "Available Slot: " + service.available_slot;

        card.append(title, id, duration, price, slot);

        serviceContainer.appendChild(card);
    });
}

// Start website
loadServices();