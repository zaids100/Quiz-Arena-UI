export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  displayName: string;
  email: string;
  password: string;
}

export interface LoggedInUser {
  id: string;
  email: string;
  displayName: string;
  isAdmin: boolean;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
  loggedInUser: LoggedInUser;
}

export interface RegisterResponse {
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}
