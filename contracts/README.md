# PushYield Smart Contracts

Automated yield optimization for Uniswap V3 positions on Push Chain.

## 📋 Overview

PushYield is a vault-based protocol that manages Uniswap V3 liquidity positions with automated rebalancing and fee compounding. It provides three strategy tiers:

- **Conservative**: ±20% price range, lower IL risk
- **Moderate**: ±10% price range, balanced risk/reward  
- **Aggressive**: ±5% price range, maximum fee generation

## 🏗️ Architecture

```
contracts/
├── core/
│   └── PushYieldVault.sol          # Main vault contract
├── interfaces/
│   ├── IPushYieldVault.sol         # Vault interface
│   ├── INonfungiblePositionManager.sol
│   ├── IUniswapV3Pool.sol
│   ├── ISwapRouter.sol
│   └── IWPC.sol
└── libraries/
    ├── TickMath.sol                 # Tick range calculations
    └── FeeCalculator.sol            # APY and fee calculations
```

## 🔑 Key Features

### User Functions
- **deposit()**: Create a new Uniswap V3 position with chosen strategy
- **withdraw()**: Remove liquidity and collect accumulated fees
- **getUserPosition()**: View position details
- **getAPY()**: Calculate current annual percentage yield

### Keeper Functions (Backend)
- **rebalance()**: Rebalance position to optimal tick range
- **collectFees()**: Collect and distribute trading fees

### Admin Functions
- **setRebalancer()**: Authorize keeper addresses
- **setProtocolFee()**: Adjust protocol fee (max 10%)
- **setTreasury()**: Update fee recipient

## 📦 Contract Addresses (Push Chain Testnet)

| Contract | Address |
|----------|---------|
| Factory | `0x81b8Bca02580C7d6b636051FDb7baAC436bFb454` |
| Position Manager | `0xf9b3ac66aed14A2C7D9AA7696841aB6B27a6231e` |
| Swap Router | `0x5D548bB9E305AAe0d6dc6e6fdc3ab419f6aC0037` |
| QuoterV2 | `0x83316275f7C2F79BC4E26f089333e88E89093037` |
| WPC | `0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9` |

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your private key and treasury address
```

### Configuration

Edit `.env`:
```bash
PRIVATE_KEY=your_private_key_here
TREASURY_ADDRESS=your_treasury_address_here
```

### Compile Contracts

```bash
npm run compile
```

### Run Tests

```bash
npm test
```

### Deploy to Push Chain Testnet

```bash
npm run deploy:push
```

## 📖 Usage Examples

### Depositing Liquidity

```javascript
const vault = await ethers.getContractAt("PushYieldVault", vaultAddress);

// Approve tokens
await token0.approve(vaultAddress, amount0);
await token1.approve(vaultAddress, amount1);

// Deposit with moderate strategy
const tx = await vault.deposit(
  token0Address,
  token1Address,
  amount0,
  amount1,
  1 // Strategy.MODERATE
);

await tx.wait();
```

### Withdrawing

```javascript
// Get user's share balance
const shares = await vault.balanceOf(userAddress);

// Withdraw 50% of position
const tx = await vault.withdraw(shares / 2n);
await tx.wait();
```

### Viewing Position

```javascript
const position = await vault.getUserPosition(userAddress);

console.log("Token ID:", position.tokenId);
console.log("Liquidity:", position.liquidity);
console.log("Tick Range:", position.tickLower, "-", position.tickUpper);
console.log("Strategy:", position.strategy); // 0=Conservative, 1=Moderate, 2=Aggressive
```

## 🔄 Rebalancing Logic

Positions are rebalanced when:
1. Current tick moves outside 80% of the position's range
2. At least 24 hours have passed since last rebalance
3. Keeper calls `rebalance(userAddress)`

### Rebalancing Process
1. Collect accumulated fees
2. Remove all liquidity from old position
3. Calculate new optimal tick range based on strategy
4. Create new position with collected tokens
5. Update position metadata

## 💰 Fee Structure

- **Protocol Fee**: 2% of trading fees (configurable, max 10%)
- **Uniswap V3 Pool Fee**: 0.05% (500 basis points) - most common on Push Chain
- **No deposit/withdrawal fees**

## 🔒 Security Features

- **ReentrancyGuard**: Prevents reentrancy attacks
- **Ownable**: Restricted admin functions
- **Authorized Rebalancers**: Only approved addresses can rebalance
- **Slippage Protection**: 5% max slippage on liquidity operations
- **Deadline Protection**: All Uniswap interactions have 5-minute deadlines

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with gas reporting
REPORT_GAS=true npm test

# Run with coverage
npm run coverage
```

## 🌐 Network Configuration

### Push Chain Testnet
- **Chain ID**: 42101
- **RPC**: `https://evm.rpc-testnet-donut-node1.push.org/`
- **Explorer**: `https://donut.push.network/`
- **Native Token**: PC (Push Coin)
- **Wrapped Token**: WPC (Wrapped PC)

### Add to MetaMask
```
Network Name: Push Chain Testnet
RPC URL: https://evm.rpc-testnet-donut-node1.push.org/
Chain ID: 42101
Currency Symbol: PC
Block Explorer: https://donut.push.network/
```

## 📊 Strategy Parameters

| Strategy | Price Range | Tick Range | Rebalance Frequency | Risk Level |
|----------|-------------|------------|---------------------|------------|
| Conservative | ±20% | ±1800 ticks | Low | Low IL, Lower Fees |
| Moderate | ±10% | ±900 ticks | Medium | Balanced |
| Aggressive | ±5% | ±450 ticks | High | High IL, Higher Fees |

## 🛠️ Development

### Project Structure
```
contracts/
├── contracts/           # Solidity contracts
├── scripts/            # Deployment scripts
├── test/               # Test files
├── deployments/        # Deployment artifacts
└── hardhat.config.js   # Hardhat configuration
```

### Useful Commands
```bash
npm run compile         # Compile contracts
npm run test           # Run tests
npm run deploy:local   # Deploy to local Hardhat network
npm run deploy:push    # Deploy to Push Chain testnet
npm run verify         # Verify contract on explorer
```

## 🔗 Related Repositories

- [Push Swap](../push-swap/) - Uniswap V3 fork deployment
- [Push Chain Docs](https://docs.push.org/)

## 📄 License

MIT

## 🙏 Acknowledgments

- Uniswap V3 Protocol
- Push Chain Team
- OpenZeppelin Contracts

## ⚠️ Disclaimer

This is experimental software. Use at your own risk. Always audit smart contracts before deploying to production.

