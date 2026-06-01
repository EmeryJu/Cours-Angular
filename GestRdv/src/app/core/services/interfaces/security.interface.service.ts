import { UserLoginRequest } from '@core/models/user.models';
import { UserLoginResponse } from '@core/models/user.models';
import { InjectionToken } from "@angular/core";

export interface ISecurityService {
    login(UserLoginRequest: UserLoginRequest): UserLoginResponse | null
    logout(): void
    getCurrentUser(): UserLoginResponse | null
}  

export const SECURITY_SERVICE_TOKEN = new InjectionToken<ISecurityService>('ISecurityService');