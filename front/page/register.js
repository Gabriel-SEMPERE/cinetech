import { registerUser } from "../js/api.js";
import { router } from "../js/router.js";

export default function() {
    return `
        <div class="max-w-md mx-auto bg-gray-800 p-8 rounded-xl shadow-2xl mt-12 border border-gray-700">
            <h1 class="text-3xl font-bold text-center mb-6">Inscription</h1>
            <form id="register-form" class="space-y-6">
                <div>
                    <label class="block text-gray-400 text-sm mb-2">Nom d'utilisateur</label>
                    <input type="text" id="register-username" class="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" required />
                </div>
                <div>
                    <label class="block text-gray-400 text-sm mb-2">Mot de passe</label>
                    <input type="password" id="register-password" class="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600" required />
                </div>
                <button type="submit" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors">Créer le compte</button>
            </form>
            <p class="text-center text-gray-400 mt-6">Déjà un compte ? <a href="/cinetech/front/login" class="text-red-500 hover:underline">Se connecter</a></p>
        </div>
    `;
}

export async function afterRender() {
    document.getElementById("register-form").onsubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await registerUser(
                document.getElementById("register-username").value, 
                document.getElementById("register-password").value
            );
            
            if (res.success) {
                alert("Compte créé");
                history.pushState({}, "", "/cinetech/front/login");
                router();
            } else {
                alert("Erreur");
            }
        } catch (error) {
            console.error(error);
            alert(error);
        }
    };
}