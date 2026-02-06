<?php
session_start();
require_once 'db.php';
require_once 'check_auth.php'; // Ensure only admin can access

// Handle Delete Request
if (isset($_GET['delete'])) {
    $id = intval($_GET['delete']);
    try {
        // Get image path to delete file
        $stmt = $pdo->prepare("SELECT image_path FROM events WHERE id = ?");
        $stmt->execute([$id]);
        $event = $stmt->fetch();

        if ($event) {
            // Delete file from server
            if (file_exists($event['image_path'])) {
                unlink($event['image_path']);
            }

            // Delete db record
            $del = $pdo->prepare("DELETE FROM events WHERE id = ?");
            $del->execute([$id]);
        }
    } catch (PDOException $e) {
        // Ideally log error
    }
    header("Location: admin.php"); // Redirect back to dashboard
    exit();
}

// Handle Add Event (POST)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'add') {
    $category = $_POST['category'];
    $description = $_POST['description'];

    // Handle File Upload
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = 'uploads/';
        if (!is_dir($uploadDir))
            mkdir($uploadDir, 0755, true);

        // Usage unique filename
        $fileName = uniqid() . '_' . basename($_FILES['image']['name']);
        $targetPath = $uploadDir . $fileName;

        // Allow certain file formats
        $fileType = strtolower(pathinfo($targetPath, PATHINFO_EXTENSION));
        $allowTypes = array('jpg', 'png', 'jpeg', 'gif', 'webp');

        if (in_array($fileType, $allowTypes)) {
            if (move_uploaded_file($_FILES['image']['tmp_name'], $targetPath)) {
                // Insert into DB
                try {
                    $stmt = $pdo->prepare("INSERT INTO events (image_path, description, category) VALUES (?, ?, ?)");
                    $stmt->execute([$targetPath, $description, $category]);
                    header("Location: admin.php?success=1");
                    exit();
                } catch (PDOException $e) {
                    die("Database Error: " . $e->getMessage());
                }
            } else {
                echo "Error uploading file.";
            }
        } else {
            echo "Sorry, only JPG, JPEG, PNG, GIF, & WEBP files are allowed.";
        }
    } else {
        echo "Please select an image.";
    }
}
?>