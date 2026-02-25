import { VerifyOffsetDto } from './dto/web3.dto';
import { UsersService } from '../users/users.service';
export declare class Web3Service {
    private usersService;
    private provider;
    private registryAddress;
    constructor(usersService: UsersService);
    verifyOffset(userId: string, verifyDto: VerifyOffsetDto): Promise<{
        success: boolean;
        amountOffset: number;
        newNetEmissions: number;
    }>;
}
