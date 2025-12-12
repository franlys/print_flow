document.querySelector("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.querySelector("#email").value || "franlys@example.com";
    // enviamos al backend
    const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
    });

    if (!res.ok) {
        alert("Login failed (backend mock)");
        return;
    }

    const data = await res.json();
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    window.location.href = "/dashboard.html";
});
