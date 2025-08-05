// client/src/proofPact.js
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./constant";

let provider;
let signer;
let contract;

export const connectWallet = async () => {
  if (window.ethereum) {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
   return await signer.getAddress(); 
  } else {
    alert("Please install MetaMask.");
  }
};

export const getMessage = async () => {
  if (!contract) return;
  const message = await contract.message();
  console.log("Fetched message from contract:", message);
  return message;
};


export const setMessage = async (newMessage) => {
  if (!contract) return;
  const tx = await contract.setMessage(newMessage);
  await tx.wait(); // ⬅️ This ensures confirmation
};

export const getAllMessages = async () => {
  if (!contract) return [];
  return await contract.getAllMessages();
};


export const getContract = () => contract;
