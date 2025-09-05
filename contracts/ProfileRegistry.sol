// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ProfileRegistry {
    mapping(address => bytes32) public profileHash; // user => IPFS/metadata hash

    event ProfileRegistered(address indexed user, bytes32 hash);

    function register(bytes32 hash) external {
        profileHash[msg.sender] = hash;
        emit ProfileRegistered(msg.sender, hash);
    }
}
