// scripts/interact.js
const { ethers } = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  // Attach to deployed contract
  const ProofPact = await ethers.getContractFactory("ProofPact");
  const contract = await ProofPact.attach(contractAddress);

  // Read initial message
  let currentMessage = await contract.message();
  console.log("Current message:", currentMessage);

  // Update message
  const tx = await contract.setMessage("Hello from script!");
  await tx.wait();

  // Read updated message
  const updatedMessage = await contract.message();
  console.log("Updated message:", updatedMessage);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
