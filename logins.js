// Authentication - script.js

let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email')?.value.trim();
    const password = document.getElementById('password')?.value;

    if (!email || !password) {
        return showNotification('Please fill in all fields', 'error');
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateNavigation(true);
        updateUserName();
        showPage('tracker');
        showNotification('Welcome back!', 'success');
    } else {
        showNotification('Invalid email or password', 'error');
    }

    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
}

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName')?.value.trim();
    const email = document.getElementById('signupEmail')?.value.trim();
    const password = document.getElementById('signupPassword')?.value;

    if (!name || !email || !password) {
        return showNotification('Please fill in all fields', 'error');
    }

    if (password.length < 6) {
        return showNotification('Password must be at least 6 characters', 'error');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return showNotification('Please enter a valid email', 'error');
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.email === email)) {
        return showNotification('Email is already registered', 'error');
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    currentUser = newUser;

    updateNavigation(true);
    updateUserName();
    showPage('tracker');
    showNotification('Account created successfully!', 'success');

    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavigation(false);
    showPage('home');
    showNotification('Logged out successfully', 'success');
}

function showLogin() {
    showPage('login');
    document.getElementById('signupForm').style.display = 'none';
}

function showSignup() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('signupForm').style.display = 'flex';
}

// Google Sign-In
function handleGoogleCredentialResponse(response) {
    const data = jwt_decode(response.credential); // decode token to get user info

    const googleUser = {
        id: data.sub,
        name: data.name,
        email: data.email,
        picture: data.picture,
        googleLogin: true
    };

    currentUser = googleUser;
    localStorage.setItem('currentUser', JSON.stringify(googleUser));
    updateNavigation(true);
    updateUserName();
    showPage('tracker');
    showNotification(`Welcome, ${data.name}`, 'success');
}
