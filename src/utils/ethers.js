import { ethers } from "ethers";

export const getSigner = async () => {
  if (window.ethereum) {
    const ethersProvider = new ethers.BrowserProvider(window.ethereum);
    return ethersProvider.getSigner();
  }

  throw new Error('No Ethereum browser provider detected');
};


/**
 * Format a blockchain address into a shortened, human-readable form.
 *
 * Example:
 * ```js
 * formatAddress("0x1234567890abcdef1234567890abcdef12345678");
 * // => "0x1234...5678"
 * ```
 *
 * @param {string} address - The full blockchain address to format.
 * @returns {string} The shortened address (e.g., "0x1234...abcd"), or an empty string if the input is invalid.
 */
export function formatAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};


/**
 * Format a numeric balance into a fixed 4-decimal string.
 *
 * Example:
 * ```js
 * formatBalance("123.456789"); // "123.4568"
 * formatBalance(0.1);          // "0.1000"
 * formatBalance(null);         // "0.0000"
 * ```
 *
 * @param {string|number} balance - The balance value (can be a string or number).
 * @returns {string} The formatted balance with 4 decimal places.
 */
export function formatBalance(balance) {
  if (!balance) return "0.0000";
  return parseFloat(balance).toFixed(4);
};
