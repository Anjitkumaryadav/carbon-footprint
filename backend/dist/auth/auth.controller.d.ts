import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, Web3LinkDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            walletAddress: any;
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            walletAddress: any;
        };
    }>;
    linkWallet(req: any, web3Dto: Web3LinkDto): Promise<{
        success: boolean;
        walletAddress: string;
    }>;
    getProfile(req: any): any;
}
