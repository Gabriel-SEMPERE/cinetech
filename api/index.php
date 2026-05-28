<?php
require_once __DIR__ . '/../src/Core/Database.php';
require_once __DIR__ . '/../src/Managers/ContenuManager.php';
require_once __DIR__ . '/../src/Managers/UserManager.php';
require_once __DIR__ . '/../src/Managers/CommentManager.php';

use App\Managers\ContenuManager;
use App\Managers\UserManager;
use App\Managers\CommentManager;

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? null;
$input = json_decode(file_get_contents('php://input'), true);

$manager = new ContenuManager();
$userManager = new UserManager();
$commentManager = new CommentManager();

function json($data) { echo json_encode($data); exit; }

if ($action === "register") {
    $ok = $userManager->register($input['username'] ?? '', $input['password'] ?? '');
    json(["success" => $ok]);
}

if ($action === "login") {
    $userId = $userManager->login($input['username'] ?? '', $input['password'] ?? '');
    if ($userId) { json(["success" => true, "userId" => $userId]); }
    json(["success" => false, "message" => "Identifiants invalides"]);
}

if ($action === "getFavoris") {
    json($manager->getFavorisByUser($_GET['user_id'] ?? 0));
}

if ($action === "getProfile") { json($userManager->getUser($_GET['id'] ?? 0)); }

if ($action === "updateProfile") {
    $ok = $userManager->updateProfile($input['id'], $input['username'], $input['password'] ?? null);
    json(["success" => $ok]);
}

if ($action === "getComments") {
    json($commentManager->getCommentsByApiId($_GET['contenu_id'] ?? 0));
}

if ($action === "addComment") {
    $ok = $commentManager->addComment($input['texte'] ?? '', $input['note'] ?? 0, $input['contenu_id'] ?? 0, $input['user_id'] ?? 0);
    json(["success" => $ok]);
}

if ($action === "updateComment") {
    $ok = $commentManager->updateComment($input['id'] ?? 0, $input['texte'] ?? '', $input['note'] ?? 0);
    json(["success" => $ok]);
}

if ($action === "deleteComment") {
    $ok = $commentManager->deleteComment($input['id'] ?? 0);
    json(["success" => $ok]);
}

if ($action === "store") {
    $idFilm = $input['identifiant'] ?? $input['api'] ?? 0;
    $ok = $manager->addContenu(
        $input['nom'] ?? '', 
        $input['favorites'] ?? 1, 
        $idFilm, 
        $input['user_id'] ?? 1
    );
    json(["success" => $ok, "id_recu" => $idFilm]);
}

if ($action === "removeFavorite") {
    $ok = $manager->removeFavorite($input['identifiant'] ?? 0, $input['user_id'] ?? 0);
    json(["success" => $ok]);
}

if ($action === "checkFavorite") {
    $isFav = $manager->checkFavorite($_GET['identifiant'] ?? 0, $_GET['user_id'] ?? 0);
    json(["isFavorite" => $isFav]);
}