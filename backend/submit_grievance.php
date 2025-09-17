<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: https://masscollege.in");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data['name'], $data['regNo'], $data['department'], $data['email'], $data['date'], $data['grievanceType'], $data['grievanceDetails'])) {
    echo json_encode(["success" => false, "message" => "Missing fields"]);
    exit;
}

try {
    // Corrected PDO connection string
    $pdo = new PDO("mysql:host=masscollege.org;dbname=grievance_system", "grievance", "massmysqldatabase");
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $pdo->prepare("
        INSERT INTO grievances (name, regNo, department, email, date, grievanceType, grievanceDetails)
        VALUES (:name, :regNo, :department, :email, :date, :grievanceType, :grievanceDetails)
    ");

    $stmt->execute([
        ':name' => $data['name'],
        ':regNo' => $data['regNo'],
        ':department' => $data['department'],
        ':email' => $data['email'],
        ':date' => $data['date'],
        ':grievanceType' => $data['grievanceType'],
        ':grievanceDetails' => $data['grievanceDetails'],
    ]);

    echo json_encode(["success" => true, "message" => "Grievance submitted successfully."]);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
