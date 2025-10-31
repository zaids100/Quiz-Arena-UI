import type { LoginResponse, RegisterResponse, LoggedInUser } from '@/types/auth';

export const authService = {
  saveLoginData: (response: LoginResponse): void => {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    localStorage.setItem('refreshTokenExpiresAt', response.refreshTokenExpiresAt);
    localStorage.setItem('loggedInUser', JSON.stringify(response.loggedInUser));
  },

  saveRegisterData: (response: RegisterResponse): void => {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    localStorage.setItem('refreshTokenExpiresAt', response.refreshTokenExpiresAt);
  },

  getAccessToken: (): string | null => {
    return localStorage.getItem('accessToken');
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem('refreshToken');
  },

  getLoggedInUser: (): LoggedInUser | null => {
    const userStr = localStorage.getItem('loggedInUser');
    return userStr ? JSON.parse(userStr) : null;
  },

  clearAuthData: (): void => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('refreshTokenExpiresAt');
    localStorage.removeItem('loggedInUser');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('accessToken');
  },
};
