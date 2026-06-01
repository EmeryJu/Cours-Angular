import { PatientModel } from '@core/models/patient.models';

export const MOCK_PATIENTS: PatientModel[] = [
    {
        id: 1,
        numero: "P001",
        nom: 'Jean',
        prenom: 'Otp',
        adresse: 'Fass, Dakar',
        telephone: 777677777,
        antecedents: 'Diabète de type 2, Hypertension'
    },
    {
        id: 2,
        numero: "P002",
        nom: 'Sarah',
        prenom: 'Jane',
        adresse: 'Maristes, Dakar',
        telephone: 773423344,
        antecedents: 'Asthme, Allergie aux arachides'
    },
    {
        id: 3,
        numero: "P003",
        nom: 'Charles',
        prenom: 'Samuel',
        adresse: 'Fann, Dakar',
        telephone: 774567890,
        antecedents: 'Hypertension artérielle'
    },
    {
        id: 4,
        numero: "P004",
        nom: 'Marie',
        prenom: 'Claire',
        adresse: 'Point E, Dakar',
        telephone: 778901234,
        antecedents: 'Aucun antécédent connu'
    }
];