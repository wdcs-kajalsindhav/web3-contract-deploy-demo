const fs = require("fs");
const Web3 = require("web3");

const web3 = new Web3(
  "https://sepolia.infura.io/v3/294fd7bca7bb4deb9107f5216841aa10"
);
const privateKey =
  "PRIVATE_KEY";

// Load ABI and Bytecode
const abi = JSON.parse(fs.readFileSync("MyContract.abi", "utf8"));
const bytecode = fs.readFileSync("MyContract.bytecode", "utf8");

//Create Contract Object
const contract = new web3.eth.Contract(abi);

const deploy = async () => {
  //Get Accounts
  const account = web3.eth.accounts.privateKeyToAccount(privateKey);
  web3.eth.accounts.wallet.add(account);
  web3.eth.defaultAccount = account.address;
  const deployer = account.address;

  //Deploy the Contract
  const deployedContract = await contract.deploy({
    data: bytecode,
    arguments: ["Hello--!"],
  });
  const gas = await deployedContract.estimateGas();

  const result = await deployedContract.send({
    from: deployer,
    gas,
  });
  console.log("🚀 ~ deploy ~ result:", result)
};
deploy();