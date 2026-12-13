Service Booking Website – Task 2

Implement Booking Form

1. Project Overview

This project is part of the Web Development Internship. The objective of Task 2 is to implement a functional booking form for the Service Booking Website.

The website allows users to select a service, enter customer details, choose a booking date and available time slot, and view a simulated booking confirmation.

2. Technologies Used

- HTML – To create the booking form structure.
- CSS – To design and style the booking form.
- JavaScript – To implement form functionality and validation.
- CSV – To provide service information.
- Visual Studio Code – For project development.
- Live Server – To run and test the website.

3. Features Implemented

1. Customer Name input field.
2. Service selection dropdown.
3. Automatic display of selected service details.
4. Booking date selection.
5. Available time slot selection.
6. Form validation for required fields.
7. Name validation.
8. Past date validation.
9. Simulated booking confirmation message.
10. Responsive booking form design.

4. Project Files

- "index.html" – Website structure and booking form.
- "style.css" – Website styling and responsive design.
- "script.js" – Service loading, dropdown functionality and booking validation.
- "practice-data.csv" – Supplied service data.
- "README.md" – Project documentation.
- "task2-screenshots/" – Testing screenshots and validation evidence.
- "README-task2.md"- Project documentation.
5. Working Process

The booking form uses the service information available in the supplied CSV file. JavaScript loads the service records and displays them in the service dropdown.

When a user selects a service, its price, duration and available time slot are displayed. The user can then enter the booking details and submit the form.

6. Validation and Testing

Test Case| Expected Result
Valid booking details| Booking confirmation message
Empty form submission| Validation error messages
Invalid customer name| Name validation error
Past booking date| Past date validation error

Actual test results and screenshots are maintained separately as validation evidence.

7. Assumptions and Decisions

- The supplied practice-data.csv file is used as the service data source.
- Only the available time slot provided for the selected service is displayed.
- The booking process is a simulated demonstration.
- No real customer information is submitted to an external service.

8. Limitations

- Booking details are not stored in a database.
- No real payment gateway is integrated.
- No actual booking notification is sent.
- Available slots are based on the supplied practice dataset.

9. Conclusion

Task 2 implements a booking form for the Service Booking Website using HTML, CSS and JavaScript. It demonstrates service selection, booking details, form validation and simulated booking confirmation. This task helped improve practical skills in frontend development and JavaScript form handling.