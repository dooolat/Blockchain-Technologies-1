const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Security Test (Reentrancy)", function () {
  let vulnerable, fixed, attack, owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();

    const Vulnerable = await ethers.getContractFactory("Vulnerable");
    vulnerable = await Vulnerable.deploy();
    await vulnerable.waitForDeployment();

    const Fixed = await ethers.getContractFactory("Fixed");
    fixed = await Fixed.deploy();
    await fixed.waitForDeployment();

    const Attack = await ethers.getContractFactory("Attack");
    attack = await Attack.deploy(await vulnerable.getAddress());
    await attack.waitForDeployment();
  });

  it("should be exploitable (vulnerable)", async function () {
    await vulnerable.deposit({ value: ethers.parseEther("5") });

    await attack.attack({ value: ethers.parseEther("1") });

    const balance = await ethers.provider.getBalance(
      await vulnerable.getAddress()
    );

    expect(balance).to.equal(0);
  });

  it("should prevent reentrancy (fixed)", async function () {
    await fixed.deposit({ value: ethers.parseEther("5") });

    await expect(
      fixed.withdraw()
    ).to.not.be.reverted;
  });
});
