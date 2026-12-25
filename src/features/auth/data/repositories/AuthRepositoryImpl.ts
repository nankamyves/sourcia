import { IAuthRepository } from '../../domain/repositories/IAuthRepository';
import { UserSession } from '../../domain/entities/UserSession';
import { AuthRemoteDataSource } from '../datasources/AuthRemoteDataSource';
import { mapAuthDtoToSession } from '../models/AuthResponseDto';

export class AuthRepositoryImpl implements IAuthRepository {
  constructor(private readonly remoteDataSource: AuthRemoteDataSource) {}

  async loginWithGoogle(idToken: string): Promise<UserSession> {
    const dto = await this.remoteDataSource.postGoogleLogin(idToken);
    return mapAuthDtoToSession(dto);
  }

  async loginAdmin(email: string, password: string): Promise<UserSession> {
    const dto = await this.remoteDataSource.postAdminLogin(email, password);
    return mapAuthDtoToSession(dto);
  }
}