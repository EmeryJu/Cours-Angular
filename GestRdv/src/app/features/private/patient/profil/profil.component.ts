import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SecurityService } from '@core/services/security.service';
import { UserLoginResponse } from '@core/models/user.models';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent implements OnInit {
  userInfo: any = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateNaissance: '',
    adresse: '',
    ville: '',
  };

  editMode: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private securityService: SecurityService) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  private loadUserProfile(): void {
    const currentUser = this.securityService.getCurrentUser();
    
    if (currentUser && currentUser.user) {
  
      this.userInfo = {
        nom: 'Kazi',
        prenom: 'OTP',
        email: currentUser.user.email,
        telephone: '77 765 47 66',
        dateNaissance: '2007-01-29',
        adresse: 'Fass Bop',
        ville: 'Dakar',
        role: currentUser.user.role
      };
    }
  }

  toggleEdit(): void {
    this.editMode = !this.editMode;
    this.successMessage = '';
    this.errorMessage = '';
  }

  saveProfile(): void {
    
    if (!this.userInfo.nom || !this.userInfo.prenom || !this.userInfo.email || !this.userInfo.telephone) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Profil mis à jour avec succès !';
      this.editMode = false;
      

      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    }, 1000);
  }

  cancelEdit(): void {
    this.editMode = false;
    this.loadUserProfile();
    this.successMessage = '';
    this.errorMessage = '';
  }
}