<?php

@include 'config.php';



if(isset($_POST['submit'])){

   // Check if form fields exist before accessing them
   $email = isset($_POST['Email']) ? mysqli_real_escape_string($conn, $_POST['Email']) : '';
   $pass = isset($_POST['Password']) ? $_POST['Password'] : '';

   // Ensure both fields are filled
   if(empty($email) || empty($pass)){
      $error[] = 'Both email and password are required!';
   } else {
      // Use the correct column name from your database (check phpMyAdmin)
      $select = "SELECT * FROM login_form WHERE Email = '$email'"; 
      $result = mysqli_query($conn, $select);

      if(!$result){
         die("Query failed: " . mysqli_error($conn)); // Debugging step
      }

      if(mysqli_num_rows($result) > 0){
         $row = mysqli_fetch_assoc($result);

         // Verify hashed password (if passwords are stored securely)
         if(password_verify($pass, $row['Password'])){ // Ensure 'password' is the correct column name

            // Store user session
            $_SESSION['Username'] = $row['Username']; // Ensure correct column name in DB
            
            // Redirect based on user type
            if($row['Username'] == 'Username'){
               header('Location: loki.php'); // Change this to your actual dashboard page
               exit();
            }
         } else {
            $error[] = 'Incorrect email or password!';
         }
      } else {
         $error[] = 'Incorrect email or password!';
      }
   }
}
?>



<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login - LOKI</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    body {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      font-family: 'Inter', sans-serif;
    }
    .holographic-card {
      background: rgba(56, 182, 255, 0.1);
      border: 1px solid rgba(56, 182, 255, 0.3);
      box-shadow: 0 0 15px rgba(56, 182, 255, 0.5);
    }
  </style>
</head>
<body class="min-h-screen flex items-center justify-center p-4">
  <div class="holographic-card rounded-lg p-8 w-full max-w-md">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-cyan-400 mb-2">LOKI</h1>
      <p class="text-gray-300">Login to your account</p>
    </div>
    
    <form id="loginForm" class="space-y-4">
      <div>
        <label class="block text-gray-300 mb-2">Email</label>
        <input type="email" required 
               class="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-500 text-white">
      </div>
      
      <div>
        <label class="block text-gray-300 mb-2">Password</label>
        <input type="password" required 
               class="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-500 text-white">
      </div>
      
      <button type="submit" onclick="register.php"
              class="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 px-4 rounded-lg font-semibold transition duration-200">
        Login
      </button>
      
      <p class="text-center text-gray-400">
        Don't have an account? <a href="register.php" class="text-cyan-400 hover:underline">Register here</a>
      </p>
    </form>
  </div>
</body>
</html>