# Task 3: Integrate Mock API
## Project: Service Booking Website

### 1. Project Overview
This task focuses on integrating a Mock API into the Service Booking Website. The website loads service details from a JSON file and processes booking requests using simulated API functions.

### 2. Technologies Used
- HTML
- CSS
- JavaScript
- JSON
- Mock API
- Visual Studio Code
- Live Server

### 3. Implementation
- Created a separate mock-api.js file.
- Used mock-input.json as mock service data.
- Implemented getMockServices() to load service information.
- Implemented createMockBooking() to process booking requests.
- Added loading messages while fetching services and processing bookings.
- Generated a demo Booking ID after successful booking.
- Preserved the existing search and booking form functionality.

### 4. Testing and Validation

**Test Case 1: Successful Booking**

Expected Result: Booking should be processed and a Booking ID should be displayed.

Observed Result: Booking was successful and the Booking ID was displayed.

Status: PASS

**Test Case 2: Empty Input Validation**

Expected Result: Required field validation messages should appear.

Observed Result: All required field errors were displayed and booking was blocked.

Status: PASS

**Test Case 3: Invalid Name Validation**

Expected Result: An error should appear for a name containing only one letter.

Observed Result: The invalid name error was displayed and booking was blocked.

Status: PASS

### 5. Assumptions
- The project uses a simulated API instead of a live backend.
- JSON data is used as mock service input.
- Booking records are generated for demonstration purposes only.
- No real customer information or payment processing is involved.

### 6. Limitations
- The Mock API does not store bookings permanently.
- Booking IDs are generated for demonstration.
- The project does not use a live server-side database.
- Data is loaded from a local JSON file.

### 7. Conclusion
The Mock API integration was completed successfully. Service data loading, booking processing, loading messages, and form validation were tested. All three validation test cases passed.