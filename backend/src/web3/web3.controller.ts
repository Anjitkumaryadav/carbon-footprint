import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { Web3Service } from './web3.service';
import { VerifyOffsetDto } from './dto/web3.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/web3')
export class Web3Controller {
    constructor(private readonly web3Service: Web3Service) { }

    @Post('verify-offset')
    async verifyOffset(@Request() req: any, @Body() verifyDto: VerifyOffsetDto) {
        return this.web3Service.verifyOffset(req.user.userId, verifyDto);
    }
}
