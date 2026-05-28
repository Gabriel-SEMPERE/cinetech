import { getTrending } from "../js/api.js";

export default function() {
    return `
        <h1 class="text-4xl font-bold mb-8 border-l-4 border-red-600 pl-4">Tendances du jour</h1>
        <div id="movies-grid" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            <p class="text-gray-400">Chargement des films...</p>
        </div>
    `;
}

export async function afterRender() {
    const grid = document.getElementById("movies-grid");
    try {
        const data = await getTrending();
        grid.innerHTML = data.results.map(movie => `
            <a href="/cinetech/front/detail?id=${movie.id}" class="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 block">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="w-full h-auto object-cover">
                <div class="p-4">
                    <h2 class="text-lg font-semibold truncate">${movie.title}</h2>
                    <p class="text-sm text-red-500 mt-1"> ${movie.vote_average.toFixed(1)}/10</p>
                </div>
            </a>
        `).join("");
    } catch (error) {
        grid.innerHTML = `<p class="text-red-500">Erreur lors du chargement des films.</p>`;
    }
}