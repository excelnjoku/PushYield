/**
 * Helper Script: Get pETH Tokens
 * 
 * This script helps you acquire pETH tokens on Push Chain testnet
 * by swapping WPC → pETH through the Uniswap V3 pool.
 * 
 * Run: npx hardhat run scripts/get-peth.js --network push_testnet
 */

const { ethers } = require("hardhat");

const SWAP_ROUTER = "0x5D548bB9E305AAe0d6dc6e6fdc3ab419f6aC0037";
const WPC = "0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9";
const PETH = "0x2971824Db68229D087931155C2b8bB820B275809";
const POOL_FEE = 500; // 0.05%

async function main() {
    const [deployer] = await ethers.getSigners();

    console.log("\n💱 Getting pETH Tokens");
    console.log("=".repeat(60));
    console.log("Wallet:", deployer.address);

    // Get contracts
    const wpc = await ethers.getContractAt("IWPC", WPC);
    const peth = await ethers.getContractAt(
        ["function balanceOf(address) view returns (uint256)"],
        PETH
    );
    const swapRouter = await ethers.getContractAt("ISwapRouter", SWAP_ROUTER);

    // Check current balances
    const pcBalance = await ethers.provider.getBalance(deployer.address);
    const wpcBalance = await wpc.balanceOf(deployer.address);
    const pethBalance = await peth.balanceOf(deployer.address);

    console.log("\n📊 Current Balances:");
    console.log("  PC:", ethers.formatEther(pcBalance));
    console.log("  WPC:", ethers.formatEther(wpcBalance));
    console.log("  pETH:", ethers.formatEther(pethBalance));

    // Decide how much to swap
    let swapAmount;

    if (wpcBalance >= ethers.parseEther("100")) {
        swapAmount = ethers.parseEther("100");
        console.log("\n✅ You have sufficient WPC");
    } else if (pcBalance >= ethers.parseEther("0.2")) {
        console.log("\n💧 Wrapping PC → WPC first...");
        const wrapAmount = ethers.parseEther("0.1");
        const tx = await wpc.deposit({ value: wrapAmount });
        await tx.wait();
        console.log("  ✅ Wrapped", ethers.formatEther(wrapAmount), "PC to WPC");

        swapAmount = wrapAmount;
    } else {
        console.log("\n❌ Insufficient balance!");
        console.log("  You need at least 100 WPC or 0.2 PC");
        console.log("\n💡 Options:");
        console.log("  1. Get PC from faucet");
        console.log("  2. Transfer WPC to this address");
        return;
    }

    console.log(`\n💱 Swapping ${ethers.formatEther(swapAmount)} WPC → pETH...`);

    // Approve swap router
    console.log("  Approving WPC...");
    const approveTx = await wpc.approve(SWAP_ROUTER, swapAmount);
    await approveTx.wait();
    console.log("  ✅ Approved");

    // Execute swap
    const swapParams = {
        tokenIn: WPC,
        tokenOut: PETH,
        fee: POOL_FEE,
        recipient: deployer.address,
        deadline: Math.floor(Date.now() / 1000) + 300, // 5 minutes
        amountIn: swapAmount,
        amountOutMinimum: 0, // Accept any amount (not recommended for production!)
        sqrtPriceLimitX96: 0
    };

    console.log("  Executing swap...");
    const swapTx = await swapRouter.exactInputSingle(swapParams);
    const receipt = await swapTx.wait();
    console.log("  ✅ Swap complete! Gas:", receipt.gasUsed.toString());

    // Check new balances
    const newPethBalance = await peth.balanceOf(deployer.address);
    const newWpcBalance = await wpc.balanceOf(deployer.address);
    const pethReceived = newPethBalance - pethBalance;

    console.log("\n🎉 Success!");
    console.log("  pETH Received:", ethers.formatEther(pethReceived));
    console.log("\n📊 New Balances:");
    console.log("  WPC:", ethers.formatEther(newWpcBalance));
    console.log("  pETH:", ethers.formatEther(newPethBalance));

    console.log("\n✅ You can now run the yield strategy test!");
    console.log("  npx hardhat test test/YieldStrategy.integration.test.js --network push_testnet");
    console.log("=".repeat(60));
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
