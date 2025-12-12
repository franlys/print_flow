import { api } from './assets/js/api.js';

document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.querySelector('form'); // Assuming it's the only form, or select by ID if present
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');

    // Create a status message element if it doesn't exist
    let statusMsg = document.getElementById('status-msg');
    if (!statusMsg) {
        statusMsg = document.createElement('div');
        statusMsg.id = 'status-msg';
        statusMsg.className = 'mt-4 text-center text-sm font-bold';
        uploadForm.appendChild(statusMsg);
    }

    if (uploadForm) {
        uploadForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const file = fileInput.files[0];
            if (!file) {
                showStatus('Por favor selecciona un archivo.', 'text-red-400');
                return;
            }

            // Show loading state
            const originalBtnText = uploadBtn.innerHTML;
            uploadBtn.innerHTML = '<i class="ph-spinner animate-spin text-xl"></i> Subiendo...';
            uploadBtn.disabled = true;
            statusMsg.textContent = '';
            statusMsg.className = 'mt-4 text-center text-sm font-bold'; // Reset class

            const formData = new FormData();
            formData.append('file', file);

            try {
                // Get token
                const token = localStorage.getItem('token');
                if (!token) {
                    throw new Error('No estás autenticado. Por favor inicia sesión.');
                }

                // Use fetch directly for FormData as existing api.uploadFile might expect different args
                // Or adapt api.uploadFile. Let's stick to the prompt requirement: "Enviar a /api/upload con fetch, usando el token."
                const response = await fetch(`${api.API_URL}/upload`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`
                        // Content-Type is set automatically by fetch for FormData
                    },
                    body: formData
                });

                const data = await response.json();

                if (response.ok) {
                    showStatus('¡Archivo subido correctamente!', 'text-green-400');
                    setTimeout(() => {
                        window.location.href = 'queue.html';
                    }, 1500);
                } else {
                    throw new Error(data.message || 'Error al subir el archivo.');
                }

            } catch (error) {
                console.error('Upload Error:', error);
                showStatus(error.message, 'text-red-400');
                uploadBtn.innerHTML = originalBtnText;
                uploadBtn.disabled = false;
            }
        });
    }

    function showStatus(message, colorClass) {
        statusMsg.textContent = message;
        statusMsg.className = `mt-4 text-center text-sm font-bold ${colorClass}`;
    }
});
