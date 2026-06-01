        export type SpecialiteModel = 
            | 'Cardiologie'
            | 'Dermatologie'
            | 'Neurologie'
            | 'Pédiatrie'
            | 'Radiologie';


        export type StatutDemandeModel =
            | 'En attente'
            | 'Acceptée'
            | 'Refusée';

       
       export interface DemandeListeRDVModel {
            id: number;
            dateDemande: string;
            statut: StatutDemandeModel;
            heure: string;
            specialite: SpecialiteModel;
        }

        export interface DemandeRDVFiltreModel {
            specialite?: SpecialiteModel | undefined;
            statut?: StatutDemandeModel | undefined;
            page?: number;
            size?: number;
        }
       

        class PatientModel {
            constructor (
                private id: number,
                private nom: string,
                private prenom: string,
                private dateNaissance: string,
                private email: string,
                private telephone: string
            ) {}
        }

        export interface DemandeListeResponse{
            data : DemandeListeRDVModel[];
            totalPages : number;
            currentPage : number;
            totalItems : number;
            pages : number[];
            size?: number;
        }

        
        export interface DemandeCreationModel {
            type: 'CONSULTATION' | 'PRESTATION';
            specialite: SpecialiteModel;
            prestation?: string;
            date: string;
            heure: string;
            motif?: string;
            urgence: 'normal' | 'urgent' | 'tres_urgent';
        }

        export interface DemandeCreationResponse {
            id: number;
            message: string;
            dateConfirmation: string;
        }