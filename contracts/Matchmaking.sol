// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Matchmaking {
    event Liked(address indexed from, address indexed to);
    event Matched(address indexed a, address indexed b);

    mapping(address => mapping(address => bool)) public likes;

    function like(address to) external {
        require(to != msg.sender, "self");
        likes[msg.sender][to] = true;
        emit Liked(msg.sender, to);
        if (likes[to][msg.sender]) {
            emit Matched(msg.sender, to);
        }
    }
}
