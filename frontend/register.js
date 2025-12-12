import { register } from './assets/js/api.js';

const registerForm = document.getElementById('register-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const errorMsg = document.getElementById('error-msg');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.innerText = '';
    errorMsg.classList.add('hidden');

    const name = nameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (password !== confirmPassword) {
        errorMsg.innerText = 'Las contraseñas no coinciden';
        errorMsg.classList.remove('hidden');
        return;
    }

    try {
        await register(name, email, password);
        window.location.href = 'dashboard.html';
    } catch (error) {
        errorMsg.innerText = error.message;
        errorMsg.classList.remove('hidden');
    }
});
