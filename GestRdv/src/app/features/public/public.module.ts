import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PublicRoutingModule } from './public-routing.module';
import { PublicComponent } from './public.component';
import { ConnexionComponent } from './auth/connexion/connexion.component';
import { CreerCompteComponent } from './auth/creer-compte/creer-compte.component';

@NgModule({
  imports: [
    CommonModule,
    PublicRoutingModule,
    PublicComponent,
    ConnexionComponent,
    CreerCompteComponent
  ]
})
export class PublicModule { }