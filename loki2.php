<?php
// Database configuration
$servername = "localhost"; // Change to your server name if needed
$username = "root";
$password = "";
$database = "loki";

// Create connection
$conn = new mysqli($servername, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// echo "Connected successfully";

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LOKI - A Digital A.I Assistant</title>
    <link rel="shortcut icon" href="91d962d4-4c79-434b-b610-1cbf00e743d4.jpg" type="image/x-icon">
    <link rel="stylesheet" href="loki.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">



</head>

<body>
    <!-- Header Section -->
    <header>

        <!-- Top Navigation Menu -->
        <div class="topnav">
            <a href="login1.php" class="active">Login</a>
            <div id="myLinks">
                <a href="#news">News</a><br>
                <a href="#contact">Contact</a><br>
                <a href="#about">About</a><br>
            </div>
            <a href="javascript:void(0);" class="icon" onclick="myFunction()">
                <i class="fa fa-bars"></i>
            </a>
        </div>
    </header>

    <section class="main">
        <div class="image-container">
            <div class="image">
                <img src="loki6.gif" alt="image">
            </div>
            <p>I'm LOKI, How may I assist you?</p>
        </div>

      <div class="controls">
      <button id="langToggle" class="lang-toggle" aria-pressed="false" title="Toggle language">
        <span class="lang-dot" id="langDot"></span>
        <span class="lang-label" id="langLabel">EN</span>
      </button>
    </div>


        <div class="input">
            <button class="talk"><i class="fas fa-microphone-alt"></i></button>
            <h1 class="content">Click here to speak</h1>
        </div>
        <div class="output" id="output"></div>
        <div id="camera-section">

            <video id="video" autoplay muted></video>
            <!-- The 'autoplay' attribute ensures the video starts playing immediately, and 'muted' is often required for autoplay in browsers -->
        </div>
    </section>

    <div class="chat-box">
        <div id="chat-log"></div>
        <input type="text" id="user-input" class="user-input" placeholder="Ask me anything...">
        <button class="send-btn" onclick="sendMessage()">Send</button>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"></script>

    <script src="loki2.js"></script>


    <!-- Footer Section -->
    <footer>
        <div class="container">
            <p>&copy; 2025 LOKI . All rights reserved.</p>
            <ul>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="TERMS.html">Terms of Service</a></li>
            </ul>
        </div>
    </footer>

</body>

</html>