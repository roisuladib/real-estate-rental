import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

export const useWallet = () => {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [symbol, setSymbol] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError('Please install MetaMask');
      return;
    }

    try {
      setIsConnecting(true);
      setError(null);

      const ethProvider = new ethers.BrowserProvider(window.ethereum);
      const ethSigner = await ethProvider.getSigner();
      const address = await ethSigner.getAddress();

      const network = await ethProvider.getNetwork();
      setSymbol(network.name === 'homestead' ? 'ETH' : network.name.toUpperCase());

      // Get balance
      const balanceWei = await ethProvider.getBalance(address);
      const balanceEth = ethers.formatEther(balanceWei);

      setProvider(ethProvider);
      setSigner(ethSigner);
      setAccount(address);
      setBalance(balanceEth);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance(null);
    setProvider(null);
    setSigner(null);
    setError(null);
  };

  // Refresh balance only
  const refreshBalance = async () => {
    if (!provider || !account) return;

    try {
      const balanceWei = await provider.getBalance(account);
      setBalance(ethers.formatEther(balanceWei));
    } catch (err) {
      console.error('Error refreshing balance:', err);
    }
  };

  // Listen for account and chain changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else {
        // Just reconnect to get new account
        connectWallet();
      }
    };

    const handleChainChanged = () => {
      // Reload recommended by MetaMask
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum.removeAllListeners('accountsChanged');
      window.ethereum.removeAllListeners('chainChanged');
    };
  }, []);

  return {
    account,
    balance,
    provider,
    signer,
    symbol,
    isConnecting,
    error,
    connectWallet,
    disconnectWallet,
    refreshBalance
  };
};
