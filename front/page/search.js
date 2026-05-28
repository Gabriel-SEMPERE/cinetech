import { searchTMDB } from "../js/api.js";

export default function() {
    return `
        <h1 class="text-4xl font-bold mb-8 border-l-4 border-red-600 pl-4">Résultats de recherche</h1>
        <div id="search-grid" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            <p class="text-gray-400 animate-pulse">Recherche en cours...</p>
        </div>
    `;
}

export async function afterRender() {
    const query = new URLSearchParams(location.search).get("q");
    const grid = document.getElementById("search-grid");

    if (!query) {
        grid.innerHTML = `<p class="text-gray-400">Veuillez entrer un terme de recherche.</p>`;
        return;
    }

    try {
        const data = await searchTMDB(query);
        const results = data.results.filter(item => item.poster_path && (item.media_type === 'movie' || item.media_type === 'tv'));

        if (results.length === 0) {
            grid.innerHTML = `<p class="text-gray-400">Aucun résultat trouvé pour "${query}".</p>`;
            return;
        }

        grid.innerHTML = results.map(item => `
            <a href="/cinetech/front/detail?id=${item.id}&type=${item.media_type}" class="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 block">
                <img src="https://image.tmdb.org/t/p/w500${item.poster_path}" alt="${item.title || item.name}" class="w-full h-auto object-cover">
                <div class="p-4">
                    <h2 class="text-lg font-semibold truncate">${item.title || item.name}</h2>
                    <p class="text-sm text-red-500 mt-1">${item.vote_average ? item.vote_average.toFixed(1) : 'N/A'}/10</p>
                </div>
            </a>
        `).join("");
    } catch (error) {
        grid.innerHTML = `<p class="text-red-500">Erreur lors de la recherche.</p>`;
    }
}