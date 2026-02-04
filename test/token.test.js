const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenERC20", function () {
  let token, owner, user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("TokenERC20");
    token = await Token.deploy(ethers.parseEther("1000"));
    await token.waitForDeployment();
  });

  it("should mint initial supply to owner", async function () {
    const balance = await token.balanceOf(owner.address);
    expect(balance).to.equal(ethers.parseEther("1000"));
  });

  it("should transfer tokens", async function () {
    await token.transfer(user.address, ethers.parseEther("100"));

    const userBalance = await token.balanceOf(user.address);
    expect(userBalance).to.equal(ethers.parseEther("100"));
  });

  it("should allow owner to mint", async function () {
    await token.mint(user.address, ethers.parseEther("50"));
    const userBalance = await token.balanceOf(user.address);
    expect(userBalance).to.equal(ethers.parseEther("50"));
  });
});
