"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Web3Service = void 0;
const common_1 = require("@nestjs/common");
const ethers_1 = require("ethers");
const users_service_1 = require("../users/users.service");
let Web3Service = class Web3Service {
    usersService;
    provider;
    registryAddress = "0xYourDeployedRegistryContractAddress";
    constructor(usersService) {
        this.usersService = usersService;
        this.provider = new ethers_1.JsonRpcProvider(process.env.RPC_URL || 'https://rpc-amoy.polygon.technology/');
    }
    async verifyOffset(userId, verifyDto) {
        const user = await this.usersService.findById(userId);
        if (!user || !user.walletAddress) {
            throw new common_1.BadRequestException("User has no linked wallet.");
        }
        let receipt = null;
        try {
            receipt = await this.provider.getTransactionReceipt(verifyDto.transactionHash);
        }
        catch (e) {
            throw new common_1.BadRequestException("Failed to fetch transaction from blockchain.");
        }
        if (!receipt) {
            throw new common_1.BadRequestException("Transaction not yet mined or invalid hash.");
        }
        if (receipt.status !== 1) {
            throw new common_1.BadRequestException("Transaction reverted on-chain.");
        }
        if (receipt?.to?.toLowerCase() !== this.registryAddress.toLowerCase() && this.registryAddress !== "0xYourDeployedRegistryContractAddress") {
        }
        const amountOffset = 50;
        user.totalOffsets += amountOffset;
        user.totalEmissions = Math.max(0, user.totalEmissions - amountOffset);
        await user.save();
        return {
            success: true,
            amountOffset,
            newNetEmissions: user.totalEmissions
        };
    }
};
exports.Web3Service = Web3Service;
exports.Web3Service = Web3Service = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], Web3Service);
//# sourceMappingURL=web3.service.js.map