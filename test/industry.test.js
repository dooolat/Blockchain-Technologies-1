const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("IndustryUseCase (Voting)", function () {
  let industry, owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();

    const Industry = await ethers.getContractFactory("IndustryUseCase");
    industry = await Industry.deploy();
    await industry.waitForDeployment();
  });

  it("should add candidates and vote", async function () {
    await industry.addCandidate("Alice");
    await industry.addCandidate("Bob");

    await industry.vote(0);

    const candidate = await industry.candidates(0);
    expect(candidate.votes).to.equal(1);
  });
});
