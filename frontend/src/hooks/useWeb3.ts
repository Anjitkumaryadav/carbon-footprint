import { useState } from 'react';
import { BrowserProvider } from 'ethers';
import { api } from '../lib/api';

declare global {
    interface Window {
        ethereum?: any;
    }
}

export function useWeb3() {
    const [address, setAddress] = useState<string | null>(null);
    const [isLinking, setIsLinking] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const connectAndLink = async () => {
        setIsLinking(true);
        setError(null);

        try {
            if (!window.ethereum) {
                throw new Error("Please install MetaMask or another Web3 wallet.");
            }

            // Request account access if needed
            const provider = new BrowserProvider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            const signer = await provider.getSigner();

            const userAddress = await signer.getAddress();
            setAddress(userAddress);

            // EIP-191 Signature for Ownership Proof
            const message = "Link this wallet to Carbon Tracker.";
            const signature = await signer.signMessage(message);

            // Verify and link via backend API
            const response = await api.post('/auth/web3-link', {
                walletAddress: userAddress,
                signature
            });

            if (response.data.success) {
                // Success linking!
                return true;
            }
            return false;

        } catch (err: any) {
            setError(err.message || 'Failed to link Web3 wallet.');
            return false;
        } finally {
            setIsLinking(false);
        }
    };

    return { connectAndLink, address, isLinking, error };
}
