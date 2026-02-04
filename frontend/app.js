let provider, signer, account;
let tokenContract, nftContract;
let contracts;

async function loadContracts() {
  const response = await fetch("./contracts.json");
  contracts = await response.json();
}

document.getElementById("connectBtn").onclick = async () => {
  if (!window.ethereum) {
    alert("MetaMask not found");
    return;
  }

  await loadContracts();

  provider = new ethers.BrowserProvider(window.ethereum);
  signer = await provider.getSigner();
  account = await signer.getAddress();

  document.getElementById("account").innerText = account;

  tokenContract = new ethers.Contract(
    contracts.ERC20.address,
    contracts.ERC20.abi,
    signer
  );

nftContract = new ethers.Contract(
  contracts.ERC721.address,
  contracts.ERC721.abi,
  signer 
);

  loadBalance();
};

async function loadBalance() {
  const decimals = await tokenContract.decimals();
  const balance = await tokenContract.balanceOf(account);

  document.getElementById("balance").innerText =
    ethers.formatUnits(balance, decimals);
}


document.getElementById("transferBtn").onclick = async () => {
  const to = document.getElementById("to").value;
  const amount = document.getElementById("amount").value;

const tx = await tokenContract.transfer(
  to,
  ethers.parseEther(amount)
);


  document.getElementById("txStatus").innerText = "Tx: " + tx.hash;
  await tx.wait();

  document.getElementById("txStatus").innerText = "Transfer completed";
  loadBalance();
};

document.getElementById("loadNFTs").onclick = async () => {
  if (!nftContract || !account) return;

  const count = Number(await nftContract.balanceOf(account));
  const list = document.getElementById("nftList");
  list.innerHTML = "";

  if (count === 0) {
    list.innerHTML = "<li>No NFTs found</li>";
    return;
  }


  for (let tokenId = 1; tokenId <= count; tokenId++) {
    try {
      const uri = await nftContract.tokenURI(tokenId);
      const li = document.createElement("li");
      li.innerText = `NFT #${tokenId} → ${uri}`;
      list.appendChild(li);
    } catch (e) {
    }
  }
};
