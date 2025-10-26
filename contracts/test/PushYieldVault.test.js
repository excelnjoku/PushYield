const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("PushYieldVault", function () {
    // Fixture to deploy the vault
    async function deployVaultFixture() {
        const [owner, treasury, user1, user2, rebalancer] = await ethers.getSigners();

        // Mock contracts (in production, these would be actual Uniswap contracts)
        const MockERC20 = await ethers.getContractFactory("MockERC20");
        const token0 = await MockERC20.deploy("Token A", "TKNA", 18);
        const token1 = await MockERC20.deploy("Token B", "TKNB", 18);

        const MockWPC = await ethers.getContractFactory("MockWPC");
        const wpc = await MockWPC.deploy();

        const MockPositionManager = await ethers.getContractFactory("MockPositionManager");
        const positionManager = await MockPositionManager.deploy();

        // Deploy vault
        const PushYieldVault = await ethers.getContractFactory("PushYieldVault");
        const vault = await PushYieldVault.deploy(
            await positionManager.getAddress(),
            await wpc.getAddress(),
            treasury.address
        );

        // Mint tokens to users
        await token0.mint(user1.address, ethers.parseEther("1000"));
        await token1.mint(user1.address, ethers.parseEther("1000"));
        await token0.mint(user2.address, ethers.parseEther("1000"));
        await token1.mint(user2.address, ethers.parseEther("1000"));

        return {
            vault,
            positionManager,
            token0,
            token1,
            wpc,
            owner,
            treasury,
            user1,
            user2,
            rebalancer,
        };
    }

    describe("Deployment", function () {
        it("Should set the correct position manager", async function () {
            const { vault, positionManager } = await loadFixture(deployVaultFixture);
            expect(await vault.positionManager()).to.equal(await positionManager.getAddress());
        });

        it("Should set the correct WPC address", async function () {
            const { vault, wpc } = await loadFixture(deployVaultFixture);
            expect(await vault.WPC()).to.equal(await wpc.getAddress());
        });

        it("Should set the correct treasury", async function () {
            const { vault, treasury } = await loadFixture(deployVaultFixture);
            expect(await vault.treasury()).to.equal(treasury.address);
        });

        it("Should initialize with correct token metadata", async function () {
            const { vault } = await loadFixture(deployVaultFixture);
            expect(await vault.name()).to.equal("PushYield Shares");
            expect(await vault.symbol()).to.equal("pyLP");
        });

        it("Should set protocol fee to 2%", async function () {
            const { vault } = await loadFixture(deployVaultFixture);
            expect(await vault.protocolFeeBPS()).to.equal(200);
        });
    });

    describe("Admin Functions", function () {
        it("Should allow owner to set rebalancer", async function () {
            const { vault, rebalancer, owner } = await loadFixture(deployVaultFixture);

            await vault.connect(owner).setRebalancer(rebalancer.address, true);
            expect(await vault.isRebalancer(rebalancer.address)).to.be.true;
        });

        it("Should not allow non-owner to set rebalancer", async function () {
            const { vault, rebalancer, user1 } = await loadFixture(deployVaultFixture);

            await expect(
                vault.connect(user1).setRebalancer(rebalancer.address, true)
            ).to.be.reverted;
        });

        it("Should allow owner to update protocol fee", async function () {
            const { vault, owner } = await loadFixture(deployVaultFixture);

            await vault.connect(owner).setProtocolFee(300);
            expect(await vault.protocolFeeBPS()).to.equal(300);
        });

        it("Should not allow protocol fee above 10%", async function () {
            const { vault, owner } = await loadFixture(deployVaultFixture);

            await expect(
                vault.connect(owner).setProtocolFee(1001)
            ).to.be.revertedWith("Fee too high");
        });

        it("Should allow owner to update treasury", async function () {
            const { vault, owner, user1 } = await loadFixture(deployVaultFixture);

            await vault.connect(owner).setTreasury(user1.address);
            expect(await vault.treasury()).to.equal(user1.address);
        });

        it("Should not allow zero address as treasury", async function () {
            const { vault, owner } = await loadFixture(deployVaultFixture);

            await expect(
                vault.connect(owner).setTreasury(ethers.ZeroAddress)
            ).to.be.revertedWith("Invalid treasury");
        });
    });

    // Note: The following tests would require mock implementations
    // of Uniswap V3 contracts. In a production environment, you would:
    // 1. Deploy mocks of NonfungiblePositionManager, UniswapV3Pool, etc.
    // 2. Test deposit/withdraw flows
    // 3. Test rebalancing logic
    // 4. Test fee collection
    // 5. Test edge cases and error conditions

    describe("Position Management (Integration)", function () {
        it("Should revert deposit with invalid amounts", async function () {
            const { vault, token0, token1, user1 } = await loadFixture(deployVaultFixture);

            await expect(
                vault.connect(user1).deposit(
                    await token0.getAddress(),
                    await token1.getAddress(),
                    0, // Invalid amount
                    ethers.parseEther("10"),
                    0 // Conservative strategy
                )
            ).to.be.revertedWith("Invalid amounts");
        });

        it("Should revert deposit with identical tokens", async function () {
            const { vault, token0, user1 } = await loadFixture(deployVaultFixture);

            await expect(
                vault.connect(user1).deposit(
                    await token0.getAddress(),
                    await token0.getAddress(), // Same token
                    ethers.parseEther("10"),
                    ethers.parseEther("10"),
                    0
                )
            ).to.be.revertedWith("Identical tokens");
        });

        it("Should revert withdraw with zero shares", async function () {
            const { vault, user1 } = await loadFixture(deployVaultFixture);

            await expect(
                vault.connect(user1).withdraw(0)
            ).to.be.revertedWith("Invalid shares");
        });
    });

    describe("View Functions", function () {
        it("Should return zero position for user without deposit", async function () {
            const { vault, user1 } = await loadFixture(deployVaultFixture);

            const position = await vault.getUserPosition(user1.address);
            expect(position.tokenId).to.equal(0);
        });

        it("Should return correct total positions count", async function () {
            const { vault } = await loadFixture(deployVaultFixture);

            expect(await vault.totalPositions()).to.equal(0);
        });
    });
});
