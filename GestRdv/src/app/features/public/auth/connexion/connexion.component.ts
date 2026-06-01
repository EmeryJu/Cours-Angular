import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ISecurityService, SECURITY_SERVICE_TOKEN } from '@core/services/interfaces/security.interface.service';
import { UserLoginRequest } from '@core/models/user.models';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.css'
})
export class ConnexionComponent {
  userLogin: UserLoginRequest = {
    email: '',
    password: ''
  };

  errorMessage: string = '';
  isLoading: boolean = false;
  formSubmitted: boolean = false;

  constructor(
    @Inject(SECURITY_SERVICE_TOKEN) private securityService: ISecurityService,
    private router: Router
  ) { }

  onLogin() {
    this.formSubmitted = true;

    if (!this.userLogin.email || !this.userLogin.password) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.userLogin.email)) {
      this.errorMessage = 'Veuillez entrer une adresse email valide';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const loginResult = this.securityService.login(this.userLogin);

    setTimeout(() => {
      this.isLoading = false;

      if (loginResult !== null) {
        console.log('Login successful:', loginResult);
        this.router.navigate(['/private/dashboard']);
      } else {
        this.errorMessage = 'Email ou mot de passe incorrect';
      }
    }, 1500);
  }
}