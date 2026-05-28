import { 
    getMovieDetails, addFavorite, removeFavorite, 
    checkFavorite, getComments, addComment, 
    updateComment, deleteComment, getTMDBReviews 
} from "../js/api.js?v=2";

const $ = (id) => document.getElementById(id);

export default function() {
    return `
        <div id="detail-container" class="max-w-4xl mx-auto mt-10 p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-700 text-white">
            <div class="animate-pulse text-center py-20">
                <div class="h-8 bg-gray-700 rounded w-1/2 mx-auto mb-4"></div>
                <div class="h-64 bg-gray-700 rounded w-full"></div>
            </div>
        </div>
        
        <div id="tmdb-reviews-section" class="max-w-4xl mx-auto mt-8 p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-700 text-white hidden">
            <h2 class="text-2xl font-bold mb-4 border-l-4 border-blue-600 pl-3">Avis TMDB</h2>
            <div id="tmdb-reviews-list" class="space-y-4"></div>
        </div>

        <div id="comments-section" class="max-w-4xl mx-auto mt-8 p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-700 text-white hidden">
            <h2 class="text-2xl font-bold mb-4 border-l-4 border-red-600 pl-3">Commentaires du site</h2>
            <div id="comment-form-container" class="mb-8 hidden">
                <textarea id="comment-text" class="w-full p-4 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-red-600 outline-none border border-gray-700" rows="3"></textarea>
                <div class="flex items-center gap-4 mt-3">
                    <input type="number" id="comment-note" min="0" max="10" placeholder="Note /10" class="p-2 bg-gray-800 text-white rounded-lg w-24 border border-gray-700">
                    <button id="btn-submit-comment" class="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-bold transition">Envoyer</button>
                </div>
            </div>
            <p id="login-prompt" class="text-gray-400 mb-8 hidden">
                <a href="/cinetech/front/login" class="text-red-500 hover:underline">Connectez-vous</a>
            </p>
            <div id="comments-list" class="space-y-4"></div>
        </div>
    `;
}

export async function afterRender() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const type = params.get("type") || "movie";
    const userId = localStorage.getItem("userId");

    if (!id) return ($("detail-container").innerHTML = `<p class="text-center text-red-500">Erreur : Aucun film sélectionné.</p>`);

    try {
        const movie = await getMovieDetails(id, type);
        if (!movie || movie.success === false) throw new Error("Movie not found");

        await renderHero(movie, userId, id);
        renderTMDBReviews(id, type);
        renderCommunityComments(id, userId);
    } catch (e) {
        $("detail-container").innerHTML = `<p class="text-center text-red-500">Une erreur est survenue.</p>`;
    }
}

async function renderHero(movie, userId, id) {
    let isFav = false;
    if (userId) {
        const check = await checkFavorite(id, userId);
        isFav = check?.isFavorite;
    }

    const title = movie.title || movie.name;
    const date = movie.release_date || movie.first_air_date || "N/A";
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

    $("detail-container").innerHTML = `
        <h1 class="text-4xl font-bold mb-4 text-red-500">${title}</h1>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" class="rounded-lg shadow-xl w-full">
            <div>
                <p class="text-gray-300 mb-4">${movie.overview}</p>
                <p class="text-sm text-gray-400">Date : ${date}</p>
                <p class="text-sm text-gray-400 mb-6">Note TMDB : ${rating}/10</p>
                <button id="toggle-favorite" class="mt-6 ${isFav ? 'bg-red-600' : 'bg-yellow-600'} text-white px-6 py-2 rounded-lg font-bold transition">
                    ${isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                </button>
            </div>
        </div>
    `;

    $("toggle-favorite").onclick = async (e) => {
        if (!userId) return alert("Vous n'êtes pas connecter");
        e.target.disabled = true;

        if (isFav) {
            if ((await removeFavorite(movie.id, userId))?.success) {
                isFav = false;
                e.target.textContent = "Ajouter aux favoris";
                e.target.className = "mt-6 bg-yellow-600 text-white px-6 py-2 rounded-lg font-bold transition";
            }
        } else {
            if ((await addFavorite(title, movie.id, userId))?.success) {
                isFav = true;
                e.target.textContent = "Retirer des favoris";
                e.target.className = "mt-6 bg-red-600 text-white px-6 py-2 rounded-lg font-bold transition";
            }
        }
        e.target.disabled = false;
    };
}

async function renderTMDBReviews(id, type) {
    const reviews = await getTMDBReviews(id, type);
    if (!reviews.results?.length) return;

    $("tmdb-reviews-section").classList.remove("hidden");
    $("tmdb-reviews-list").innerHTML = reviews.results.map(r => {
        const tooLong = r.content.length > 300;
        const short = r.content.substring(0, 300) + "...";
        return `
            <div class="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <span class="font-bold text-blue-400">@${r.author}</span>
                <p class="text-gray-200 mt-2 review-content" data-full="${encodeURIComponent(r.content)}" data-short="${encodeURIComponent(short)}">${tooLong ? short : r.content}</p>
                ${tooLong ? '<button class="read-more text-blue-400 text-sm mt-2">Afficher tout</button>' : ''}
            </div>`;
    }).join("");

    document.querySelectorAll(".read-more").forEach(btn => {
        btn.onclick = (e) => {
            const p = e.target.previousElementSibling;
            const expanded = e.target.textContent === "Réduire";
            p.textContent = decodeURIComponent(p.getAttribute(expanded ? "data-short" : "data-full"));
            e.target.textContent = expanded ? "Afficher tout" : "Réduire";
        };
    });
}

async function renderCommunityComments(id, userId) {
    $("comments-section").classList.remove("hidden");
    if (userId) $("comment-form-container").classList.remove("hidden");
    else $("login-prompt").classList.remove("hidden");

    const refresh = async () => {
        const list = await getComments(id);
        if (!list?.length) return ($("comments-list").innerHTML = `<p class="text-gray-500 italic">Aucun avis.</p>`);

        $("comments-list").innerHTML = list.map(c => `
            <div class="comment-box bg-gray-800 p-4 rounded-lg border border-gray-700" data-id="${c.id}">
                <div class="flex justify-between">
                    <span class="font-bold text-red-500">@${c.username}</span>
                    <span class="text-sm bg-gray-900 px-2 py-1 rounded border border-gray-600">${c.note}/10</span>
                </div>
                <p class="text-gray-200 mt-2 txt">${c.texte}</p>
                ${userId == c.user_id ? `
                    <div class="mt-3 flex gap-4 text-sm">
                        <button class="edit-btn text-blue-400" data-text="${encodeURIComponent(c.texte)}" data-note="${c.note}">Modifier</button>
                        <button class="del-btn text-red-400">Supprimer</button>
                    </div>` : ''}
            </div>`).join("");

        setupCommentActions(id, userId, refresh);
    };

    $("btn-submit-comment").onclick = async () => {
        const texte = $("comment-text").value.trim();
        const note = $("comment-note").value || 0;
        if (texte && (await addComment(texte, note, id, userId))?.success) {
            $("comment-text").value = "";
            $("comment-note").value = "";
            refresh();
        }
    };

    refresh();
}

function setupCommentActions(id, userId, refresh) {
    document.querySelectorAll(".del-btn").forEach(btn => {
        btn.onclick = async (e) => {
            if (confirm("Supprimer ?")) {
                await deleteComment(e.target.closest(".comment-box").dataset.id);
                refresh();
            }
        };
    });

    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.onclick = (e) => {
            const box = e.target.closest(".comment-box");
            const oldTxt = decodeURIComponent(e.target.dataset.text);
            const oldNote = e.target.dataset.note;
            
            box.innerHTML = `
                <textarea class="w-full p-2 bg-gray-700 rounded edit-txt">${oldTxt}</textarea>
                <input type="number" class="p-2 bg-gray-700 rounded w-20 edit-note" value="${oldNote}" min="0" max="10">
                <div class="flex gap-2 mt-2">
                    <button class="save bg-green-600 px-4 py-1 rounded text-xs font-bold">OK</button>
                    <button class="cancel bg-gray-600 px-4 py-1 rounded text-xs font-bold">Annuler</button>
                </div>`;
            
            box.querySelector(".cancel").onclick = refresh;
            box.querySelector(".save").onclick = async () => {
                await updateComment(box.dataset.id, box.querySelector(".edit-txt").value, box.querySelector(".edit-note").value);
                refresh();
            };
        };
    });
}