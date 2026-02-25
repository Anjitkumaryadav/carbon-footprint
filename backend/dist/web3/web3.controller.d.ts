import { Web3Service } from './web3.service';
import { VerifyOffsetDto } from './dto/web3.dto';
export declare class Web3Controller {
    private readonly web3Service;
    constructor(web3Service: Web3Service);
    verifyOffset(req: any, verifyDto: VerifyOffsetDto): Promise<{
        success: boolean;
        amountOffset: number;
        newNetEmissions: number;
    }>;
}
