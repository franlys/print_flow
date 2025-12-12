import { api } from './assets/js/api.js';

document.addEventListener('DOMContentLoaded', async () => {
    const queueTableBody = document.querySelector('tbody'); // Asumiendo que hay un tbody para los items

    // Función para renderizar el estado con estilos
    const getStatusBadge = (status) => {
        const styles = {
            'pendiente': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
            'en_proceso': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
            'imprimiendo': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
            'completado': 'bg-green-500/10 text-green-500 border-green-500/20',
            'cancelado': 'bg-red-500/10 text-red-500 border-red-500/20'
        };
        const style = styles[status] || styles['pendiente'];
        const iconInfo = {
            'pendiente': 'ph-clock',
            'en_proceso': 'ph-gear',
            'imprimiendo': 'ph-printer',
            'completado': 'ph-check-circle',
            'cancelado': 'ph-x-circle'
        };
        const icon = iconInfo[status] || 'ph-clock'; // Fixed icon lookup

        return `<span class="px-3 py-1 rounded-full text-xs font-bold border ${style} flex items-center gap-1 w-fit">
                    <i class="${icon}"></i> ${status.toUpperCase().replace('_', ' ')}
                </span>`;
    };

    const loadQueue = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = 'login.html';
                return;
            }

            const response = await fetch(`${api.API_URL}/orders/my-queue`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Error al cargar la cola');
            }

            const orders = await response.json();

            // Limpiar tabla (suponiendo que tiene items de ejemplo)
            queueTableBody.innerHTML = '';

            if (orders.length === 0) {
                queueTableBody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-stardust">No tienes pedidos en la cola.</td></tr>`;
                return;
            }

            orders.forEach(order => {
                const row = document.createElement('tr');
                row.className = 'border-b border-white/5 hover:bg-white/5 transition';

                // Formatear fecha
                const date = new Date(order.createdAt).toLocaleDateString();

                row.innerHTML = `
                    <td class="py-4">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-neonCyan">
                                <i class="ph-file-${getFileIcon(order.fileType)} text-xl"></i>
                            </div>
                            <div>
                                <div class="font-bold text-white">${order.fileName}</div>
                                <div class="text-xs text-stardust">${order.fileType}</div>
                            </div>
                        </div>
                    </td>
                    <td class="py-4 text-stardust">${date}</td>
                    <td class="py-4 font-bold text-white">RD$ ${order.price}</td>
                    <td class="py-4">
                        ${getStatusBadge(order.status)}
                    </td>
                    <td class="py-4 text-right">
                        <button class="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-stardust hover:text-white transition">
                            <i class="ph-dots-three-vertical"></i>
                        </button>
                    </td>
                `;
                queueTableBody.appendChild(row);
            });

        } catch (error) {
            console.error('Error:', error);
            queueTableBody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-red-400">Error al cargar pedidos.</td></tr>`;
        }
    };

    function getFileIcon(type) {
        if (type.includes('pdf')) return 'pdf';
        if (type.includes('image')) return 'image';
        return 'text';
    }

    loadQueue();
});
