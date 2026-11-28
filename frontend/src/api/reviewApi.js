import axios from "axios";

const getClientId = () => {
    let clientId = localStorage.getItem("codelens_client_id");

    if (!clientId || !/^[a-f0-9]{64}$/.test(clientId)) {
        const bytes = new Uint8Array(32);

        crypto.getRandomValues(bytes);

        clientId = Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        localStorage.setItem("codelens_client_id", clientId);
    }

    return clientId;
};

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
    timeout: 75000,
    headers: {
        "Content-Type": "application/json",
        "X-Client-Id": getClientId()
    }
});

export const createReview = async (data) => {
    const response = await API.post("/review", data);
    return response.data;
};

export const getHistory = async () => {
    const response = await API.get("/history");
    return response.data;
};

export const deleteReview = async (id) => {
    await API.delete(`/history/${id}`);
};