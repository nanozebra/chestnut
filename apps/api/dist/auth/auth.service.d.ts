export declare class AuthService {
    signIn(email: string, password: string): {
        token: string;
        user: {
            id: string;
            email: string;
            role: string;
        };
        expiresIn: number;
    };
    private mockToken;
}
