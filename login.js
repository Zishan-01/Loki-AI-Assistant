document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    const email = document.getElementById('Email').value;
    const password = document.getElementById('Password').value;

    // Simple validation (you can replace this with a real authentication method)
    if (email === 'Email' && password === 'Password') {
        // Redirect to the main application page
        window.location.href = 'loki.php'; // Replace with your main application page
    } else {
        document.getElementById('error-message').textContent = 'Invalid username or password.';
    }
});