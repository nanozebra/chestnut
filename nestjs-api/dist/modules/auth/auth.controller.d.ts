import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        user: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            displayName: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        error: string;
        user?: undefined;
        accessToken?: undefined;
        refreshToken?: undefined;
    } | {
        user: {
            id: string;
            email: string;
            displayName: string;
        };
        accessToken: string;
        refreshToken: string;
        error?: undefined;
    }>;
}
