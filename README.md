# MyDotPost — ERC-721 NFT Contract

An ERC-721 NFT contract deployed on the **DotOne** network that represents posts as on-chain tokens. Each minted token carries a URI pointing to the post's content, and tokens can be burned by their holder to permanently remove them.

---

## Table of Contents

- [Overview](#overview)
- [Contract](#contract)
- [Deployed Address](#deployed-address)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
  - [Deploy](#deploy)
- [Contract Reference](#contract-reference)
  - [Constructor](#constructor)
  - [Storage](#storage)
  - [Functions](#functions)
- [Security](#security)
- [License](#license)

---

## Overview

MyDotPost mints ERC-721 tokens where each token represents a post. The contract owner controls minting and assigns a URI to each token at mint time. Any token holder can burn their own token, which also cleans up the associated URI from storage.

Token IDs are assigned sequentially starting from `0`, auto-incrementing with each mint.

---

## Contract

| Contract | File | Purpose |
|---|---|---|
| `MyDotPost` | `contracts/MyDotPost.sol` | ERC-721 NFT — mints and burns post tokens |

**Inherits:** `ERC721`, `ERC721Burnable`, `Ownable` (OpenZeppelin)

---

## Deployed Address

### DotOne Network

| Contract | Address |
|---|---|
| **MyDotPost** | `0x0C35c08B0723D914A1176CA440CF5855dF06Cb2a` |

**Deployed with:**
- Name: `MyDotPost`
- Symbol: `DFT`

**RPC Endpoint:** `https://rpc.dotone.network`

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [ethers.js](https://docs.ethers.org/) v6
- A funded wallet on the DotOne network

---

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <repo-name>

# Install dependencies
npm install
```

---

## Configuration

Create a `.env` file in the project root:

```env
PRIVATE_KEY=your_private_key_here
```

> **Never commit your `.env` file.** Make sure `.env` is listed in `.gitignore`.

---

## Usage

### Deploy

Compiles and deploys a fresh `MyDotPost` contract to the DotOne network.

```bash
npx ts-node scripts/deploy.ts
```

The script will:
1. Connect to `https://rpc.dotone.network` using the wallet from `PRIVATE_KEY`
2. Load the compiled ABI and bytecode from `artifacts/contracts/MyDotPost.sol/MyDotPost.json`
3. Deploy with name `MyDotPost`, symbol `DFT`, and the deployer wallet as the initial owner
4. Print the deployed contract address to the console

> Make sure the contract is compiled before running (`npx hardhat compile`), so the artifact JSON exists.

---

## Contract Reference

### Constructor

```solidity
constructor(string memory _name, string memory _symbol, address _owner)
```

| Parameter | Description |
|---|---|
| `_name` | ERC-721 token name (e.g. `"MyDotPost"`) |
| `_symbol` | ERC-721 token symbol (e.g. `"DFT"`) |
| `_owner` | Address that will own the contract and have minting rights |

---

### Storage

```solidity
uint256 private tokenId;
// Auto-incrementing counter; assigned to each new token, then incremented

mapping(uint256 => string) private mapURIOf;
// tokenId → URI string for that token's content
```

---

### Functions

| Function | Access | Description |
|---|---|---|
| `safeMint(address _to, string calldata _tokenURI)` | `onlyOwner` | Mints a new token to `_to`, stores its URI, and increments the token ID counter |
| `safeBurn(uint256 _tokenId)` | Token holder or approved | Burns the token and deletes its URI from storage |
| `tokenURI(uint256 _tokenId)` | `external view` | Returns the URI associated with a given token ID |

#### `safeMint`

```solidity
function safeMint(address _to, string calldata _tokenURI) external onlyOwner
```

Mints the next available token to `_to` and records `_tokenURI` in `mapURIOf`. Uses OpenZeppelin's `_safeMint`, which checks that the recipient can handle ERC-721 tokens if it is a contract. Token IDs start at `0` and increment by 1 on every mint.

#### `safeBurn`

```solidity
function safeBurn(uint256 _tokenId) external
```

Calls the inherited `ERC721Burnable.burn()` (which enforces ownership or approval) and then deletes the token's URI entry from `mapURIOf`, keeping storage clean.

#### `tokenURI`

```solidity
function tokenURI(uint256 _tokenId) external view returns (string memory tokenURI_)
```

Returns the URI string stored for `_tokenId`. Returns an empty string if the token does not exist or has been burned.

---

## Security

- **Minting is owner-only** — only the address set as `_owner` at deploy time can call `safeMint`.
- **Burning is permission-checked** — `safeBurn` delegates to OpenZeppelin's `burn()`, which requires the caller to be the token owner or an approved operator.
- **URI cleanup on burn** — `mapURIOf` entries are explicitly deleted on burn to avoid leaving stale storage behind.
- **Private key management** — the deployer key is read from environment variables and must never be committed to version control.

---

## License

MIT — see [`SPDX-License-Identifier: MIT`](https://opensource.org/licenses/MIT) at the top of the contract file.
