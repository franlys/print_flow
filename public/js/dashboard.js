async function loadDashboard() {
    const userRaw = localStorage.getItem("user");
    const user = userRaw ? JSON.parse(userRaw) : await fetch("/api/auth/me").then(r => r.json()).catch(() => ({ name: "Usuario" }));
    const orders = await fetch("/api/orders").then(r => r.json());

    document.querySelector("#username").textContent = user.name;
    document.querySelector("#totalOrders").textContent = orders.length;

    const completed = orders.filter(o => o.status === "completed").length;
    const inProgress = orders.filter(o => o.status === "in_progress").length;

    document.querySelector("#completed").textContent = completed;
    document.querySelector("#inProgress").textContent = inProgress;
}

loadDashboard();
