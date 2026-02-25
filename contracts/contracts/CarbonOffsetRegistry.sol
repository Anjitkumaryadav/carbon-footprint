// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract CarbonOffsetRegistry is Ownable {
    struct OffsetRecord {
        uint256 timestamp;
        uint256 amount;
        string projectId;
    }

    mapping(address => uint256) public totalOffsetsRetrieved;
    mapping(address => OffsetRecord[]) public userOffsets;

    event OffsetRecorded(address indexed user, uint256 amount, string projectId, uint256 timestamp);

    constructor() Ownable(msg.sender) {}

    function recordOffset(address user, uint256 amount, string memory projectId) external onlyOwner {
        require(amount > 0, "Amount must be greater than zero");

        OffsetRecord memory newRecord = OffsetRecord({
            timestamp: block.timestamp,
            amount: amount,
            projectId: projectId
        });

        userOffsets[user].push(newRecord);
        totalOffsetsRetrieved[user] += amount;

        emit OffsetRecorded(user, amount, projectId, block.timestamp);
    }

    function getUserOffsets(address user) external view returns (OffsetRecord[] memory) {
        return userOffsets[user];
    }
}
