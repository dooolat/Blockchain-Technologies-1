async function main() {
  const Vulnerable = await ethers.getContractFactory("Vulnerable");

  const vulnerable = await Vulnerable.deploy();
  await vulnerable.waitForDeployment();

  console.log("Vulnerable contract deployed to:", await vulnerable.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
