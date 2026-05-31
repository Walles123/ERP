import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../modules/auth/auth.service';
import { User } from '../database/entities/user.entity';

describe('AuthService', () => {
  let service: AuthService;

  const mockUserRepo = {
    findOne: jest.fn(),
    save: jest.fn((u) => Promise.resolve(u)),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  const mockJwtService = {
    sign: jest.fn().mockReturnValue('mock-token'),
    verify: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: mockUserRepo },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return tokens on successful login', async () => {
      const passwordHash = await bcrypt.hash('password', 10);
      mockUserRepo.findOne.mockResolvedValue({
        id: '1',
        email: 'test@example.com',
        passwordHash,
        name: 'Test User',
        companyId: 'comp-1',
        language: 'da',
      });
      mockJwtService.sign
        .mockReturnValueOnce('access-token')
        .mockReturnValueOnce('refresh-token');

      const result = await service.login({ email: 'test@example.com', password: 'password' });

      expect(result).toHaveProperty('accessToken', 'access-token');
      expect(result).toHaveProperty('refreshToken', 'refresh-token');
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw on invalid password', async () => {
      const passwordHash = await bcrypt.hash('password', 10);
      mockUserRepo.findOne.mockResolvedValue({
        id: '1',
        email: 'test@example.com',
        passwordHash,
        isActive: true,
      });

      await expect(
        service.login({ email: 'test@example.com', password: 'wrong' }),
      ).rejects.toThrow('Invalid credentials');
    });

    it('should throw on non-existent user', async () => {
      mockUserRepo.findOne.mockResolvedValue(null);

      await expect(
        service.login({ email: 'noone@test.com', password: 'x' }),
      ).rejects.toThrow('Invalid credentials');
    });
  });

  describe('refresh', () => {
    it('should issue new tokens with valid refresh token', async () => {
      mockJwtService.verify.mockReturnValue({ sub: '1' });
      mockUserRepo.findOne.mockResolvedValue({
        id: '1',
        email: 'test@example.com',
        name: 'Test',
        companyId: 'comp-1',
        refreshToken: 'valid-refresh-token',
        language: 'da',
      });
      mockJwtService.sign
        .mockReturnValueOnce('new-access-token')
        .mockReturnValueOnce('new-refresh-token');

      const result = await service.refresh({ refreshToken: 'valid-refresh-token' });
      expect(result).toHaveProperty('accessToken', 'new-access-token');
    });

    it('should throw on invalid refresh token', async () => {
      mockJwtService.verify.mockImplementation(() => {
        throw new Error('bad token');
      });

      await expect(
        service.refresh({ refreshToken: 'bad' }),
      ).rejects.toThrow('Invalid refresh token');
    });
  });
});
