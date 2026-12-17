<?php
$conn = new mysqli("localhost", "root", "", "db_websurat");
$result = $conn->query("SELECT * FROM users");
echo "<pre>";
while($row = $result->fetch_assoc()) {
    print_r($row);
}
echo "</pre>";
?>