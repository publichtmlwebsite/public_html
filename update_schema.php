<?php
require 'db.php';

try {
    // Add status to contacts
    $stmt = $pdo->query("SHOW COLUMNS FROM contacts LIKE 'status'");
    if ($stmt->rowCount() == 0) {
        $pdo->exec("ALTER TABLE contacts ADD COLUMN status VARCHAR(20) DEFAULT 'unread'");
        echo "Added status column to contacts.\n";
    } else {
        echo "Status column already exists in contacts.\n";
    }

    // Add status to cv_submissions
    $stmt = $pdo->query("SHOW COLUMNS FROM cv_submissions LIKE 'status'");
    if ($stmt->rowCount() == 0) {
        $pdo->exec("ALTER TABLE cv_submissions ADD COLUMN status VARCHAR(20) DEFAULT 'unread'");
        echo "Added status column to cv_submissions.\n";
    } else {
        echo "Status column already exists in cv_submissions.\n";
    }

} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>