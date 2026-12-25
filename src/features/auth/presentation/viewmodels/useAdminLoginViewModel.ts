import { useState, useCallback } from 'react';
import { AppError } from '../../../../core/errors/AppError';
import { AuthRemoteDataSource } from '../../data/datasources/AuthRemoteDataSource';
import { AuthRepositoryImpl } from '../../data/repositories/AuthRepositoryImpl';
import { LoginAdminUseCase } from '../../domain/usecases/LoginAdminUseCase';
import { UserSession } from '../../domain/entities/UserSession';

interface UseAdminLoginViewModelParams {
  onSuccess: (session: UserSession) => void;
  onForbidden: (reason?: string) => void;
}

export function useAdminLoginViewModel({ onSuccess, onForbidden }: UseAdminLoginViewModelParams) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((prev) => !prev);
  }, []);

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const useCase = new LoginAdminUseCase(
        new AuthRepositoryImpl(new AuthRemoteDataSource()),
      );
      const session = await useCase.execute(email, password);
      onSuccess(session);
    } catch (error) {
      if (error instanceof AppError && error.code === 'ACCESS_DENIED') {
        onForbidden(error.message);
        return;
      }
      setErrorMessage(
        error instanceof AppError ? error.message : 'Impossible de vous connecter.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [email, password, onSuccess, onForbidden]);

  return {
    email,
    setEmail,
    password,
    setPassword,
    isPasswordVisible,
    togglePasswordVisibility,
    isLoading,
    errorMessage,
    handleSubmit,
  };
}