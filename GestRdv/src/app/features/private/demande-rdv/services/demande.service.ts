import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mock';
import { DemandeListeRDVModel, DemandeListeResponse, DemandeRDVFiltreModel } from '@features/private/models/demande.models';


@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor() { }

  public getAllDemandesRDV(): DemandeListeRDVModel[] {
    return [...MOCK_DEMANDES];
  }

  public getDemandesRDV(filtre?: DemandeRDVFiltreModel): DemandeListeResponse[] {
    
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


    return [{
        data: demandesByPage,
        totalPages: totalPages,
        currentPage: page,
        totalItems: demandes.length,
        pages: pages,
        size: size
    }];
}
}
