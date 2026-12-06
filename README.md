# Students-Database-project

A simple Student Details Management System built using HTML, CSS, and JavaScript. It allows users to add student information, view records in a table, validate required fields, and delete student records.

# Student Details Management System

## About the Project

The Student Details Management System is a simple web-based application developed using HTML, CSS, and JavaScript.

This application allows users to enter student details through a form and display the submitted information in a table. Users can also delete student records when required.

## Features

- Add student details.
- Enter student name and age.
- Select gender using radio buttons.
- Choose a course from the dropdown menu.
- Enter student email addresses.
- Validate required fields before saving.
- Display student details in a table.
- Delete individual student records.
- Automatically clear the form after submission.

## Technologies Used

- **HTML5** – Creates the structure of the application.
- **CSS3** – Styles the form and student details table.
- **JavaScript** – Handles form validation, adding records, and deleting records.

## Project Structure

```text
Students-Database-project/
│
├── javasc.js
├── README.md
├── student.html
└── style.css
```

## How to Run the Project

1. Clone or download this repository.
2. Open the `Students-Database-project` folder in VS Code.
3. Open `student.html` in your web browser.
4. Enter the student details in the form.
5. Click the **Save** button to add the student record.
6. View the student details in the table.
7. Click the **Delete** button to remove a record.

## Application Workflow

1. The user enters student information.
2. JavaScript validates the required fields.
3. A new table row is created dynamically.
4. Student details are displayed in the database table.
5. The user can delete individual student records.

## Concepts Practiced

- DOM Manipulation
- Event Handling
- Event Listeners
- Form Validation
- Conditional Statements
- JavaScript Functions
- Dynamic HTML Element Creation
- Template Literals
- Event Delegation

## Important Note

This project currently stores student records only in the browser's page memory. Refreshing the page will remove the added records because permanent database or local storage functionality has not been implemented.

## Author

Developed as a beginner-level JavaScript project to practice DOM manipulation, event handling, form validation, and dynamic HTML element creation.
