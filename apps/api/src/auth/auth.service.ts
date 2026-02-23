import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createHash } from 'crypto';

@Injectable()
export class AuthService {
  signIn(email: string, password: string) {
    if (!email.endsWith('@nexus.local') || password.length < 6) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      token: this.mockToken(email),
      user: {
        id: email,
        email,
        role: 'owner',
      },
      expiresIn: 60 * 60,
    };
  }

  private mockToken(email: string): string {
    const raw = `${email}:${Date.now()}`;
    return createHash('sha256').update(raw).digest('hex');
  }
}
