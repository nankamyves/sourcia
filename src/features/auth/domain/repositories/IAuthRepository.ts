import { UserSession } from '../entities/UserSession';

/**
 * Port du dépôt d'authentification (principe D de SOLID).
 */
export interface IAuthRepository {
  /**
   * Authentifie un utilisateur via son jeton Google OAuth2/OIDC.
   * @throws AppError avec code DOMAIN_NOT_ALLOWED, ACCESS_DENIED ou ACCOUNT_SUSPENDED
   */
  loginWithGoogle(idToken: string): Promise<UserSession>;

  /**
   * Authentifie un compte administrateur via e-mail et mot de passe.
   * @throws AppError avec code INVALID_CREDENTIALS ou ACCESS_DENIED
   */
  loginAdmin(email: string, password: string): Promise<UserSession>;
}