require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

// Default private key for local testing (DO NOT USE IN PRODUCTION)
const DEFAULT_PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    compilers: [
      {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
          viaIR: true,
        },
      },
      {
        version: "0.7.6",
        settings: {
          optimizer: {
            enabled: true,
            runs: 800,
          },
        },
      },
    ],
  },
  networks: {
    hardhat: {
      allowUnlimitedContractSize: true,
      chainId: 31337,
    },
    push_testnet: {
      url: "https://evm.rpc-testnet-donut-node1.push.org/",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [DEFAULT_PRIVATE_KEY],
      chainId: 42101,
      gasPrice: "auto",
      gas: "auto",
      timeout: 120000,
    },
  },
  etherscan: {
    apiKey: {
      push_testnet: "blockscout",
    },
    customChains: [
      {
        network: "push_testnet",
        chainId: 42101,
        urls: {
          apiURL: "https://donut.push.network/api/v2/verifyContract",
          browserURL: "https://donut.push.network/",
        },
      },
    ],
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
};
