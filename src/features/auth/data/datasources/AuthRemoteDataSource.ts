import { API_CONFIG } from '../../../../core/config/api.config';
import { AppError, AppErrorCode } from '../../../../core/errors/AppError';
import { AuthResponseDto } from '../models/AuthResponseDto';

interface ApiErrorBody {
  code?: AppErrorCode;
  message?: string;
}

export class AuthRemoteDataSource {
  private async postJson<T>(endpoint: string, payload: Record<string, string>): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT_MS);

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => ({}))) as ApiErrorBody;
        const code: AppErrorCode =
          response.status === 403 ? 'ACCESS_DENIED' : errorBody.code ?? 'UNKNOWN_ERROR';
        throw new AppError(code, errorBody.message ?? 'Échec de l’authentification.');
      }

      return (await response.json()) as T;
    } catch (error) {
      if (error instanceof AppError) throw error;
      if (error instanceof Error && error.name === 'AbortError') {
        throw new AppError('TIMEOUT_ERROR', 'Le serveur met trop de temps à répondre.');
      }
      throw new AppError('NETWORK_ERROR', 'Impossible de contacter le serveur.');
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async postGoogleLogin(idToken: string): Promise<AuthResponseDto> {
    return this.postJson<AuthResponseDto>(API_CONFIG.ENDPOINTS.AUTH.GOOGLE_LOGIN, { idToken });
  }

  async postAdminLogin(email: string, password: string): Promise<AuthResponseDto> {
    return this.postJson<AuthResponseDto>(API_CONFIG.ENDPOINTS.AUTH.ADMIN_LOGIN, {
      email,
      password,
    });
  }
}