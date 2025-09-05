// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Payments {
    event Paid(address indexed from, address indexed to, uint256 amount, string reason);

    function pay(address to, string calldata reason) external payable {
        require(msg.value > 0, "no value");
        (bool ok, ) = payable(to).call{value: msg.value}("");
        require(ok, "transfer failed");
        emit Paid(msg.sender, to, msg.value, reason);
    }
}
