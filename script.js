const output = document.getElementById("output");
const sessionUser = document.getElementById("sessionUser");

// Load stored data when page opens
window.onload = function () {
    displayData();
};

// Clear error message automatically
document.getElementById("name").addEventListener("input", () => {
    document.getElementById("nameError").innerHTML = "";
});

document.getElementById("email").addEventListener("input", () => {
    document.getElementById("emailError").innerHTML = "";
});

document.getElementById("course").addEventListener("change", () => {
    document.getElementById("courseError").innerHTML = "";
});

document.getElementById("feedback").addEventListener("input", () => {
    document.getElementById("feedbackError").innerHTML = "";
});

function submitFeedback() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value;
    const feedback = document.getElementById("feedback").value.trim();

    let valid = true;

    // Clear previous errors
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("courseError").innerHTML = "";
    document.getElementById("feedbackError").innerHTML = "";

    // Name Validation
    if(name === ""){
        document.getElementById("nameError").innerHTML = "Student Name is required.";
        valid = false;
    }

    // Email Validation
    if(email === ""){
        document.getElementById("emailError").innerHTML = "Email is required.";
        valid = false;
    }
    else{
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){
            document.getElementById("emailError").innerHTML = "Enter a valid email.";
            valid = false;
        }
    }

    // Course Validation
    if(course === ""){
        document.getElementById("courseError").innerHTML = "Please select a course.";
        valid = false;
    }

    // Feedback Validation
    if(feedback === ""){
        document.getElementById("feedbackError").innerHTML = "Feedback cannot be empty.";
        valid = false;
    }

    if(!valid) return;

    // Store in Local Storage
    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentCourse", course);
    localStorage.setItem("studentFeedback", feedback);

    // Store only name in Session Storage
    sessionStorage.setItem("currentUser", name);

    displayData();
}

function displayData(){

    const name = localStorage.getItem("studentName");
    const email = localStorage.getItem("studentEmail");
    const course = localStorage.getItem("studentCourse");
    const feedback = localStorage.getItem("studentFeedback");

    const currentUser = sessionStorage.getItem("currentUser");

    if(name){

        output.innerHTML =
        "<h3>Stored Feedback</h3>" +
        "<b>Student Name:</b> " + name + "<br>" +
        "<b>Email:</b> " + email + "<br>" +
        "<b>Course:</b> " + course + "<br>" +
        "<b>Feedback:</b> " + feedback;

    }else{

        output.innerHTML = "No feedback stored.";
    }

    if(currentUser){

        sessionUser.innerHTML = "Current Session User: " + currentUser;

    }else{

        sessionUser.innerHTML = "";
    }
}

function deleteData(){

    localStorage.removeItem("studentName");
    localStorage.removeItem("studentEmail");
    localStorage.removeItem("studentCourse");
    localStorage.removeItem("studentFeedback");

    sessionStorage.removeItem("currentUser");

    output.innerHTML = "No feedback stored.";
    sessionUser.innerHTML = "";
}