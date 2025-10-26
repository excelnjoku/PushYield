const hre = require("hardhat");
require("dotenv").config();

async function main() {
    console.log("🚀 Deploying PushYield Vault to Push Chain...\n");

    // Contract addresses from Push Chain deployment
    const FACTORY = process.env.FACTORY_ADDRESS || "0x81b8Bca02580C7d6b636051FDb7baAC436bFb454";
    const POSITION_MANAGER = process.env.POSITION_MANAGER_ADDRESS || "0xf9b3ac66aed14A2C7D9AA7696841aB6B27a6231e";
    const WPC = process.env.WPC_ADDRESS || "0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9";
    const TREASURY = process.env.TREASURY_ADDRESS;

    // Validate inputs
    if (!TREASURY) {
        throw new Error("TREASURY_ADDRESS not set in .env file");
    }

    console.log("📋 Deployment Configuration:");
    console.log("  Network:", hre.network.name);
    console.log("  Factory:", FACTORY);
    console.log("  Position Manager:", POSITION_MANAGER);
    console.log("  WPC Token:", WPC);
    console.log("  Treasury:", TREASURY);
    console.log("");

    // Get deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log("👤 Deployer:", deployer.address);

    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("💰 Balance:", hre.ethers.formatEther(balance), "PC\n");

    // Deploy PushYieldVault
    console.log("📦 Deploying PushYieldVault...");
    const PushYieldVault = await hre.ethers.getContractFactory("PushYieldVault");
    const vault = await PushYieldVault.deploy(
        POSITION_MANAGER,
        FACTORY,
        WPC,
        TREASURY
    );

    await vault.waitForDeployment();
    const vaultAddress = await vault.getAddress();

    console.log("✅ PushYieldVault deployed to:", vaultAddress);
    console.log("");

    // Set deployer as initial rebalancer
    console.log("🔧 Configuring vault...");
    const tx = await vault.setRebalancer(deployer.address, true);
    await tx.wait();
    console.log("✅ Deployer set as authorized rebalancer");
    console.log("");

    // Display deployment summary
    console.log("=".repeat(60));
    console.log("📊 DEPLOYMENT SUMMARY");
    console.log("=".repeat(60));
    console.log("Vault Address:         ", vaultAddress);
    console.log("Share Token Name:      ", "PushYield Shares");
    console.log("Share Token Symbol:    ", "pyLP");
    console.log("Protocol Fee:          ", "2.00%");
    console.log("Min Rebalance Interval:", "24 hours");
    console.log("=".repeat(60));
    console.log("");

    // Save deployment info
    const deploymentInfo = {
        network: hre.network.name,
        chainId: hre.network.config.chainId,
        contracts: {
            PushYieldVault: vaultAddress,
            Factory: FACTORY,
            PositionManager: POSITION_MANAGER,
            WPC: WPC,
        },
        treasury: TREASURY,
        deployer: deployer.address,
        timestamp: new Date().toISOString(),
    };

    const fs = require("fs");
    const path = require("path");
    const deploymentPath = path.join(__dirname, "../deployments");

    if (!fs.existsSync(deploymentPath)) {
        fs.mkdirSync(deploymentPath, { recursive: true });
    }

    const filename = `${hre.network.name}-${Date.now()}.json`;
    fs.writeFileSync(
        path.join(deploymentPath, filename),
        JSON.stringify(deploymentInfo, null, 2)
    );

    console.log("💾 Deployment info saved to:", `deployments/${filename}`);
    console.log("");

    // Verification instructions
    if (hre.network.name === "push_testnet") {
        console.log("🔍 To verify the contract, run:");
        console.log(`npx hardhat verify --network push_testnet ${vaultAddress} "${POSITION_MANAGER}" "${FACTORY}" "${WPC}" "${TREASURY}"`);
        console.log("");
    }

    console.log("✨ Deployment complete!");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
