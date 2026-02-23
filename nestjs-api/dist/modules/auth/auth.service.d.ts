import { PrismaService } from '../../prisma/prisma.service';
export declare class AuthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    register(email: string, displayName: string, password: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        displayName: string;
    }>;
    login(email: string, password: string): Promise<{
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
