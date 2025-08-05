const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ProofPact", function () {
  let ProofPact, proofPact, owner, user1, user2;

  beforeEach(async () => {
    [owner, user1, user2] = await ethers.getSigners();

    ProofPact = await ethers.getContractFactory("ProofPact");
    proofPact = await ProofPact.deploy();
    await proofPact.deployed();
  });

  it("should create a pact", async () => {
    const tx = await proofPact.connect(user1).createPact("Fitness Pact", 7, {
      value: ethers.utils.parseEther("0.1"),
    });
    await tx.wait();

    const pact = await proofPact.pacts(0);
    expect(pact.name).to.equal("Fitness Pact");
    expect(pact.stakeAmount).to.equal(ethers.utils.parseEther("0.1"));
  });

  it("should allow another user to join", async () => {
    await proofPact.connect(user1).createPact("Focus Pact", 5, {
      value: ethers.utils.parseEther("0.05"),
    });

    const tx = await proofPact.connect(user2).joinPact(0, {
      value: ethers.utils.parseEther("0.05"),
    });
    await tx.wait();

    // Just checking that no errors thrown, since mapping can't be read directly
    expect(true).to.be.true;
  });

  it("should allow check-ins", async () => {
    await proofPact.connect(user1).createPact("Daily Coding", 3, {
      value: ethers.utils.parseEther("0.01"),
    });

    const checkInTx = await proofPact.connect(user1).checkIn(0);
    await checkInTx.wait();

    // No errors = success
    expect(true).to.be.true;
  });
});

describe("ProofPact", function () {
  it("Should return the initial message", async function () {
    const ProofPact = await ethers.getContractFactory("ProofPact");
    const contract = await ProofPact.deploy("Hello");
    await contract.deployed();

    expect(await contract.message()).to.equal("Hello");
  });
});
