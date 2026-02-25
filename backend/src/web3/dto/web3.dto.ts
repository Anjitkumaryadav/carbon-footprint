import { IsString, IsNotEmpty } from 'class-validator';

export class VerifyOffsetDto {
    @IsString()
    @IsNotEmpty()
    transactionHash: string;

    @IsString()
    @IsNotEmpty()
    projectId: string;
}
