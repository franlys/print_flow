import { login } from './assets/js/api.js';

const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('error-msg');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.innerText = '';
    errorMsg.classList.add('hidden');

    const email = emailInput.value;
    const password = passwordInput.value;

    try {
        await login(email, password);
        window.location.href = 'dashboard.html';
    } catch (error) {
        errorMsg.innerText = error.message;
        errorMsg.classList.remove('hidden');
    }
});
