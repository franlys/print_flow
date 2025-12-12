const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json'
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

const handleResponse = async (response) => {
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error en la petición');
    }
    return response.json();
};

export const login = async (correo, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ correo, password })
    });
    const data = await handleResponse(response);
    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
    }
    return data;
};

export const register = async (nombre, correo, password) => {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nombre, correo, password })
    });
    const data = await handleResponse(response);
    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
    }
    return data;
};

export const getUser = async () => {
    const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: getHeaders()
    });
    return handleResponse(response);
};

export const uploadFile = async (formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/files/upload`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    });
    return handleResponse(response);
};

export const getOrders = async () => {
    const response = await fetch(`${API_URL}/orders/queue`, {
        method: 'GET',
        headers: getHeaders()
    });
    return handleResponse(response);
};

export const getHistory = async () => {
    const response = await fetch(`${API_URL}/orders/history`, {
        method: 'GET',
        headers: getHeaders()
    });
    return handleResponse(response);
};
