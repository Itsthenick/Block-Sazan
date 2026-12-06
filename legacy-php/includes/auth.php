<?php
session_start();

if (!isset($_SESSION['admin_id'])) {
    header('Location: /block-site/admin/login.php');
    exit;
}
