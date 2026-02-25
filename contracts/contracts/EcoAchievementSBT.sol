// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract EcoAchievementSBT is ERC1155, Ownable {
    using Strings for uint256;

    // Mapping from account to a list of earned badge IDs
    mapping(address => uint256[]) private _earnedBadges;
    
    // Mapping from badge ID to its IPFS URI
    mapping(uint256 => string) private _badgeURIs;

    event BadgeEarned(address indexed account, uint256 indexed badgeId);

    constructor() ERC1155("") Ownable(msg.sender) {}

    /**
     * @dev Restrict transfers (Soulbound logic).
     * Only minting (from zero address) is allowed.
     */
    function _update(address from, address to, uint256[] memory ids, uint256[] memory values)
        internal
        virtual
        override
    {
        require(from == address(0), "EcoAchievementSBT: Transfer is entirely disabled (Soulbound)");
        super._update(from, to, ids, values);
    }

    /**
     * @dev Mint a badge for a user. Only callable by the owner (backend).
     */
    function awardBadge(address account, uint256 badgeId) external onlyOwner {
        require(balanceOf(account, badgeId) == 0, "EcoAchievementSBT: User already has this badge");
        
        _mint(account, badgeId, 1, "");
        _earnedBadges[account].push(badgeId);

        emit BadgeEarned(account, badgeId);
    }

    /**
     * @dev Set the URI for a specific badge ID.
     */
    function setBadgeURI(uint256 badgeId, string memory newuri) external onlyOwner {
        _badgeURIs[badgeId] = newuri;
    }

    /**
     * @dev Returns the custom URI for a badge.
     */
    function uri(uint256 badgeId) public view override returns (string memory) {
        return _badgeURIs[badgeId];
    }
    
    /**
     * @dev Helper to quickly get all badge IDs a user has earned.
     */
    function getEarnedBadges(address account) external view returns (uint256[] memory) {
        return _earnedBadges[account];
    }
}
