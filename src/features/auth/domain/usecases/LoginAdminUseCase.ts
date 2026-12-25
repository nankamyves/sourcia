import { IAuthRepository } from '../repositories/IAuthRepository';
import { UserSession } from '../entities/UserSession';
import { AppError } from '../../../../core/errors/AppError';

export class LoginAdminUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(email: string, password: string): Promise<UserSession> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new AppError('INVALID_CREDENTIALS', 'Veuillez renseigner votre e-mail et mot de passe.');
    }
    return this.authRepository.loginAdmin(cleanEmail, password);
  }
}