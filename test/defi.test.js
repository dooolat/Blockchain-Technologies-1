const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("LendingPool", function () {
  let token, pool, owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("TokenERC20");
    token = await Token.deploy(ethers.parseEther("1000"));
    await token.waitForDeployment();

    const Pool = await ethers.getContractFactory("LendingPool");
    pool = await Pool.deploy(await token.getAddress());
    await pool.waitForDeployment();

    await token.approve(await pool.getAddress(), ethers.parseEther("500"));
  });

  it("should deposit tokens", async function () {
    await pool.deposit(ethers.parseEther("200"));

    const deposited = await pool.deposits(owner.address);
    expect(deposited).to.equal(ethers.parseEther("200"));
  });

  it("should withdraw tokens", async function () {
    await pool.deposit(ethers.parseEther("200"));
    await pool.withdraw(ethers.parseEther("100"));

    const deposited = await pool.deposits(owner.address);
    expect(deposited).to.equal(ethers.parseEther("100"));
  });
});
