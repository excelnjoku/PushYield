const { ethers } = require("hardhat");

const SWAP_ROUTER = "0x5D548bB9E305AAe0d6dc6e6fdc3ab419f6aC0037";
const WPC = "0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9";
const PETH = "0x2971824Db68229D087931155C2b8bB820B275809";
const POOL_FEE = 500;

async function main() {
    const [deployer] = await ethers.getSigners();

    console.log("\n💱 Swapping WPC → pETH for Testing");
    console.log("Wallet:", deployer.address);

    const wpc = await ethers.getContractAt("IWPC", WPC);
    const peth = await ethers.getContractAt(
        ["function balanceOf(address) view returns (uint256)"],
        PETH
    );
    const swapRouter = await ethers.getContractAt("ISwapRouter", SWAP_ROUTER);

    // Check balance
    const wpcBal = await wpc.balanceOf(deployer.address);
    console.log("WPC Balance:", ethers.formatEther(wpcBal));

    // Swap 2 WPC for pETH
    const swapAmount = ethers.parseEther("2");

    console.log("\nSwapping 2 WPC → pETH...");
    await wpc.approve(SWAP_ROUTER, swapAmount);

    const tx = await swapRouter.exactInputSingle({
        tokenIn: WPC,
        tokenOut: PETH,
        fee: POOL_FEE,
        recipient: deployer.address,
        deadline: Math.floor(Date.now() / 1000) + 300,
        amountIn: swapAmount,
        amountOutMinimum: 0,
        sqrtPriceLimitX96: 0
    });

    await tx.wait();

    const pethBalance = await peth.balanceOf(deployer.address);
    console.log("✅ Swap complete!");
    console.log("pETH Balance:", ethers.formatEther(pethBalance));
}

main().catch(console.error);
