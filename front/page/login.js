import { loginUser } from "../js/api.js";
import { router } from "../js/router.js";

export default function() {
    return `
        <div class="max-w-md mx-auto bg-gray-800 p-8 rounded-xl shadow-2xl mt-12 border border-gray-700">
            <h1 class="text-3xl font-bold text-center mb-6">Connexion</h1>
            <div id="error-msg" class="text-red-500 text-sm mb-4 hidden text-center"></div>
            <form id="login-form" class="space-y-6">
                <div>
                    <label class="block text-gray-400 text-sm mb-2">Nom d'utilisateur</label>
                    <input type="text" id="username" class="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" required />
                </div>
                <div>
                    <label class="block text-gray-400 text-sm mb-2">Mot de passe</label>
                    <input type="password" id="password" class="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" required />
                </div>
                <button type="submit" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors">Se connecter</button>
            </form>
            <p class="text-center text-gray-400 mt-6">Pas de compte ? <a href="/cinetech/front/register" class="text-red-500 hover:underline">S'inscrire</a></p>
        </div>
    `;
}

export async function afterRender() {
    document.getElementById("login-form").onsubmit = async (e) => {
        e.preventDefault();
        const res = await loginUser(document.getElementById("username").value, document.getElementById("password").value);
        if (res.success) {
            localStorage.setItem("userId", res.userId);
            window.updateNav(); 
            history.pushState({}, "", "/cinetech/front/");
            router();
        } else {
            document.getElementById("error-msg").textContent = res.message || "Identifiants incorrects";
            document.getElementById("error-msg").classList.remove("hidden");
        }
    };
}