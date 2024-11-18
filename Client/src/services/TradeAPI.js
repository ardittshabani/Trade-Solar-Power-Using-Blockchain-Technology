import axios from "./axios";

const API_URL = "Trade";

export async function createTrade(energyAmount, price) {
    const token = localStorage.getItem("userToken");
    return axios.post(
        `${API_URL}/create`,
        { energyAmount, price },
        { headers: { Authorization: `Bearer ${token}` } }
    );
}

export async function getOpenTrades() {
    const token = localStorage.getItem("userToken");
    return axios.get(`${API_URL}/open`, {
        headers: { Authorization: `Bearer ${token}` },
    });
}

export async function acceptTrade(tradeId) {
    const token = localStorage.getItem("userToken");
    return axios.post(
        `${API_URL}/accept`,
        { tradeId },
        { headers: { Authorization: `Bearer ${token}` } }
    );
}
