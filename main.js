const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const submitButton = document.querySelector("#submit-button");
const errorPopup = document.querySelector(".login-failed");
const errorText = document.querySelector(".login-failed span");

const correctLogin = "admin@email.com";
const correctPass = "12345";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(message) {
    errorText.textContent = message;
    errorPopup.classList.add("login-failed-show");
}

function hideError() {
    errorPopup.classList.remove("login-failed-show");
    errorText.textContent = "";
}

submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    const login = loginInput.value.trim();
    const password = passwordInput.value;

    hideError();
    loginInput.classList.remove("invalid-input");
    passwordInput.classList.remove("invalid-input");

    if (!emailRegex.test(login)) {
        loginInput.classList.add("invalid-input");
        showError("Login is incorrect!");
        return;
    }

    if (password.length < 5) {
        passwordInput.classList.add("invalid-input");
        showError("Password is incorrect!");
        return;
    }

    if (login !== correctLogin) {
        loginInput.classList.add("invalid-input");
        showError("Login is incorrect!");
        return;
    }

    if (password !== correctPass) {
        passwordInput.classList.add("invalid-input");
        showError("Password is incorrect!");
        return;
    }

    document.cookie = "token=12345; max-age=86400;";
    window.location.href = "Filmwheel/film.html";
});
