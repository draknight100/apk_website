<?php
require('config.php');
require('vendor/autoload.php');

use Razorpay\Api\Api;

$api = new Api($keyId, $keySecret);

$payment = $api->payment->fetch($_POST['razorpay_payment_id']);

if($payment->status == 'captured'){
    echo "<h2>Payment Successful 🎉</h2>";
} else {
    echo "<h2>Payment Failed ❌</h2>";
}
?>
