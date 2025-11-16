<?php
// register.php
// IMPORTANT: no whitespace before <?php
session_start();
require_once 'config.php';



$errors = [];
$old = ['Username' => '', 'Email' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['submit'])) {
  $username = trim($_POST['Username'] ?? '');
  $email = trim($_POST['Email'] ?? '');
  $password = $_POST['Password'] ?? '';
  $repeat = $_POST['Repeat_Password'] ?? '';

  $old['Username'] = $username;
  $old['Email'] = $email;

  // Validation
  if ($username === '' || $email === '' || $password === '' || $repeat === '') {
    $errors[] = 'All fields are required!';
  } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Enter a valid email!';
  } elseif (strlen($password) < 6) {
    $errors[] = 'Password must be at least 6 characters.';
  } elseif ($password !== $repeat) {
    $errors[] = 'Passwords do not match!';
  } else {
    // Check duplicates
    $stmt = $conn->prepare("SELECT Username, Email FROM registration WHERE Username = ? OR Email = ? LIMIT 1");
    if ($stmt === false) {
      $errors[] = 'Database error: ' . $conn->error;
    } else {
      $stmt->bind_param("ss", $username, $email);
      $stmt->execute();
      $stmt->store_result();

      if ($stmt->num_rows > 0) {
        $errors[] = 'Username or Email already exists!';
      } else {
        // Hash once
        $hash = password_hash($password, PASSWORD_DEFAULT);

        // If your table has a Repeat_Password column (as in your current DB),
        // we insert the same hash there so login logic that reads Password still works.
        // If your table doesn't have Repeat_Password, remove it from the INSERT.
        $insert = $conn->prepare("INSERT INTO registration (Username, Email, Password, Repeat_Password) VALUES (?, ?, ?, ?)");
        if ($insert === false) {
          $errors[] = 'Database error (prepare): ' . $conn->error;
        } else {
          // Save same hash in both columns (only because your table currently has Repeat_Password)
          $insert->bind_param("ssss", $username, $email, $hash, $hash);
          if ($insert->execute()) {
            if (isset($_SESSION['username'])) {
              unset($_SESSION['username']);
            }

            header('Location: login1.php');
            exit;
          } else {
            $errors[] = 'Registration failed. Please try again. ' . $insert->error;
          }
          $insert->close();
        }
      }
      $stmt->close();
    }
  }
}
?>


<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Register Form</title>

  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@200;300;400;500;600;700&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    /* Register page — adapted to match the login form style */

    /* Reset + base */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    html,
    body {
      height: 100%;
    }

    /* Page background (keeps your lokibg2.gif) */
    body {
      background-image: url('lokibg2.gif');
      background-size: cover;
      background-position: center;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      color: #fff;
    }

    /* Fade-in animation for the container */
    @keyframes fadeInContainer {
      0% {
        opacity: 0;
        transform: translateY(-18px);
      }

      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Main wrapper (matches login look) */
    .wrapper {
      width: 100%;
      max-width: 420px;
      padding: 36px;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.55);
      /* semi-transparent dark */
      border: 1px solid rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
      text-align: center;
      animation: fadeInContainer 0.5s ease-out;
    }

    /* Title */
    h3 {
      font-size: 2rem;
      margin-bottom: 18px;
      color: #ffffff;
      letter-spacing: 0.6px;
    }

    /* Input field block */
    .input-field {
      position: relative;
      margin: 18px 0;
      border-bottom: 2px solid rgba(255, 255, 255, 0.08);
      padding-bottom: 6px;
    }

    /* Inputs */
    .input-field input,
    .input-field select {
      width: 100%;
      height: 44px;
      background: transparent;
      border: none;
      outline: none;
      font-size: 15px;
      color: #ffffff;
      padding: 0 10px;
      -webkit-appearance: none;
    }

    /* Floating label style (works with placeholder trick) */
    .input-field label {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      color: #e6e6e6;
      pointer-events: none;
      font-size: 15px;
      transition: all 0.22s ease;
    }

    /* When input has content or is focused, move label up */
    .input-field input:focus~label,
    .input-field input:not(:placeholder-shown)~label {
      top: 6px;
      transform: translateY(0);
      font-size: 12px;
      color: #dcdcdc;
    }

    /* Icon on the right (eye icon) */
    .input-field i {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      color: #fff;
      cursor: pointer;
      font-size: 18px;
    }

    /* Button matches login button look */
    .form-btn {
      width: 100%;
      padding: 12px;
      border-radius: 8px;
      border: none;
      background: linear-gradient(90deg, #2575fc 0%, #6a11cb 100%);
      color: #fff;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      box-shadow: 0 8px 24px rgba(36, 59, 85, 0.25);
      margin-top: 8px;
    }

    .form-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 14px 36px rgba(36, 59, 85, 0.32);
    }

    /* Error message style (matches login .error-message behavior) */
    .error-msg,
    .error-message {
      display: block;
      margin: 12px 0 0;
      color: #1a2bbeff;
      background: rgba(255, 107, 107, 0.06);
      border: 1px solid rgba(255, 107, 107, 0.12);
      padding: 8px 10px;
      border-radius: 6px;
      font-size: 0.95rem;
      animation: fadeInError 0.7s ease forwards;
    }

    /* subtle fade-in for error */
    @keyframes fadeInError {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* small helper text under form */
    .wrapper p {
      color: #e9e9e9;
      margin-top: 14px;
      font-size: 0.95rem;
    }

    .wrapper p a {
      color: #bcdcff;
      text-decoration: none;
    }

    .wrapper p a:hover {
      text-decoration: underline;
    }

    /* Responsive adjustments */
    @media (max-width: 600px) {
      .wrapper {
        padding: 28px;
        max-width: 92%;
      }

      h3 {
        font-size: 1.6rem;
      }

      .input-field input {
        height: 42px;
        font-size: 14px;
      }

      .form-btn {
        padding: 11px;
        font-size: 0.98rem;
        border-radius: 7px;
      }
    }
  </style>

</head>

<body>
  <div class="wrapper">
    <form action="" method="post" autocomplete="off">
      <h3>Register Now</h3>
      <?php foreach ($errors as $err): ?>
        <span class="error-msg"><?= htmlspecialchars($err) ?></span>
      <?php endforeach; ?>
      <div class="input-field">
        <input type="text" name="Username" placeholder=" " value="<?= htmlspecialchars($old['Username']) ?>" required>
        <label>Username</label>
      </div>
      <div class="input-field">
        <input type="email" name="Email" placeholder=" " value="<?= htmlspecialchars($old['Email']) ?>" required>
        <label>Email</label>
      </div>
      <div class="input-field">
        <input type="password" name="Password" placeholder=" " required>
        <label>Password</label>
      </div>
      <div class="input-field">
        <input type="password" name="Repeat_Password" placeholder=" " required>
        <label>Confirm Password</label>
      </div>
      <input type="submit" name="submit" value="Register Now" class="form-btn">
      <p>Already have an account? <a href="login1.php">Login now</a></p>
    </form>
  </div>
</body>
<script>
  // Toggle password visibility - fixed variables and selectors
  (function () {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('Password');

    const toggleCPassword = document.getElementById('toggleCPassword');
    const cpasswordInput = document.getElementById('Repeat_Password');

    togglePassword.addEventListener('click', function () {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      this.classList.toggle('fa-eye-slash');
    });

    toggleCPassword.addEventListener('click', function () {
      const type = cpasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      cpasswordInput.setAttribute('type', type);
      this.classList.toggle('fa-eye-slash');
    });
  })();
</script>

</body>

</html>