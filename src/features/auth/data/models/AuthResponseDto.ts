import { UserSession } from '../../domain/entities/UserSession';

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    displayName: string;
    authProvider: 'GOOGLE' | 'LOCAL_ADMIN';
    permissions: string[];
    mustChangePassword?: boolean;
  };
}

export function mapAuthDtoToSession(dto: AuthResponseDto): UserSession {
  return {
    accessToken: dto.accessToken,
    refreshToken: dto.refreshToken,
    user: { ...dto.user },
  };
}