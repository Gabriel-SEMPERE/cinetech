<?php
namespace App\Managers;
use App\Core\Database;
use PDO;

class ContenuManager extends Database {

    public function addContenu($nom, $favorites, $identifiant, $user_id) {
    $sql = "INSERT INTO contenu (nom, identifiant, favorites, user_id) VALUES (:nom, :identifiant, :favorites, :user_id)";
    $stmt = $this->pdo->prepare($sql);
    return $stmt->execute([
        ":nom" => $nom,
        ":identifiant" => $identifiant,
        ":favorites" => $favorites,
        ":user_id" => $user_id
    ]);
}
    
    public function getFavorisByUser($user_id) {
        $sql = "SELECT * FROM contenu WHERE user_id = :user_id AND favorites = 1 ORDER BY id DESC";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([':user_id' => $user_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getContenuById($id) {
        $stmt = $this->pdo->prepare("SELECT * FROM contenu WHERE id = :id");
        $stmt->execute(["id" => $id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function removeFavorite($identifiant, $user_id) {
        $stmt = $this->pdo->prepare("DELETE FROM contenu WHERE identifiant = :identifiant AND user_id = :user_id");
        return $stmt->execute([
            "identifiant" => $identifiant,
            "user_id" => $user_id
        ]);
    }
public function checkFavorite($identifiant, $user_id) {
        $stmt = $this->pdo->prepare("SELECT id FROM contenu WHERE identifiant = :identifiant AND user_id = :user_id LIMIT 1");
        $stmt->execute([
            "identifiant" => $identifiant,
            "user_id" => $user_id
        ]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ? true : false;
    }
}