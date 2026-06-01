export interface PatientModel {
    id: number;
    numero: string;
    nom: string;
    prenom: string;
    adresse: string;
    telephone: number;
    antecedents?: string;
}

export type PatientRequest = Omit<PatientModel, 'id'>;

