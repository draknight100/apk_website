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
<title>Checkout - APK Aquarium</title>
</head>
<body style="background:#0E0F11;color:white;text-align:center;padding-top:100px;">

<h1>🛒 Checkout Page</h1>
<p>Welcome <?php echo $_SESSION['username']; ?></p>

<form method="POST">
    Fish Name: <input type="text" name="fish" required><br><br>
    Quantity: <input type="number" name="qty" required><br><br>
    <button name="buy">Place Order</button>
</form>

<?php
if(isset($_POST['buy'])){
    echo "<h3>Order Placed Successfully ✅</h3>";
}
?>

<br><br>
<a href="dashboard.php" style="color:cyan;">Back to Dashboard</a>

</body>
</html>
