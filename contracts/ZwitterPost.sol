// SPDX-License-Identifier: MIT
pragma solidity ^0.8.33; 

import { ERC721 } from '@openzeppelin/contracts/token/ERC721/ERC721.sol';
import { ERC721Burnable } from '@openzeppelin/contracts/token/ERC721/extensions/ERC721Burnable.sol';
import { Ownable } from '@openzeppelin/contracts/access/Ownable.sol';

contract ZwitterPost is 
            ERC721, 
            ERC721Burnable, 
            Ownable 
        {
    /*=========================== VARIABLE =================================*/
    uint256 private tokenId;

    /*========================== MAPPING ==================================*/
    mapping(uint256 => string) private mapURIOf;

    /*=========================== CONSTRUCTOR ==============================*/
    constructor(
        string memory _name, 
        string memory _symbol, 
        address _owner
        ) 
        ERC721(_name, _symbol) 
        Ownable(_owner){}

    /*========================== FUNCTION =================================*/

    // Mint safe
    function safeMint(address _to, string calldata _tokenURI) external onlyOwner {
        _safeMint(_to, tokenId);
        mapURIOf[tokenId] = _tokenURI;
        tokenId++;
    }

    // Burn safe
    function safeBurn(uint256 _tokenId) external {
        burn(_tokenId);
        delete mapURIOf[_tokenId];
    }

    // Get token URI
    function tokenURI(uint256 _tokenId) external view returns (string memory tokenURI_) {
        tokenURI_ = mapURIOf[_tokenId];
    }
}