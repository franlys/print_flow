import { api } from '../assets/js/api.js';

document.addEventListener('DOMContentLoaded', async () => {
    const ordersTableBody = document.querySelector('tbody');

    // Configuración de estados
    const statusConfig = {
        'pendiente': { next: 'en_proceso', label: 'Pendiente', style: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
        'en_proceso': { next: 'completado', label: 'En Proceso', style: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
        'completado': { next: 'entregado', label: 'Completado', style: 'bg-green-500/10 text-green-500 border-green-500/20' },
        'entregado': { next: null, label: 'Entregado', style: 'bg-purple-500/10 text-purple-500 border-purple-500/20' },
        'cancelado': { next: null, label: 'Cancelado', style: 'bg-red-500/10 text-red-500 border-red-500/20' }
    };

    const loadOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = 'login.html';
                return;
            }

            const response = await fetch(`${api.API_URL}/orders/all`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Error al cargar pedidos del sistema');

            const orders = await response.json();

            ordersTableBody.innerHTML = '';

            if (orders.length === 0) {
                ordersTableBody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-stardust">No hay pedidos en el sistema.</td></tr>`;
                return;
            }

            orders.forEach(order => {
                const row = document.createElement('tr');
                row.className = 'hover:bg-white/5 transition group border-b border-white/5';
                const date = new Date(order.createdAt).toLocaleDateString() + ' ' + new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const statusInfo = statusConfig[order.status] || statusConfig['pendiente'];
                const user = order.userId || { nombre: 'Desconocido', correo: 'No disponible' };

                // Botones de acción
                let actions = '';
                if (statusInfo.next) {
                    actions += `<button onclick="updateStatus('${order._id}', '${statusInfo.next}')" title="Avanzar a ${statusInfo.next}" 
                        class="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white transition">
                        <i class="ph-check"></i>
                    </button>`;
                }
                if (order.status !== 'cancelado' && order.status !== 'entregado') {
                    actions += `<button onclick="updateStatus('${order._id}', 'cancelado')" title="Cancelar Pedido"
                        class="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition ml-2">
                        <i class="ph-x"></i>
                    </button>`;
                }

                row.innerHTML = `
                    <td class="p-4 text-stardust text-xs">#${order._id.slice(-6)}</td>
                    <td class="p-4">
                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">
                                ${user.nombre.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p class="font-bold text-sm">${user.nombre}</p>
                                <p class="text-xs text-stardust">${user.correo || user.email || ''}</p>
                            </div>
                        </div>
                    </td>
                    <td class="p-4">
                        <div class="flex items-center gap-2 text-sm">
                            <i class="ph-file text-lg text-neonCyan"></i>
                            <span class="truncate max-w-[150px]" title="${order.fileName}">${order.fileName}</span>
                        </div>
                    </td>
                    <td class="p-4 text-stardust text-sm">${date}</td>
                    <td class="p-4"><span class="px-2 py-1 rounded text-xs border ${statusInfo.style}">${statusInfo.label}</span></td>
                    <td class="p-4 font-bold text-sm">RD$ ${order.price}</td>
                    <td class="p-4 text-right">
                        <div class="flex gap-2 justify-end">
                            ${actions}
                        </div>
                    </td>
                `;
                ordersTableBody.appendChild(row);
            });

        } catch (error) {
            console.error('Error:', error);
            ordersTableBody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-red-400">Error al cargar pedidos.</td></tr>`;
        }
    };

    // Exponer función globalmente para los botones onclick
    window.updateStatus = async (orderId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${api.API_URL}/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                // Recargar tabla
                loadOrders();
            } else {
                alert('Error al actualizar el estado');
            }
        } catch (error) {
            console.error(error);
            alert('Error de conexión');
        }
    };

    loadOrders();
});
