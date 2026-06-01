import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PublicComponent } from './public.component';
import { ConnexionComponent } from './auth/connexion/connexion.component';
import { CreerCompteComponent } from './auth/creer-compte/creer-compte.component';


const routes: Routes = [
  {
    path: '',
    component: PublicComponent,
    children: [
      { path: '', redirectTo: 'connexion', pathMatch: 'full' },
      { path: 'connexion', component: ConnexionComponent },
      { path: 'creer-compte', component: CreerCompteComponent },

      { path: '**', redirectTo: 'connexion' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }