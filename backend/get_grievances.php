<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: https://masscollege.in");

try {
    $pdo = new PDO("mysql:host=masscollege.org;dbname=grievance_system", "grievance", "massmysqldatabase");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $pdo->query("SELECT * FROM grievances ORDER BY id DESC");
    $grievances = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["success" => true, "grievances" => $grievances]);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
