export interface User {
  id: string;
  email: string;
  displayName: string;
  authProvider: 'GOOGLE' | 'LOCAL_ADMIN';
  permissions: string[];
  mustChangePassword?: boolean;
}

export interface UserSession {
  accessToken: string;
  refreshToken: string;
  user: User;
}