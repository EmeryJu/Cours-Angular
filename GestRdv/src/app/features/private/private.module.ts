import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrivateRoutingModule } from './private-routing.module';
import { PrivateComponent } from './private.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListDemandeComponent } from './demande-rdv/list-demande/list-demande.component';
import { DetailRdvComponent } from './rdv/detail-rdv/detail-rdv.component';
import { FormDemandeComponent } from './form-demande/form-demande.component';
import { DetailConsultationComponent } from './patient/detail-consultation/detail-consultation.component';
import { DossierMedicalComponent } from './patient/dossier-medical/dossier-medical.component';
import { ProfilComponent } from './patient/profil/profil.component';

@NgModule({
  imports: [
    CommonModule,
    PrivateRoutingModule,
    PrivateComponent,
    DashboardComponent,
    ListDemandeComponent,
    DetailRdvComponent,
    FormDemandeComponent,
    DetailConsultationComponent,
    ProfilComponent,
    DossierMedicalComponent
  ]
})
export class PrivateModule { }