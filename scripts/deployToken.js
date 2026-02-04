async function main() {
  const Token = await ethers.getContractFactory("TokenERC20");
  const initialSupply = ethers.parseEther("1000000");

  const token = await Token.deploy(initialSupply);
  await token.waitForDeployment();

  console.log("TokenERC20 deployed to:", await token.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
