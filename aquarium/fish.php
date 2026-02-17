<?php
session_start();
$conn = mysqli_connect("localhost", "root", "", "aquarium_db");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

if (!isset($_SESSION['username'])) {
    header("Location: login.php");
    exit();
}

$result = mysqli_query($conn, "SELECT * FROM fish");
?>

<!DOCTYPE html>
<html>
<head>
    <title>Fish List - Aquarium</title>
    <style>
        body {
            font-family: Arial;
            background: linear-gradient(to right, #00c6ff, #0072ff);
            color: white;
            text-align: center;
            padding: 50px;
        }

        table {
            margin: auto;
            background: white;
            color: black;
            border-collapse: collapse;
            width: 60%;
        }

        th, td {
            padding: 12px;
            border: 1px solid #ddd;
        }

        th {
            background: #0072ff;
            color: white;
        }

        a {
            display: inline-block;
            margin-top: 20px;
            padding: 10px 20px;
            background: white;
            color: #0072ff;
            text-decoration: none;
            border-radius: 5px;
        }
    </style>
</head>
<body>

<h1>🐠 Aquarium Fish List</h1>

<table>
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Type</th>
        <th>Price ($)</th>
    </tr>

    <?php while($row = mysqli_fetch_assoc($result)) { ?>
    <tr>
        <td><?php echo $row['id']; ?></td>
        <td><?php echo $row['name']; ?></td>
        <td><?php echo $row['type']; ?></td>
        <td><?php echo $row['price']; ?></td>
    </tr>
    <?php } ?>
</table>

<a href="dashboard.php">Back to Dashboard</a>

</body>
</html>
