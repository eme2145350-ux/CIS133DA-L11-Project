/*
Author: [Emerson Pereira
Course: CIS133DA - Section [27487]
*/

// Displays the document's last modified date and time in the lastModified element
document.getElementById("lastModified").innerHTML = document.lastModified;

// Displays an alert message when the form is submitted
function formSubmit() {
    alert("Your form has been submitted.");
}

// Makes the resetMessage element visible when the reset button is clicked
function formReset() {
    document.getElementById("resetMessage").style.visibility = "visible";
}