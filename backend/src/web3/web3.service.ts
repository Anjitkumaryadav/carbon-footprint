import { Injectable, BadRequestException } from '@nestjs/common';
import { VerifyOffsetDto } from './dto/web3.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class Web3Service {
    constructor(private usersService: UsersService) { }

    async verifyOffset(userId: string, verifyDto: VerifyOffsetDto) {
        const user = await this.usersService.findById(userId);
        if (!user || !user.walletAddress) {
            throw new BadRequestException("User has no linked wallet.");
        }

        // Mock verification - in a real app this would call the blockchain
        // Mock value decoded from contract logs (e.g., 50 kg CO2)
        const amountOffset = 50;

        // Apply offset to User Total
        user.totalOffsets += amountOffset;
        // Net Emissions logic - Offsets don't erase the ledger, they balance the total.
        user.totalEmissions = Math.max(0, user.totalEmissions - amountOffset);
        await user.save();

        return {
            success: true,
            amountOffset,
            newNetEmissions: user.totalEmissions
        };
    }
}
