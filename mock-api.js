// TASK 3: MOCK API INTEGRATION

// Load mock service data from JSON
async function getMockServices() {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const response = await fetch("./mock-input.json");

    if (!response.ok) {
        throw new Error("Unable to load mock services.");
    }

    return await response.json();
}

// Mock booking API
async function createMockBooking(bookingData) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!bookingData.name || !bookingData.service_id ||
        !bookingData.date || !bookingData.time_slot) {
        throw new Error("Missing booking information.");
    }

    return {
        success: true,
        message: "Mock booking created successfully!",
        booking: {
            booking_id: "BOOK-" + Date.now(),
            ...bookingData
        }
    };
}