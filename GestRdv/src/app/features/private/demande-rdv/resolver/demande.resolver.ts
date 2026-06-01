import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { DemandeListeResponse, DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { DemandeMockService } from '@features/private/demande-rdv/services/demande.mock.service';
import { Observable } from 'rxjs';

export const demandeResolver: ResolveFn<Observable<DemandeListeResponse>> = (route, state) => {
  const demandeService = inject(DemandeMockService);
  
  const filter: DemandeRDVFiltreModel = {
    statut: 'En attente',
    specialite: undefined,
    page: 1,
    size: 5
  };
  

  return demandeService.getDemandesRDV(filter);
};