<?php
require_once 'check_auth.php';
require_once 'db.php';

// Handle Contact Deletion
if (isset($_GET['delete_contact'])) {
    $id = $_GET['delete_contact'];
    try {
        $stmt = $pdo->prepare("DELETE FROM contacts WHERE id = ?");
        $stmt->execute([$id]);
        header("Location: admin.php?success=contact_deleted");
        exit;
    } catch (PDOException $e) {
        die("Error deleting contact: " . $e->getMessage());
    }
}

// Handle CV Deletion
if (isset($_GET['delete_cv'])) {
    $id = $_GET['delete_cv'];
    try {
        // First get filename to delete file
        $stmt = $pdo->prepare("SELECT filename FROM cv_submissions WHERE id = ?");
        $stmt->execute([$id]);
        $cv = $stmt->fetch();

        if ($cv) {
            $filePath = 'uploads/' . $cv['filename'];
            if (file_exists($filePath)) {
                unlink($filePath);
            }

            // Delete from DB
            $delStmt = $pdo->prepare("DELETE FROM cv_submissions WHERE id = ?");
            $delStmt->execute([$id]);

            header("Location: admin.php?success=cv_deleted");
            exit;
        } else {
            die("CV not found.");
        }
    } catch (PDOException $e) {
        die("Error deleting CV: " . $e->getMessage());
    }
}

// Handle Status Update via AJAX
if (isset($_POST['action']) && $_POST['action'] === 'update_status') {
    header('Content-Type: application/json');
    $type = $_POST['type']; // 'cv' or 'contact'
    $id = $_POST['id'];
    $status = $_POST['status'];

    $table = ($type === 'cv') ? 'cv_submissions' : 'contacts';

    try {
        $stmt = $pdo->prepare("UPDATE $table SET status = ? WHERE id = ?");
        $result = $stmt->execute([$status, $id]);

        if ($result) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Update failed']);
        }
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    }
    exit;
}

// Handle Update CV Details
if (isset($_POST['action']) && $_POST['action'] === 'update_cv_details') {
    header('Content-Type: application/json');
    $id = $_POST['id'];
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $position = $_POST['position'];

    try {
        $stmt = $pdo->prepare("UPDATE cv_submissions SET name = ?, email = ?, phone = ?, position = ? WHERE id = ?");
        $stmt->execute([$name, $email, $phone, $position, $id]);
        echo json_encode(['success' => true]);
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    }
    exit;
}

// Handle Update Contact Details
if (isset($_POST['action']) && $_POST['action'] === 'update_contact_details') {
    header('Content-Type: application/json');
    $id = $_POST['id'];
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $category = $_POST['category'];

    try {
        $stmt = $pdo->prepare("UPDATE contacts SET name = ?, email = ?, phone = ?, category = ? WHERE id = ?");
        $stmt->execute([$name, $email, $phone, $category, $id]);
        echo json_encode(['success' => true]);
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    }
    exit;
}

// Redirect if no action
header("Location: admin.php");
exit;
?>