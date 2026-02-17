<?php
session_start();

if (!isset($_SESSION['username'])) {
    header("Location: login.php");
    exit();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Dashboard - APK Aquarium</title>
    <style>
        body {
            margin: 0;
            font-family: Arial;
            background-color: #0E0F11;
            color: white;
        }

        .navbar {
            background: #111827;
            padding: 15px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .navbar h2 {
            margin: 0;
            color: cyan;
        }

        .logout-btn {
            background: red;
            padding: 8px 15px;
            color: white;
            text-decoration: none;
            border-radius: 5px;
        }

        .container {
            text-align: center;
            padding: 50px;
        }

        .cards {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 20px;
            margin-top: 40px;
        }

        .card {
            background: #1F2937;
            padding: 30px;
            width: 220px;
            border-radius: 12px;
            transition: 0.3s;
        }

        .card:hover {
            transform: scale(1.05);
            background: #111827;
        }

        .card a {
            display: block;
            margin-top: 15px;
            padding: 10px;
            background: cyan;
            color: black;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
        }

    </style>
</head>
<body>

<div class="navbar">
    <h2>🐠 APK Aquarium</h2>
    <a class="logout-btn" href="logout.php">Logout</a>
</div>

<div class="container">

    <h1>Welcome <?php echo $_SESSION['username']; ?> 👋</h1>

    <div class="cards">

        <div class="card">
            <h3>🐟 View Fish</h3>
            <a href="fish.php">Open</a>
        </div>

        <div class="card">
            <h3>🛒 Checkout</h3>
            <a href="checkout.php">Open</a>
        </div>

        <div class="card">
            <h3>💳 Payment</h3>
            <a href="pay.php">Open</a>
        </div>

        <div class="card">
            <h3>👥 View Users</h3>
            <a href="view_users.php">Open</a>
        </div>

    </div>

</div>

</body>
</html>
