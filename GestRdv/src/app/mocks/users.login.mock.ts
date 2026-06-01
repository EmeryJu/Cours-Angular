import { User } from '@core/models/user.models';

export const MOCK_USERS : User[] = [
    {
        id: 1,
        email: 'admin123@gmail.com',
        password: 'admin123',
        role: 'ADMIN',
        fullName: 'Admin Suprême'
    },
    {
        id: 2,
        email: 'kaziotp@gmail.com',
        password: 'kaziotp123',
        role: 'PATIENT',
        fullName: 'Kazi OTP'
    },
    {
        id: 3,
        email: 'david123@gmail.com',
        password: 'medecin123',
        role: 'MEDECIN',
        fullName: 'Dr David'
    },
    
    {
        id: 4,
        email: 'secretariat@gmail.com',
        password: 'secretariat123',
        role: 'SECRETAIRE',
        fullName: 'Secrétaire'
    }


];