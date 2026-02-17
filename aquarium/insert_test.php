<?php
// Step 3: Connect database
include "config.php";

// Step 4: Check if form submitted
if(isset($_POST['submit'])){

    // Get form value
    $name = $_POST['name'];

    // Insert query
    $sql = "INSERT INTO test_users (name) VALUES ('$name')";

    // Run query
    if(mysqli_query($conn, $sql)){
        echo "<h3 style='color:green;'>Data inserted successfully!</h3>";
    } else {
        echo "<h3 style='color:red;'>Error: " . mysqli_error($conn) . "</h3>";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Insert Test</title>
</head>
<body>

<h2>Insert Name</h2>

<form method="POST">
    <input type="text" name="name" placeholder="Enter Name" required>
    <button type="submit" name="submit">Submit</button>
</form>

</body>
</html>
