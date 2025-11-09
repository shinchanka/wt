<?php
// Experiment 4 - Feedback Form using PHP & MySQL

// Database connection details
$servername = "localhost";
$username = "root";     // default XAMPP username
$password = "";         // default XAMPP password
$dbname = "feedback_db"; // database name

// Create connection
$conn = new mysqli($servername, $username, $password);

// Check connection
if ($conn->connect_error) {
    die("<h3>Connection failed: " . $conn->connect_error . "</h3>");
}

// Create database if it doesn’t exist
$conn->query("CREATE DATABASE IF NOT EXISTS $dbname");
$conn->select_db($dbname);

// Create table if not exists
$conn->query("CREATE TABLE IF NOT EXISTS feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)");

// Get form data
$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

// Validate inputs
if (empty($name) || empty($email) || empty($message)) {
    echo "<h3 style='color:red;text-align:center;'>⚠️ All fields are required!</h3>";
    exit;
}

// Insert into table
$stmt = $conn->prepare("INSERT INTO feedback (name, email, message) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $email, $message);

if ($stmt->execute()) {
    echo "
    <div style='text-align:center; font-family:Poppins; margin-top:100px;'>
      <h2>✅ Thank you, $name!</h2>
      <p>Your feedback has been recorded successfully.</p>
      <a href='feedback.html' style='text-decoration:none; color:#007bff;'>Go Back</a>
    </div>";
} else {
    echo "<h3 style='color:red;text-align:center;'>❌ Error saving feedback.</h3>";
}

$stmt->close();
$conn->close();
?>
