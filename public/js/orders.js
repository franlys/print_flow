async function loadOrders() {
  const orders = await fetch("/api/orders").then(r => r.json());
  const container = document.querySelector("#ordersList");

  orders.forEach(order => {
    const div = document.createElement("div");
    div.className = "p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 mb-3";

    div.innerHTML = `
      <p class="text-lg font-semibold">ID: ${order.id}</p>
      <p>Cliente: ${order.client}</p>
      <p>Monto: RD$${order.amount}</p>
      <p>Estado: ${order.status}</p>
      <button onclick="openHistory('${order.id}')" class="mt-2 text-cyan-400 hover:text-cyan-300">
        Ver historial
      </button>
    `;

    container.appendChild(div);
  });
}

function openHistory(id) {
  window.location.href = `/history.html?order=${id}`;
}

loadOrders();
