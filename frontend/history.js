import { api } from './assets/js/api.js';

document.addEventListener('DOMContentLoaded', async () => {
    const historyTableBody = document.querySelector('tbody');

    const getStatusBadge = (status) => {
        const styles = {
            'completado': 'bg-green-500/10 text-green-500 border-green-500/20',
            'cancelado': 'bg-red-500/10 text-red-500 border-red-500/20'
        };
        const style = styles[status] || 'bg-white/10 text-stardust border-white/10';
        const icon = status === 'completado' ? 'ph-check-circle' : 'ph-x-circle';

        return `<span class="px-3 py-1 rounded-full text-xs font-bold border ${style} flex items-center gap-1 w-fit">
                    <i class="${icon}"></i> ${status.charAt(0).toUpperCase() + status.slice(1)}
                </span>`;
    };

    const loadHistory = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = 'login.html';
                return;
            }

            const response = await fetch(`${api.API_URL}/orders/my-history`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Error al cargar historial');

            const orders = await response.json();

            historyTableBody.innerHTML = '';

            if (orders.length === 0) {
                historyTableBody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-stardust">No tienes pedidos en el historial.</td></tr>`;
                return;
            }

            orders.forEach(order => {
                const row = document.createElement('tr');
                row.className = 'border-b border-white/5 hover:bg-white/5 transition';
                const date = new Date(order.updatedAt).toLocaleDateString() + ' • ' + new Date(order.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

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
                    <td class="py-4 text-stardust text-sm">${date}</td>
                    <td class="py-4 font-bold text-white">RD$ ${order.price}</td>
                    <td class="py-4">
                        ${getStatusBadge(order.status)}
                    </td>
                    <td class="py-4 text-right">
                        <button class="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-stardust hover:text-white transition">
                            <i class="ph-eye"></i>
                        </button>
                    </td>
                `;
                historyTableBody.appendChild(row);
            });

        } catch (error) {
            console.error('Error:', error);
            historyTableBody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-red-400">Error al cargar historial.</td></tr>`;
        }
    };

    function getFileIcon(type) {
        if (type.includes('pdf')) return 'pdf';
        if (type.includes('image')) return 'image';
        return 'text';
    }

    loadHistory();
});
