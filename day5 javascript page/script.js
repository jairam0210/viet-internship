
// Button Click Event
let count = 0;

const clickBtn = document.getElementById("clickBtn");
const clickResult = document.getElementById("clickResult");

clickBtn.addEventListener("click", function() {
    count++;
    clickResult.textContent = "Button clicked " + count + " times!";
});


// Show and Hide
const toggleBtn = document.getElementById("toggleBtn");
const hiddenText = document.getElementById("hiddenText");

toggleBtn.addEventListener("click", function() {
    if (hiddenText.style.display === "none") {
        hiddenText.style.display = "block";
    } else {
        hiddenText.style.display = "none";
    }
});


// Form Submission
const myForm = document.getElementById("myForm");

myForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;

    localStorage.setItem("username", username);
    localStorage.setItem("email", email);

    document.getElementById("formResult").textContent =
        "Form submitted successfully! Welcome " + username;

    displaySavedData();

    myForm.reset();
});


// Display Local Storage Data
function displaySavedData() {
    const savedUsername = localStorage.getItem("username");

    if (savedUsername) {
        document.getElementById("savedName").textContent =
            "Saved Name: " + savedUsername;
    } else {
        document.getElementById("savedName").textContent =
            "No name saved yet.";
    }
}


// Clear Local Storage
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function() {
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    document.getElementById("formResult").textContent =
        "Saved data cleared!";

    displaySavedData();
});


// Load Saved Data When Page Opens
displaySavedData();
