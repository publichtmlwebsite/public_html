<?php
require 'db.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = $_POST['name'] ?? '';
  $email = $_POST['email'] ?? '';
  $phone = $_POST['phone'] ?? '';
  $position = $_POST['position'] ?? '';
  $message = $_POST['message'] ?? '';

  if (!isset($_FILES['cv'])) {
    http_response_code(400);
    die("No file uploaded.");
  }

  $cv = $_FILES['cv'];

  // Debug logging
  $log = "Time: " . date('Y-m-d H:i:s') . "\n";
  $log .= "POST Data: " . print_r($_POST, true) . "\n";
  $log .= "FILES Data: " . print_r($_FILES, true) . "\n";

  // Validate file upload
  $allowedTypes = ['pdf', 'doc', 'docx'];
  $fileExt = pathinfo($cv['name'], PATHINFO_EXTENSION);

  if (!in_array(strtolower($fileExt), $allowedTypes)) {
    $errorMsg = "Error: Invalid file type ($fileExt)";
    file_put_contents('debug_cv.txt', $log . $errorMsg . "\n", FILE_APPEND);
    http_response_code(400);
    die("Invalid file type. Only PDF, DOC, and DOCX are allowed.");
  }

  // Save file to uploads/
  $uploadDir = 'uploads/';
  if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
  }

  $uniqueFilename = uniqid('cv_') . '.' . $fileExt;
  $uploadPath = $uploadDir . $uniqueFilename;

  $log .= "Target Path: $uploadPath\n";

  if (move_uploaded_file($cv['tmp_name'], $uploadPath)) {
    try {
      // Insert into DB
      $stmt = $pdo->prepare("INSERT INTO cv_submissions (name, email, phone, position, filename, message) VALUES (?, ?, ?, ?, ?, ?)");
      $result = $stmt->execute([$name, $email, $phone, $position, $uniqueFilename, $message]);

      $log .= "DB Insert Result: " . ($result ? "Success" : "Failed") . "\n";
      file_put_contents('debug_cv.txt', $log . "Process Completed Successfully\n", FILE_APPEND);

      echo "Success! Your CV has been submitted.";
    } catch (PDOException $e) {
      $log .= "DB Error: " . $e->getMessage() . "\n";
      file_put_contents('debug_cv.txt', $log, FILE_APPEND);

      error_log("Database error: " . $e->getMessage());
      http_response_code(500);
      echo "Database error occurred.";
    }
  } else {
    $log .= "Error: move_uploaded_file failed\n";
    file_put_contents('debug_cv.txt', $log, FILE_APPEND);

    http_response_code(500);
    echo "Error uploading file.";
  }
} else {
  file_put_contents('debug_cv.txt', "Invalid Request Method\n", FILE_APPEND);
  http_response_code(405); // Method Not Allowed
  echo "Invalid request method.";
}
?>
