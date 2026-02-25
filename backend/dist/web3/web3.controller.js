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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Web3Controller = void 0;
const common_1 = require("@nestjs/common");
const web3_service_1 = require("./web3.service");
const web3_dto_1 = require("./dto/web3.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let Web3Controller = class Web3Controller {
    web3Service;
    constructor(web3Service) {
        this.web3Service = web3Service;
    }
    async verifyOffset(req, verifyDto) {
        return this.web3Service.verifyOffset(req.user.userId, verifyDto);
    }
};
exports.Web3Controller = Web3Controller;
__decorate([
    (0, common_1.Post)('verify-offset'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, web3_dto_1.VerifyOffsetDto]),
    __metadata("design:returntype", Promise)
], Web3Controller.prototype, "verifyOffset", null);
exports.Web3Controller = Web3Controller = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('api/v1/web3'),
    __metadata("design:paramtypes", [web3_service_1.Web3Service])
], Web3Controller);
//# sourceMappingURL=web3.controller.js.map