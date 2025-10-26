# PushYield - Quick Start Guide

## 🚀 5-Minute Setup

### 1. Install Dependencies
```bash
cd /Users/mac/Desktop/CODE/pushchain-Uniswap-Amm/PushYield/contracts
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env`:
```bash
PRIVATE_KEY=your_private_key_here
TREASURY_ADDRESS=your_address_here
```

### 3. Compile Contracts
```bash
npm run compile
```

### 4. Run Tests
```bash
npm test
```

### 5. Deploy to Push Chain Testnet
```bash
npm run deploy:push
```

---

## 📁 Project Structure

```
contracts/
├── contracts/
│   ├── core/
│   │   └── PushYieldVault.sol       ← Main contract
│   ├── interfaces/                   ← All interfaces
│   └── libraries/                    ← Utilities
├── scripts/
│   └── deploy.js                     ← Deployment script
├── test/
│   └── PushYieldVault.test.js       ← Tests
├── .env.example                      ← Config template
├── hardhat.config.js                 ← Hardhat setup
└── README.md                         ← Full docs
```

---

## 🎯 Key Contracts

### PushYieldVault.sol
- Manages Uniswap V3 positions
- Three strategies: Conservative, Moderate, Aggressive
- Automated rebalancing
- Fee collection

### TickMath.sol
- Calculates optimal tick ranges
- Strategy-based range selection
- Rebalancing detection

### FeeCalculator.sol
- APY calculations
- Protocol fee splitting
- Share token math

---

## 📊 Strategies Explained

| Strategy | Range | Risk | Fees | Rebalancing |
|----------|-------|------|------|-------------|
| Conservative | ±20% | Low | Lower | Rare |
| Moderate | ±10% | Medium | Medium | Regular |
| Aggressive | ±5% | High | Higher | Frequent |

---

## 💻 Usage Example

```javascript
const { ethers } = require("hardhat");

async function main() {
  // Connect to vault
  const vault = await ethers.getContractAt(
    "PushYieldVault", 
    "DEPLOYED_VAULT_ADDRESS"
  );

  // Approve tokens
  const token0 = await ethers.getContractAt("IERC20", TOKEN0_ADDRESS);
  const token1 = await ethers.getContractAt("IERC20", TOKEN1_ADDRESS);
  
  await token0.approve(vault.address, amount0);
  await token1.approve(vault.address, amount1);

  // Deposit with moderate strategy
  await vault.deposit(
    TOKEN0_ADDRESS,
    TOKEN1_ADDRESS,
    amount0,
    amount1,
    1 // Strategy.MODERATE
  );

  // Check position
  const position = await vault.getUserPosition(userAddress);
  console.log("Position:", position);
}
```

---

## 🔧 Useful Commands

```bash
# Compile
npm run compile

# Test
npm test

# Deploy locally
npm run deploy:local

# Deploy to Push Chain
npm run deploy:push

# Verify contract
npm run verify

# Clean build
npx hardhat clean
```

---

## 🌐 Push Chain Connection

### Network Details
- **Name**: Push Chain Testnet
- **Chain ID**: 42101
- **RPC**: https://evm.rpc-testnet-donut-node1.push.org/
- **Explorer**: https://donut.push.network/

### Deployed Uniswap Contracts
- **Factory**: `0x81b8Bca02580C7d6b636051FDb7baAC436bFb454`
- **Position Manager**: `0xf9b3ac66aed14A2C7D9AA7696841aB6B27a6231e`
- **WPC**: `0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9`

---

## ✅ Pre-Deployment Checklist

- [ ] Installed all dependencies (`npm install`)
- [ ] Configured `.env` with private key
- [ ] Set treasury address in `.env`
- [ ] Compiled contracts successfully
- [ ] Tests pass
- [ ] Funded deployer wallet with testnet PC

---

## 🔒 Security Notes

1. **Never commit `.env` file**
2. **Use testnet first** - Don't deploy to mainnet without audit
3. **Keep private keys secure** - Use hardware wallet for production
4. **Set multisig as treasury** - For production deployments
5. **Test thoroughly** - All edge cases

---

## 📚 Next Steps

1. ✅ Deploy contracts (you are here)
2. 🔄 Build backend monitoring service
3. 🎨 Create frontend interface
4. 🧪 Test with real pools
5. 🔐 Security audit
6. 🚀 Mainnet launch

---

## 🆘 Troubleshooting

### Compilation Errors
```bash
# Clean and reinstall
rm -rf node_modules cache artifacts
npm install
npm run compile
```

### Deployment Fails
- Check RPC URL is correct
- Ensure wallet has PC for gas
- Verify network is Push Chain (chainId: 42101)

### Tests Fail
- Run `npx hardhat clean`
- Check OpenZeppelin version is 4.9.3
- Ensure Hardhat is up to date

---

## 📞 Support

- 📖 [Full Documentation](./README.md)
- 📋 [Implementation Details](./IMPLEMENTATION_SUMMARY.md)
- 🔍 [Push Chain Analysis](../PUSH_CHAIN_UNISWAP_V3_ANALYSIS.md)

---

**Ready to deploy?** Run `npm run deploy:push` and let's go! 🚀
