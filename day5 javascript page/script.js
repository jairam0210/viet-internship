
// 1. BUTTON CLICK
function showMessage() {
    document.getElementById("message").innerHTML =
        "Hello Jairam! JavaScript is working!";
}

// 2. SHOW AND HIDE
function showText() {
    document.getElementById("myText").style.display = "block";
}

function hideText() {
    document.getElementById("myText").style.display = "none";
}

// 3. FORM SUBMISSION
document.getElementById("myForm").addEventListener("submit", function(event) 
    event.preventDefault();

    let name = document.getElementById("username").value;

    document.getElementById("result").innerHTML =
        "Welcome " + name + "! Form submitted successfully.";
});

// 4. LOCAL STORAGE
function saveData() {
    let name = document.getElementById("saveName").value;

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    localStorage.setItem("username", name);

    document.getElementById("savedResult").innerHTML =
        "Name saved successfully!";
}

function getData() {
    let name = localStorage.getItem("username");

    if (name) {
        document.getElementById("savedResult").innerHTML =
            "Saved Name: " + name;
    } else {
        document.getElementById("savedResult").innerHTML =
            "No name found!";
    }
}
