const hre = require("hardhat");

async function main() {
  // Load the contract
  const ProofPact = await hre.ethers.getContractFactory("ProofPact");

  // Deploy it — pass constructor args if your contract has any
  const proofPact = await ProofPact.deploy("Hello, ProofPact!");

  // Wait for it to be deployed
  await proofPact.waitForDeployment();

  // Print the contract address
  console.log(`ProofPact deployed to: ${proofPact.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
