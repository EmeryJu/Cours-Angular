import { Injectable } from '@angular/core';
import { MOCK_USERS } from '@mock';
import { ISecurityService } from '@core/services/interfaces/security.interface.service';
import { User , UserLoginRequest, UserLoginResponse } from '@core/models/user.models';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SecurityMockService implements ISecurityService {
  
  private readonly TOKEN_KEY = 'token'
  private readonly USER_KEY = 'current-user'


  private currentUserSubject = new BehaviorSubject<UserLoginResponse | null>(null);
  public currentUser$: Observable<UserLoginResponse | null> = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  constructor() { }

  login(userLoginRequest: UserLoginRequest): UserLoginResponse | null {
    const users = [...MOCK_USERS];
    const user = users.find(u => u.email === userLoginRequest.email && u.password === userLoginRequest.password)
    if (user !== undefined) {
      let userLoginResponse: UserLoginResponse = {
        token: 'fake-jwt-token',
        user: user
      };
      this.saveLocalStorage(userLoginResponse)
      this.currentUserSubject.next(userLoginResponse);
      this.isAuthenticatedSubject.next(true);
      return userLoginResponse
    }
    return null;
  }

  private saveLocalStorage(userLoginResponse: UserLoginResponse): void {
    localStorage.setItem(this.TOKEN_KEY, userLoginResponse.token!);
    localStorage.setItem(this.USER_KEY, JSON.stringify(userLoginResponse.user));
  }

  getCurrentUser(): UserLoginResponse | null {

    return this.currentUserSubject.getValue()

  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.getValue()
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}