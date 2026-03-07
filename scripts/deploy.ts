/*================================= IMPORTS ============================*/
import { ethers } from 'ethers';
import fs from 'fs';

/*================================ PRIMITIVES ==========================*/
const provider = new ethers.JsonRpcProvider('https://rpc.dotone.network');
const wallet = new ethers.Wallet('554f0a4cf2e9def3c6307d26232fc1f402499348c6dc91184d449901744a2ed3', provider);

/*============================= FILES ================================*/
const myDotPostObj = JSON.parse(fs.readFileSync('D://zwitter-nft-smart-contracts/artifacts/contracts/MyDotPost.sol/MyDotPost.json', 'utf8'));

/*============================ DEPLOY ================================*/
const myDotFactory = new ethers.ContractFactory(myDotPostObj.abi, myDotPostObj.bytecode, wallet);
console.info(`=== Deploying ... ===`);
const deployTx = await myDotFactory.deploy(
    'MyDotPost',
    'DOT',
    wallet.address
);
await deployTx.waitForDeployment();
console.info(`Deployed at: ${deployTx.target}`);