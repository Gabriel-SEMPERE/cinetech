const BASE_URL = "http://localhost/cinetech/api/index.php";
const TMDB_KEY = "0290250f2ef08a579008d383381de5a2";
const TMDB_BASE = "https://api.themoviedb.org/3";

export async function getTrending() {
    const res = await fetch(`${TMDB_BASE}/trending/movie/day?api_key=${TMDB_KEY}&language=fr-FR`);
    return await res.json();
}

export async function getMovieWithGenre() {
    const res = await fetch(`${TMDB_BASE}/discover/movie?witch_genre=${GENRE_ID}`)
}

export async function getMovieDetails(id, type = 'movie') {
    if (!id || id === 'null' || id === 'undefined') return null;
    const res = await fetch(`${TMDB_BASE}/${type}/${id}?api_key=${TMDB_KEY}&language=fr-FR`);
    if (!res.ok) return null;
    return await res.json();
}

export async function searchTMDB(query) {
    const res = await fetch(`${TMDB_BASE}/search/multi?api_key=${TMDB_KEY}&language=fr-FR&query=${query}`);
    return await res.json();
}

export async function getFavoris(user_id) {
    const res = await fetch(`${BASE_URL}?action=getFavoris&user_id=${user_id}`);
    if (!res.ok) return [];
    return await res.json();
}

export async function registerUser(username, password) {
    const res = await fetch(`${BASE_URL}?action=register`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });
    return await res.json();
}

export async function loginUser(username, password) {
    const res = await fetch(`${BASE_URL}?action=login`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });
    return await res.json();
}

export async function getUserProfile(id) {
    const res = await fetch(`${BASE_URL}?action=getProfile&id=${id}`);
    return await res.json();
}

export async function updateUserProfile(id, username, password) {
    const res = await fetch(`${BASE_URL}?action=updateProfile`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, username, password })
    });
    return await res.json();
}

export async function addFavorite(nom, identifiant_film, user_id) {
    const res = await fetch(`${BASE_URL}?action=store`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom: nom, identifiant: identifiant_film, favorites: 1, user_id: user_id })
    });
    return await res.json();
}

export async function removeFavorite(identifiant, user_id) {
    const res = await fetch(`${BASE_URL}?action=removeFavorite`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifiant, user_id })
    });
    return await res.json();
}

export async function checkFavorite(identifiant, user_id) {
    const res = await fetch(`${BASE_URL}?action=checkFavorite&identifiant=${identifiant}&user_id=${user_id}`);
    return await res.json();
}

export async function getComments(contenu_id) {
    const res = await fetch(`${BASE_URL}?action=getComments&contenu_id=${contenu_id}`);
    return await res.json();
}

export async function addComment(texte, note, contenu_id, user_id) {
    const res = await fetch(`${BASE_URL}?action=addComment`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texte, note, contenu_id, user_id })
    });
    return await res.json();
}

export async function updateComment(id, texte, note) {
    const res = await fetch(`${BASE_URL}?action=updateComment`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, texte, note })
    });
    return await res.json();
}

export async function deleteComment(id) {
    const res = await fetch(`${BASE_URL}?action=deleteComment`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
    });
    return await res.json();
}

export async function getTMDBReviews(id, type = 'movie') {
    const res = await fetch(`${TMDB_BASE}/${type}/${id}/reviews?api_key=${TMDB_KEY}&language=fr-FR`);
    if (!res.ok) return { results: [] };
    return await res.json();
}   