import { useState, useCallback } from 'react';
import { AppError } from '../../../../core/errors/AppError';
import { AuthRemoteDataSource } from '../../data/datasources/AuthRemoteDataSource';
import { AuthRepositoryImpl } from '../../data/repositories/AuthRepositoryImpl';
import { LoginWithGoogleUseCase } from '../../domain/usecases/LoginWithGoogleUseCase';
import { UserSession } from '../../domain/entities/UserSession';

interface UseLoginViewModelParams {
  onSuccess: (session: UserSession) => void;
  onForbidden: (reason?: string) => void;
}

export function useLoginViewModel({ onSuccess, onForbidden }: UseLoginViewModelParams) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleSignIn = useCallback(
    async (idToken: string) => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const useCase = new LoginWithGoogleUseCase(
          new AuthRepositoryImpl(new AuthRemoteDataSource()),
        );
        const session = await useCase.execute(idToken);
        onSuccess(session);
      } catch (error) {
        if (
          error instanceof AppError &&
          (error.code === 'ACCESS_DENIED' || error.code === 'DOMAIN_NOT_ALLOWED')
        ) {
          onForbidden(error.message);
          return;
        }
        setErrorMessage(
          error instanceof AppError ? error.message : 'Une erreur inattendue est survenue.',
        );
      } finally {
        setIsLoading(false);
      }
    },
    [onSuccess, onForbidden],
  );

  return { isLoading, errorMessage, handleGoogleSignIn };
}