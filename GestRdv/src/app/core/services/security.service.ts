import { Injectable } from '@angular/core';
import { User, UserLoginRequest, UserLoginResponse } from '@core/models/user.models';
import { MOCK_USERS } from '@mock';
import { ISecurityService } from '@core/services/interfaces/security.interface.service';

@Injectable({
  providedIn: 'root'
})
export class SecurityService implements ISecurityService {

  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'current-user';

  constructor() { }


  login(userLoginRequest: UserLoginRequest): UserLoginResponse | null {
    const users = [...MOCK_USERS];
    const user = users.find(u => u.email === userLoginRequest.email && u.password === userLoginRequest.password);
    
    if (user) {
      const userLoginResponse: UserLoginResponse = {
        token: 'fake-jwt-token',
        user: user
      };
      this.saveLocalStorage(userLoginResponse);
      return userLoginResponse;
    }
    return null; 
  }

  private saveLocalStorage(userLoginResponse: UserLoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, userLoginResponse.token!);
    localStorage.setItem(this.USER_KEY, JSON.stringify(userLoginResponse.user));
  }

  getCurrentUser(): UserLoginResponse | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    if (userJson) {
      const user: User = JSON.parse(userJson);
      return {
        user: user,
        token: localStorage.getItem(this.TOKEN_KEY) || undefined
      };
    }
    return null;
  }

  isAuthenticated(): boolean {
    return localStorage.getItem(this.TOKEN_KEY) !== null;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}