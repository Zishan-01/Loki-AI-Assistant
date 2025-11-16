<?php

@include 'config.php';



if (isset($_POST['submit'])) {

  // Check if form fields exist before accessing them
  $email = isset($_POST['Email']) ? mysqli_real_escape_string($conn, $_POST['Email']) : '';
  $pass = isset($_POST['Password']) ? $_POST['Password'] : '';

  // Ensure both fields are filled
  if (empty($email) || empty($pass)) {
    $error[] = 'Both email and password are required!';
  } else {
    // Use the correct column name from your database (check phpMyAdmin)
    $select = "SELECT * FROM login_form WHERE Email = '$email'";
    $result = mysqli_query($conn, $select);

    if (!$result) {
      die("Query failed: " . mysqli_error($conn)); // Debugging step
    }

    if (mysqli_num_rows($result) > 0) {
      $row = mysqli_fetch_assoc($result);

      // Verify hashed password (if passwords are stored securely)
      if (password_verify($pass, $row['Password'])) { // Ensure 'password' is the correct column name

        // Store user session
        $_SESSION['Username'] = $row['Username']; // Ensure correct column name in DB

        // Redirect based on user type
        if ($row['Username'] == 'Username') {
          header('Location: loki2.php'); // Change this to your actual dashboard page
          exit();
        }
      } else {
        $error[] = 'Incorrect username or password!';
      }
    } else {
      $error[] = 'Incorrect username or password!';
    }
  }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Login Page</title>
  <link rel="stylesheet" href="login.css">
</head>

<body>
  <div class="login-container">
    <h2>Login to Your Voice Assistant</h2>

    <!-- show server-side errors -->
    <?php if (!empty($errors)): ?>
      <div id="server-errors" class="error-message" style="color: #c00;">
        <?php echo implode('<br>', array_map('htmlspecialchars', $errors)); ?>
      </div>
    <?php endif; ?>

    <!-- corrected form: method=post, name attributes, submit button has name="login" -->
    <form id="loginForm" method="post" action="">
      <div class="input-group">
        <label for="username">Username:</label>
        <input type="text" id="username" name="Username" required
          value="<?php echo isset($_POST['Username']) ? htmlspecialchars($_POST['Username']) : ''; ?>">
      </div>

      <div class="input-group">
        <label for="password">Password:</label>
        <input type="password" id="password" name="Password" required>
      </div>

      <button type="submit" name="login">Login</button>
    </form>

    <p class="text-center text-gray-400">
      Don't have an account? <a href="register.php" class="text-cyan-400 hover:underline">Register here</a>
    </p>

    <p id="error-message" class="error-message" style="color:#c00;"></p>
  </div>

  <script>
    // client-side convenience only — does not block form submission
    document.getElementById('loginForm').addEventListener('submit', function (event) {
      const err = document.getElementById('error-message');
      err.textContent = '';
      const u = document.getElementById('username').value.trim();
      const p = document.getElementById('password').value;
      if (!u || !p) {
        err.textContent = 'Please enter username/email and password.';
        // Do NOT call event.preventDefault() here so server-side login still runs
      }
    });
  </script>
</body>

</html>