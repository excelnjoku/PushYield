# Testing Guide for PushYield

## Test Types

We have **two types of tests**:

### 1. Unit Tests (Local)
- **File**: `test/PushYieldVault.test.js`
- **Uses**: Mock contracts (doesn't need network connection)
- **Tests**: Basic functionality, access control, input validation
- **Run**: `npm run test:unit`

### 2. Fork Tests (Push Chain Testnet)
- **File**: `test/PushYieldVault.fork.test.js`
- **Uses**: Real deployed Uniswap V3 contracts on Push Chain
- **Tests**: Integration with actual pools, positions, WPC wrapping
- **Run**: `npm run test:fork`

---

## Running Unit Tests

```bash
# Run all tests (local)
npm test

# Run only unit tests
npm run test:unit
```

**What they test:**
- ✅ Contract deployment
- ✅ Admin functions (setRebalancer, setProtocolFee, setTreasury)
- ✅ Access control (onlyOwner, onlyRebalancer)
- ✅ Input validation
- ✅ View functions

**No network required** - runs on local Hardhat network.

---

## Running Fork Tests

Fork tests interact with **real deployed contracts** on Push Chain testnet.

### Prerequisites

1. **Testnet PC tokens** in your wallet
   - Get from Push Chain faucet
   - Needed for gas fees

2. **Configured .env file**
   ```bash
   PRIVATE_KEY=your_private_key
   TREASURY_ADDRESS=your_treasury_address
   ```

3. **Network connection** to Push Chain testnet
   - RPC: `https://evm.rpc-testnet-donut-node1.push.org/`

### Run Fork Tests

```bash
npm run test:fork
```

### What Fork Tests Do

#### ✅ Deployment Tests
- Deploy vault to real Push Chain testnet
- Verify integration with deployed Uniswap V3 contracts
- Check initial state

#### ✅ WPC Integration
- Wrap PC to WPC
- Approve vault to spend WPC
- Verify WPC contract interactions

#### ✅ Pool Interaction
- Read existing pool state (pETH/WPC)
- Query factory for pool addresses
- Check current tick, liquidity, prices

#### ✅ Position Manager
- Verify NFT position manager integration
- Read position metadata

#### ✅ Gas Estimation
- Estimate deployment costs
- Calculate operation costs

---

## Test Output Example

### Unit Tests
```
PushYieldVault
  Deployment
    ✓ Should set the correct position manager
    ✓ Should set the correct WPC address
    ✓ Should set the correct treasury
    ✓ Should initialize with correct token metadata
  Admin Functions
    ✓ Should allow owner to set rebalancer
    ✓ Should not allow non-owner to set rebalancer
    ...
```

### Fork Tests
```
📋 Test Configuration:
  Network: push_testnet
  Deployer: 0x...
  Deployer Balance: 5.234 PC

🚀 Deploying PushYieldVault...
  ✅ Vault deployed at: 0x...

💧 Testing WPC wrapping...
  WPC Balance Before: 0.0
  WPC Balance After: 1.0
  ✅ Approved 1000.0 WPC

🏊 Reading pETH/WPC pool...
  Token0: 0x2971824Db68229D087931155C2b8bB820B275809
  Token1: 0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9
  Fee: 500 (0.05%)
  Current Tick: 105971
```

---

## Understanding Fork Tests

### Why Fork Tests?

**Unit tests** verify your code logic, but **fork tests** verify:
- ✅ Your contract works with real Uniswap V3 deployment
- ✅ Pool interactions work correctly
- ✅ Token approvals and transfers succeed
- ✅ Gas costs are reasonable
- ✅ Network calls complete successfully

### What They Test Against

Real deployed contracts on Push Chain testnet:

| Contract | Address |
|----------|---------|
| Factory | `0x81b8Bca02580C7d6b636051FDb7baAC436bFb454` |
| Position Manager | `0xf9b3ac66aed14A2C7D9AA7696841aB6B27a6231e` |
| WPC | `0xE17DD2E0509f99E9ee9469Cf6634048Ec5a3ADe9` |
| pETH/WPC Pool | `0x012d5C099f8AE00009f40824317a18c3A342f622` |

---

## Common Issues

### ❌ "Insufficient funds"
**Problem**: Not enough PC in wallet for gas  
**Solution**: Get testnet tokens from Push Chain faucet

### ❌ "Network timeout"
**Problem**: Can't connect to Push Chain RPC  
**Solution**: Check internet connection, verify RPC URL in `hardhat.config.js`

### ❌ "Nonce too high"
**Problem**: Transaction nonce mismatch  
**Solution**: Reset Hardhat: `npx hardhat clean`

### ❌ "Contract not deployed"
**Problem**: Referenced contract doesn't exist  
**Solution**: Verify contract addresses in test file match deployed addresses

---

## Adding More Fork Tests

To test actual deposits/withdrawals, you need:

1. **Get test tokens**
   - Wrap PC to WPC: `wpc.deposit({ value: amount })`
   - Get pETH from testnet faucet or swap

2. **Approve vault**
   ```javascript
   await peth.approve(vaultAddress, amount);
   await wpc.approve(vaultAddress, amount);
   ```

3. **Deposit**
   ```javascript
   await vault.deposit(PETH, WPC, pethAmount, wpcAmount, 1);
   ```

4. **Verify position**
   ```javascript
   const position = await vault.getUserPosition(userAddress);
   expect(position.tokenId).to.be.gt(0);
   ```

---

## Best Practices

### Unit Tests (Local)
- ✅ Fast to run
- ✅ No network required
- ✅ Test edge cases
- ✅ Test error conditions
- ✅ Run before every commit

### Fork Tests (Testnet)
- ✅ Test real integration
- ✅ Verify gas costs
- ✅ Catch network issues
- ✅ Run before deployment
- ⚠️ Slower (network calls)
- ⚠️ Costs gas (testnet)

---

## Test Coverage Goals

| Component | Unit Tests | Fork Tests |
|-----------|-----------|-----------|
| Deployment | ✅ | ✅ |
| Admin Functions | ✅ | ⬜ |
| Deposit | ⬜ | ✅ |
| Withdraw | ⬜ | ✅ |
| Rebalancing | ⬜ | ✅ |
| Fee Collection | ⬜ | ✅ |
| WPC Integration | ⬜ | ✅ |
| Pool Interaction | ⬜ | ✅ |

---

## Running Both Test Suites

```bash
# Run everything
npm test

# Run unit tests only (fast)
npm run test:unit

# Run fork tests only (slow, needs network)
npm run test:fork

# Run with gas reporting
REPORT_GAS=true npm test

# Run with coverage
npm run coverage
```

---

## Next Steps

1. ✅ Run unit tests: `npm run test:unit`
2. ✅ Run fork tests: `npm run test:fork`
3. 🔄 Add deposit/withdraw fork tests (need test tokens)
4. 🔄 Add rebalancing fork tests
5. 🔄 Test fee collection
6. 🔄 Measure gas costs in production scenarios

---

## Tips

- **Start with unit tests** - they're fast and catch basic issues
- **Run fork tests before deployment** - catch integration issues early
- **Keep fork tests updated** - when contract addresses change
- **Monitor gas costs** - fork tests show real gas usage
- **Test edge cases locally** - unit tests are better for this

Happy testing! 🧪
