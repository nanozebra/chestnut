import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(email: string, displayName: string, password: string) {
    const user = await this.prisma.user.create({
      data: {
        email: email.toLowerCase(),
        displayName,
        passwordHash: Buffer.from(password).toString('base64'),
      },
      select: {
        id: true,
        email: true,
        displayName: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user) {
      return { error: 'User not found' };
    }

    const passwordHash = Buffer.from(password).toString('base64');
    if (user.passwordHash !== passwordHash) {
      return { error: 'Invalid credentials' };
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
      },
      accessToken: `dev_access_${user.id}`,
      refreshToken: `dev_refresh_${user.id}`,
    };
  }
}
