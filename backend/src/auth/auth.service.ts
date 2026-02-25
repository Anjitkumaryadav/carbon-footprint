import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto, LoginDto, Web3LinkDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { verifyMessage } from 'ethers';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findByEmail(email);
        if (user && user.password) {
            const isMatch = await bcrypt.compare(pass, user.password);
            if (isMatch) {
                return user; // Omit password in next layer
            }
        }
        return null;
    }

    async login(user: any) {
        const payload = { sub: user._id, email: user.email, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                walletAddress: user.walletAddress
            }
        };
    }

    async register(registerDto: RegisterDto) {
        const existing = await this.usersService.findByEmail(registerDto.email);
        if (existing) {
            throw new BadRequestException("User already exists");
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(registerDto.password, salt);

        const user = await this.usersService.create({
            email: registerDto.email,
            password: hashedPassword,
            name: registerDto.name,
        });

        return this.login(user);
    }

    async web3Link(userId: string, web3Dto: Web3LinkDto) {
        const { walletAddress, signature } = web3Dto;

        // 1. Recover the signer address from the signature
        const message = "Link this wallet to Carbon Tracker.";
        let recoveredAddress;
        try {
            recoveredAddress = verifyMessage(message, signature);
        } catch (e) {
            throw new UnauthorizedException("Invalid signature processing.");
        }

        // 2. Exact match check
        if (recoveredAddress.toLowerCase() !== walletAddress.toLowerCase()) {
            throw new UnauthorizedException("Signature does not match provided wallet.");
        }

        // 3. Attempt update
        const updatedUser = await this.usersService.updateWallet(userId, walletAddress);

        if (!updatedUser) throw new BadRequestException("Failed to update wallet or wallet is already linked to another account.");

        return { success: true, walletAddress };
    }
}
