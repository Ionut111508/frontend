const API_URL = "http://localhost:8080/api"; // schimbă portul dacă backend-ul rulează altundeva

export const login = async (username, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
    return res.json();
};

export const getPlanets = async (token) => {
    const res = await fetch(`${API_URL}/planets`, {
        headers: { "Authorization": `Bearer ${token}` },
    });
    return res.json();
};

export const getLandPlots = async (token) => {
    const res = await fetch(`${API_URL}/landplots`, {
        headers: { "Authorization": `Bearer ${token}` },
    });
    return res.json();
};
