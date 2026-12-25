/**
 * Configuration centralisée des URL de l'API.
 * Modifier BASE_URL ou utiliser une variable d'environnement (.env).
 */
export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? 'https://api.sourcia.example.com/api/v1',
  TIMEOUT_MS: 10_000,
  ENDPOINTS: {
    AUTH: {
      GOOGLE_LOGIN: '/auth/google',
      ADMIN_LOGIN: '/auth/admin/login',
      LOGOUT: '/auth/logout',
      REFRESH: '/auth/refresh',
    },
  },
} as const;