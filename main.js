const dict = {
    "Главная": {
        ru: "Главная",
        en: "Home",
        tg: "Асосӣ"
    },
    "Войти": {
        ru: "Войти",
        en: "Login",
        tg: "Ворид шудан"
    },
    "Зарегистрироваться": {
        ru: "Зарегистрироваться",
        en: "Register",
        tg: "Бақайдгирӣ"
    }
};

function translate(lang) {
    document.querySelectorAll("*").forEach(el => {
        if (el.children.length === 0) {
            const text = el.textContent.trim();
            if (dict[text]) {
                el.textContent = dict[text][lang];
            }
        }
    });
}