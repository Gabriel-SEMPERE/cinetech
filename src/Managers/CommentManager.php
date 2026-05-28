<?php
namespace App\Managers;
use App\Core\Database;
use PDO;

class CommentManager extends Database {
    public function addComment($texte, $note, $contenu_id, $user_id) {
        $sql = "INSERT INTO comment (texte, note, contenu_id, user_id) VALUES (:texte, :note, :contenu_id, :user_id)";
        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute([
            ":texte" => $texte,
            ":note" => $note,
            ":contenu_id" => $contenu_id,
            ":user_id" => $user_id
        ]);
    }

    public function getCommentsByApiId($contenu_id) {
        $stmt = $this->pdo->prepare("
            SELECT c.*, u.username 
            FROM comment c
            JOIN user u ON c.user_id = u.id
            WHERE c.contenu_id = :contenu_id
            ORDER BY c.date DESC
        ");
        $stmt->execute([":contenu_id" => $contenu_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function deleteComment($id) {
        $stmt = $this->pdo->prepare("DELETE FROM comment WHERE id = :id");
        return $stmt->execute(["id" => $id]);
    }

    public function updateComment($id, $texte, $note) {
        $stmt = $this->pdo->prepare("UPDATE comment SET texte = :texte, note = :note WHERE id = :id");
        return $stmt->execute([
            "id" => $id,
            "texte" => $texte,
            "note" => $note
        ]);
    }
}