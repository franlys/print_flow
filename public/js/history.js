async function loadHistory() {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("order");

    const mock = await fetch(`/api/history/${orderId}`).then(r => r.json());

    document.querySelector("#orderId").textContent = mock.orderId;

    const container = document.querySelector("#historyList");

    mock.events.forEach(e => {
        const li = document.createElement("li");
        li.className = "p-3 bg-white/5 rounded-lg mb-2 border border-white/10";
        li.textContent = `${e.timestamp} — ${e.event}`;
        container.appendChild(li);
    });
}

loadHistory();
