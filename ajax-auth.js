// ajax-auth.js
document.addEventListener("DOMContentLoaded", function() {

    // -------------------------
    // Функция отправки формы
    // -------------------------
    async function postForm(url, dataObj) {
        const params = new URLSearchParams();
        for (let key in dataObj) if (Object.hasOwn(dataObj, key)) params.append(key, dataObj[key]);

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: params
            });
            return await response.json();
        } catch (error) {
            console.error("Ошибка запроса:", error);
            return { success: false, message: "Ошибка сервера или неверный ответ" };
        }
    }

    // -------------------------
    // Navbar — обновление кнопок Login/Logout, username и Shop
    // -------------------------
    function updateNavbar() {
        const username = localStorage.getItem("loggedInUser");
        const loginBtn = document.getElementById("login-btn");
        const logoutBtn = document.getElementById("logout-btn");
        const userLabel = document.getElementById("user-label");
        const shopLabel = document.getElementById("shop-label");

        if (username) {
            // Показываем username и текст Shop
            if (loginBtn) loginBtn.style.display = "none";
            if (logoutBtn) logoutBtn.style.display = "inline-block";

            if (userLabel) {
                userLabel.textContent = username;
                userLabel.style.display = "inline";
            }

            if (shopLabel) {
                shopLabel.textContent = "Shop";
                shopLabel.style.display = "inline";
            }
        } else {
            // До логина скрываем все тексты
            if (loginBtn) loginBtn.style.display = "inline-block";
            if (logoutBtn) logoutBtn.style.display = "none";

            if (userLabel) userLabel.style.display = "none";
            if (shopLabel) shopLabel.style.display = "none";
        }
    }

    // -------------------------
    // Функция выхода
    // -------------------------
    window.logout = function() {
        localStorage.removeItem("loggedInUser");
        updateNavbar();
    }

    // -------------------------
    // Обработка формы регистрации
    // -------------------------
    const createForm = document.getElementById("createForm");
    if (createForm) {
        createForm.addEventListener("submit", async function(e) {
            e.preventDefault();
            const formData = {};
            new FormData(createForm).forEach((value, key) => { formData[key] = value.trim(); });
            const data = await postForm("/api/create-account", formData);
            alert(data.message || "Нет ответа");
            if (data.success) window.location.href = "/login/login.html";
        });
    }

    // -------------------------
    // Обработка формы логина
    // -------------------------
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async function(e) {
            e.preventDefault();
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();
            const data = await postForm("/api/login", { username, password });
            alert(data.message || "Нет ответа");
            if (data.success) {
                // Сохраняем username и обновляем navbar
                localStorage.setItem("loggedInUser", username);
                updateNavbar();
                window.location.href = "/home/project1.html";
            }
        });
    }

    // -------------------------
    // При загрузке страницы обновляем navbar
    // -------------------------
    updateNavbar();

});
