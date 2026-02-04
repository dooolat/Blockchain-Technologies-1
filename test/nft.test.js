const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NFT721", function () {
  let nft, owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();

    const NFT = await ethers.getContractFactory("NFT721");
    nft = await NFT.deploy();
    await nft.waitForDeployment();
  });

  it("should mint NFT and assign ownership", async function () {
    await nft.mint(owner.address, "ipfs://test-nft");

    const balance = await nft.balanceOf(owner.address);
    expect(balance).to.equal(1);

    const tokenId = await nft.tokenOfOwnerByIndex(owner.address, 0);
    const uri = await nft.tokenURI(tokenId);

    expect(uri).to.equal("ipfs://test-nft");
  });
});
