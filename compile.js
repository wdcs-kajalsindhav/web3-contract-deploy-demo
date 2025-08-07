const fs = require("fs");
const solc = require("solc");

// Read contract source
const source = fs.readFileSync("MyContract.sol", "utf8");

// Prepare input format for solc
const input = {
  language: "Solidity",
  sources: {
    "MyContract.sol": {
      content: source,
    },
  },
  settings: {
    outputSelection: {
      "*": {
        "*": ["*"],
      },
    },
  },
};

// Compile and extract ABI & Bytecode
const output = JSON.parse(solc.compile(JSON.stringify(input)));
const contract = output.contracts["MyContract.sol"]["MyContract"];

fs.writeFileSync("MyContract.abi", JSON.stringify(contract.abi, null, 2));
fs.writeFileSync("MyContract.bytecode", contract.evm.bytecode.object);

console.log("Compilation successful. ABI and bytecode saved.");
