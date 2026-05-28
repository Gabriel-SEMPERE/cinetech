import { getFavoris, getMovieDetails } from "../js/api.js";

export default function() {
    return `
        <h1 class="text-4xl font-bold mb-8 border-l-4 border-yellow-600 pl-4 flex items-center gap-3">
            Mes Favoris 
        </h1>
        <div id="favoris-grid" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            <p class="text-gray-400 animate-pulse">Chargement de vos films préférés...</p>
        </div>
    `;
}

export async function afterRender() {
    const userId = localStorage.getItem("userId");
    const grid = document.getElementById("favoris-grid");
    
    if (!userId) {
        grid.innerHTML = `<p class="text-red-500">Veuillez vous connecter pour voir vos favoris.</p>`;
        return;
    }

    try {
        const favorisDb = await getFavoris(userId);
        
        if (favorisDb.length === 0) {
            grid.innerHTML = `<p class="text-gray-400">Vous n'avez pas encore ajouté de favoris.</p>`;
            return;
        }

        const moviesPromises = favorisDb.map(async (fav) => {
            const movie = await getMovieDetails(fav.identifiant);
            if (!movie) return ""; 
            return `
                <a href="/cinetech/front/detail?id=${movie.id}" class="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 block relative border border-gray-700">
                    <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="w-full h-auto object-cover">
                    <div class="p-4">
                        <h2 class="text-lg font-semibold truncate">${movie.title}</h2>
                    </div>
                </a>
            `;
        });
        const moviesHtml = await Promise.all(moviesPromises);
        grid.innerHTML = moviesHtml.join("");

    } catch (error) {
        grid.innerHTML = `<p class="text-red-500">Erreur lors du chargement des favoris.</p>`;
    }
}