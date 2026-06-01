/* import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mock';
import { DemandeListeRDVModel, DemandeListeResponse, DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { DemandeServiceInterface } from '@features/private/demande-rdv/services/interfaces/demande.interface.service';
import { delay, Observable, of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceInterface {

  constructor() { }

  public getAllDemandesRDV(): DemandeListeRDVModel[] {
    return [...MOCK_DEMANDES];
  }

  public getDemandesRDV(filtre?: DemandeRDVFiltreModel): Observable<DemandeListeResponse[]> {
    
    let demandes = [...MOCK_DEMANDES];
    
    const statutFiltre = filtre?.statut || 'En attente';
    
    if (statutFiltre) {
        demandes = demandes.filter((demande) => demande.statut === statutFiltre);
    }
    
    
    if (filtre?.specialite !== undefined) {
        demandes = demandes.filter((demande) => demande.specialite === filtre.specialite);
    }
    


    const page = filtre?.page || 1;
    const size = filtre?.size || 5;

    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    const demandesByPage = demandes.slice(startIndex, endIndex);


    return of([{
        data: demandesByPage,
        totalPages: totalPages,
        currentPage: page,
        totalItems: demandes.length,
        pages: pages,
        size: size
    }]).pipe(
        delay(3000)
    );
}
}
 */


import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mock';
import { DemandeListeRDVModel, DemandeListeResponse, DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { DemandeServiceInterface } from '@features/private/demande-rdv/services/interfaces/demande.interface.service';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceInterface {

  constructor() { }

  public getAllDemandesRDV(): DemandeListeRDVModel[] {
    return [...MOCK_DEMANDES];
  }

  public getDemandesRDV(filtre?: DemandeRDVFiltreModel): Observable<DemandeListeResponse> {
    let demandes = [...MOCK_DEMANDES];

 
    if (filtre?.statut) {
        demandes = demandes.filter((demande) => demande.statut === filtre.statut);
    }

    
    if (filtre?.specialite) {
        demandes = demandes.filter((demande) => demande.specialite === filtre.specialite);
    }

    const page = filtre?.page || 1;
    const size = filtre?.size || 5;

    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    const demandesByPage = demandes.slice(startIndex, endIndex);

    
    return of({
        data: demandesByPage,
        totalPages: totalPages,
        currentPage: page,
        totalItems: demandes.length,
        pages: pages,
        size: size
    }).pipe(
        delay(2000) 
    );
  }
}