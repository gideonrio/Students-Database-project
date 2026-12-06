// Selecting the Elements
var na = document.getElementById("name");
var age = document.getElementById("age");
var cr = document.getElementById("course");
var em = document.getElementById("email");
var male = document.getElementById("male");
var female = document.getElementById("female");
var btn = document.getElementById("btn-form1");
var s2data = document.getElementById("s2-data");


// Save Button Event
btn.addEventListener("click", function (event) {

    event.preventDefault();

    // Get Gender
    var gender = "";

    if (male.checked) {
        gender = male.value;
    }
    else if (female.checked) {
        gender = female.value;
    }

    // Check Empty Fields
    if (na.value === "" || age.value === "" || em.value === "" || gender === "") {
        alert("Please fill all the details");
        return;
    }

    // Create a new table row
    var row = document.createElement("tr");

    // Insert Student Details
    row.innerHTML = `
        <td>${na.value}</td>
        <td>${age.value}</td>
        <td>${cr.value}</td>
        <td>${gender}</td>
        <td>${em.value}</td>
        <td><button type="button" class="delete-btn">Delete</button></td>
    `;

    // Add Row to Student Database
    s2data.append(row);

    // Clear the Form
    na.value = "";
    age.value = "";
    em.value = "";
    male.checked = false;
    female.checked = false;

});


// Delete Button Functionality
s2data.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-btn")) {

        event.target.parentElement.parentElement.remove();

    }

});