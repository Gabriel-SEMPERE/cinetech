import { getUserProfile, updateUserProfile } from "../js/api.js";
import { router } from "../js/router.js";

export default function() {
    return `
        <div class="max-w-md mx-auto bg-gray-800 p-8 rounded-xl shadow-2xl mt-12 border border-gray-700">
            <h1 class="text-3xl font-bold text-center mb-6">Mon Profil</h1>
            <form id="profile-form" class="space-y-6">
                <div>
                    <label class="block text-gray-400 text-sm mb-2">Nom d'utilisateur</label>
                    <input type="text" id="prof-username" class="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div>
                    <label class="block text-gray-400 text-sm mb-2">Nouveau mot de passe (optionnel)</label>
                    <input type="password" id="prof-password" class="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <button type="submit" class="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-lg transition-colors border border-gray-600">Mettre à jour</button>
            </form>
        </div>
    `;
}

export async function afterRender() {
    const userId = localStorage.getItem("userId");
    if (!userId) {
        history.pushState({}, "", "/cinetech/front/login");
        router();
        return;
    }

    const user = await getUserProfile(userId);
    if (user && user.username) {
        document.getElementById("prof-username").value = user.username;
    }

    document.getElementById("profile-form").onsubmit = async (e) => {
        e.preventDefault();
        const res = await updateUserProfile(userId, document.getElementById("prof-username").value, document.getElementById("prof-password").value);
        if (res.success) {
            alert("Profil mis à jour !");
            window.updateNav();
        }
    };
}