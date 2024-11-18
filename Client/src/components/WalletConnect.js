// src/components/WalletConnect.js
import React, { useState } from "react";
import axios from "../services/axios";
const WalletURL = 'User/save-wallet';

function WalletConnect() {
    const [walletAddress, setWalletAddress] = useState(null);

    async function connectWallet() {
        if (window.ethereum) {
            try {
                // Request account access
                const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
                const address = accounts[0];
                setWalletAddress(address);
                await saveWalletAddress(address); // Save to backend
            } catch (error) {
                console.error("Error connecting to MetaMask:", error);
            }
        } else {
            alert("Please install MetaMask to connect your wallet.");
        }
    }

    async function saveWalletAddress(walletAddress) {
        const token = localStorage.getItem("userToken");
        await axios.post(
            WalletURL,
            { walletAddress },
            { headers: { Authorization: `Bearer ${token}` } }
        );
    }

    return (
        <div>
            <button onClick={connectWallet}>
                {walletAddress ? `Connected: ${walletAddress}` : "Connect Wallet"}
            </button>
        </div>
    );
}

export default WalletConnect;
