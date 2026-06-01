import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { DemandeCreationModel } from '@features/private/models/demande.models';
import { FormGroup } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';


@Component({
  selector: 'app-form-demande',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './form-demande.component.html',
  styleUrl: './form-demande.component.css'
})


export class FormDemandeComponent {

   demande: DemandeCreationModel = {
    type: 'CONSULTATION',
    specialite: 'Cardiologie',
    prestation: '',
    date: '',
    heure: '',
    motif: '',
    urgence: 'normal'
  };


  errorMessage: string = '';
  successMessage: string = '';

  constructor(private router: Router) {
    this.setDefaultDate();
  }


  onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.demande.date || !this.demande.heure) {
      this.errorMessage = 'Veuillez remplir la date et l\'heure';
      return;
    }

    if (this.demande.type === 'PRESTATION' && !this.demande.prestation) {
      this.errorMessage = 'Veuillez sélectionner une prestation';
      return;
    }


    console.log('Demande envoyée:', this.demande);

  
    this.successMessage = 'Votre demande a été envoyée avec succès !';

  
    setTimeout(() => {
    
      this.router.navigate(['/private/mes-rdv']);
    }, 2000);
  }


  resetForm() {
    this.demande = {
      type: 'CONSULTATION',
      specialite: 'Cardiologie',
      prestation: '',
      date: '',
      heure: '',
      motif: '',
      urgence: 'normal'
    };
    this.errorMessage = '';
    this.successMessage = '';
    this.setDefaultDate();
  }


  private setDefaultDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    this.demande.date = `${year}-${month}-${day}`;
    

    this.demande.heure = '09:00';
  }

  isFormValid(): boolean {
    return !!this.demande.date && !!this.demande.heure;
  }
  


}


