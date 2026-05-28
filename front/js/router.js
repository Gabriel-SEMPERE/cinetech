const base = "/cinetech/front";

const routes = [
    { path: base + "/",       file: "../page/home.js" },
    { path: base + "/detail", file: "../page/detail.js" },
    { path: base + "/login",  file: "../page/login.js" },
    { path: base + "/register", file: "../page/register.js" },
    { path: base + "/profile",  file: "../page/profile.js" },
    { path: base + "/search",  file: "../page/search.js" }, 
    { path: base + "/favoris", file: "../page/favoris.js" }
];

export const router = async () => {
    const currentPath = location.pathname;
    let match = routes.find(r => currentPath === r.path || currentPath === r.path + "/");
    const appContainer = document.getElementById("app");

    if (match) {
        try {
            const module = await import(match.file);
            appContainer.innerHTML = module.default();
            if (module.afterRender) module.afterRender();
        } catch (error) {
            console.error(error);
            appContainer.innerHTML = `<h1 class='text-red-500 text-2xl'>Erreur de chargement</h1>`;
        }
    } else {
        appContainer.innerHTML = "<h1 class='text-red-500 text-4xl text-center mt-10'>404 - Page introuvable</h1>";
    }
};

window.router = router;

document.addEventListener("click", (e) => {
    const link = e.target.closest('a');
    if (link && link.href.startsWith(location.origin)) {
        e.preventDefault();
        history.pushState({}, "", link.href);
        router();
    }
});

window.addEventListener("popstate", router);
router();