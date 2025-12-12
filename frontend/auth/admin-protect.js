import { api } from '../assets/js/api.js';

const protectAdmin = async () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user) {
        window.location.href = 'login.html';
        return;
    }

    try {
        const response = await fetch(`${api.API_URL}/auth/verify-admin`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            console.warn('Acceso denegado: No es administrador');
            window.location.href = 'login.html'; // Or dashboard.html but let's be strict for now
            return;
        }

        const data = await response.json();
        if (data.role !== 'admin') {
            console.warn('Acceso denegado: Rol incorrecto');
            window.location.href = 'login.html';
        }

    } catch (error) {
        console.error('Error verificando admin:', error);
        window.location.href = 'login.html';
    }
};

protectAdmin();
