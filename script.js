// Get all necessary elements from the DOM
const sign_in_btn = document.getElementById("sign-in-btn");
const sign_up_btn = document.getElementById("sign-up-btn");
const container = document.querySelector(".container");

// Add event listeners for the sign-up and sign-in buttons
sign_up_btn.addEventListener('click', () => {
    container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener('click', () => {
    container.classList.remove("sign-up-mode");
});

// --- Login and Signup Logic (using localStorage) ---

// Get the forms and their inputs
const signInForm = document.querySelector(".sign-in-form");
const signUpForm = document.querySelector(".sign-up-form");

// Handle user signup
signUpForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('signUpUsername').value;
    const email = document.getElementById('signUpEmail').value;
    const password = document.getElementById('signUpPassword').value;

    // Check if the username already exists
    if (localStorage.getItem(username)) {
        alert("This username already exists. Please choose another.");
        return;
    }

    // Create a user object
    const user = { username, email, password };

    // Save the user to localStorage using the username as the key
    localStorage.setItem(username, JSON.stringify(user));

    alert("Account created successfully! Please sign in.");
    // Switch to sign-in mode after registration
    container.classList.remove("sign-up-mode");

    // Clear the form
    signUpForm.reset();
});

// Handle user login
signInForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('signInUsername').value;
    const password = document.getElementById('signInPassword').value;

    const user = localStorage.getItem(username);

    // Check if user exists
    if (user) {
        const parsedUser = JSON.parse(user);
        // Check if the password matches
        if (parsedUser.password === password) {
            // Store the logged-in user's data
            localStorage.setItem("loggedInUser", JSON.stringify(parsedUser));
            alert("Login successful!");
            // You can redirect to another page here
            // window.location.href = "dashboard.html";
        } else {
            alert("Incorrect password. Please try again.");
        }
    } else {
        alert("User not found. Please sign up.");
    }
});