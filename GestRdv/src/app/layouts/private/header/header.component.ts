import { Component, Inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { ISecurityService, SECURITY_SERVICE_TOKEN } from '@core/services/interfaces/security.interface.service';

@Component({
  selector: 'app-header-private',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  userName: string = 'Utilisateur';
  
  constructor(
    @Inject(SECURITY_SERVICE_TOKEN) private securityService: ISecurityService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserName();
  }

  private loadUserName(): void {
    const currentUser = this.securityService.getCurrentUser();
    if (currentUser && currentUser.user) {
      this.userName = currentUser.user.fullName || 
                     currentUser.user.email || 
                     'Utilisateur';
    }
  }

  logout(): void {
    this.securityService.logout();
    this.router.navigate(['/public/connexion']);
  }
}