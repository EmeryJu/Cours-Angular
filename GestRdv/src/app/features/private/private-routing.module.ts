import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrivateComponent } from './private.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListDemandeComponent } from './demande-rdv/list-demande/list-demande.component';
import { DetailRdvComponent } from './rdv/detail-rdv/detail-rdv.component';
import { DetailConsultationComponent } from './patient/detail-consultation/detail-consultation.component';
import { DossierMedicalComponent } from './patient/dossier-medical/dossier-medical.component';
import { FormDemandeComponent } from './form-demande/form-demande.component';
import { isConnectGuard } from '../../core/guards/is-connect.guard';
import { ProfilComponent } from './patient/profil/profil.component';
import { demandeResolver } from './demande-rdv/resolver/demande.resolver'; 


const routes: Routes = [
  {
    path: '',
    component: PrivateComponent,
    canActivate: [isConnectGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'faire-demande', component: FormDemandeComponent },
      { path: 'mes-rdv', component: ListDemandeComponent, resolve: { demandes: demandeResolver } },
      { path: 'detail-rdv/:id', component: DetailRdvComponent },
      { path: 'detail-consultation/:id', component: DetailConsultationComponent },
      { path: 'mon-profil', component: ProfilComponent },
      { path: 'dossier-medical', component: DossierMedicalComponent },
      
      { path: '**', redirectTo: 'dashboard' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrivateRoutingModule { }