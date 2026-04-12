/*================================= IMPORTS ============================*/
import { ethers } from 'ethers';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

/*================================ PRIMITIVES ==========================*/
const provider = new ethers.JsonRpcProvider('https://rpc.dotone.network');
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

/*============================= FILES ================================*/
const myDotPostObj = JSON.parse(fs.readFileSync('artifacts/contracts/MyDotPost.sol/MyDotPost.json', 'utf8'));

/*============================ DEPLOY ================================*/
const myDotFactory = new ethers.ContractFactory(myDotPostObj.abi, myDotPostObj.bytecode, wallet);
console.info(`=== Deploying ... ===`);
const deployTx = await myDotFactory.deploy(
    'MyDotPost',
    'DFT',
    wallet.address
);
await deployTx.waitForDeployment();
console.info(`Deployed at: ${deployTx.target}`);