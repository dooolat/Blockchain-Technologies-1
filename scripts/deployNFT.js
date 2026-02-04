async function main() {
  const NFT = await ethers.getContractFactory("NFT721");

  const nft = await NFT.deploy();
  await nft.waitForDeployment();

  console.log("NFT721 deployed to:", await nft.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
