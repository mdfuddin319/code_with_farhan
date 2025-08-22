<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['name']) && !empty($data['email']) && !empty($data['message'])) {
    $entry = "Name: " . $data['name'] . "\nEmail: " . $data['email'] . "\nMessage: " . $data['message'] . "\n---\n";
    
    file_put_contents("messages.txt", $entry, FILE_APPEND);

    echo json_encode(["success" => true, "message" => "Message saved successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid input"]);
}
?>