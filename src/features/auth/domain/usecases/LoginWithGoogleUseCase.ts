import { IAuthRepository } from '../repositories/IAuthRepository';
import { UserSession } from '../entities/UserSession';

export class LoginWithGoogleUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(idToken: string): Promise<UserSession> {
    if (!idToken.trim()) {
      throw new Error('Jeton Google manquant.');
    }
    return this.authRepository.loginWithGoogle(idToken);
  }
}