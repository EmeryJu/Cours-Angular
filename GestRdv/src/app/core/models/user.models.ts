export interface User {
    id: number;
    email: string;
    password: string;
    role: UserRole;
    fullName?: string;
}

type UserRole = 'ADMIN' | 'USER' | 'PATIENT' | 'MEDECIN' | 'SECRETAIRE';


export interface UserLoginResponse {
    token?: string;
    user: User;
}

export interface UserLoginRequest {
    email: string;
    password: string;

}