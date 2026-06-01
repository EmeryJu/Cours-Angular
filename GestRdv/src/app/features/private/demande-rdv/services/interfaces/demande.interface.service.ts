/* import { Observable } from "rxjs";
import { DemandeListeResponse } from '@features/private/models/demande.models';
import { DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { InjectionToken } from "@angular/core";

export interface DemandeServiceInterface { 
    getDemandesRDV(filtre?: DemandeRDVFiltreModel): Observable<DemandeListeResponse[]>;
    
}

export const DEMANDE_SERVICE_TOKEN = new InjectionToken <DemandeServiceInterface>('DemandeServiceInterface'); */


import { Observable } from "rxjs";
import { DemandeListeResponse } from '@features/private/models/demande.models';
import { DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { InjectionToken } from "@angular/core";

export interface DemandeServiceInterface {
    getDemandesRDV(filtre?: DemandeRDVFiltreModel): Observable<DemandeListeResponse>;
}

export const DEMANDE_SERVICE_TOKEN = new InjectionToken<DemandeServiceInterface>('DemandeServiceInterface');