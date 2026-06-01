/* import { Component, OnInit , OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DemandeListeResponse, DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { DemandeMockService } from '@features/private/demande-rdv/services/demande.mock.service';
import { Subscription } from 'rxjs';
import { AlertComponent } from '@shared/component/alert/alert.component';
import { BadgeComponent } from '@shared/component/badge/badge.component';
import { PaginationComponent } from '@shared/component/pagination/pagination.component';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule , AlertComponent, BadgeComponent, PaginationComponent],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
  
})

export class ListDemandeComponent implements OnInit , OnDestroy {

    demandeResponse?:DemandeListeResponse;
    

    errorMessage: string = '';
    successMessage: string = '';


    filters:DemandeRDVFiltreModel = {
        statut: 'En attente',
        specialite: undefined,
    };

    private subscription?: Subscription;


    constructor( private demandeService: DemandeMockService) { }

    ngOnInit(): void {
       this.loadDemandes();
    }

    ngOnDestroy(): void {
        this.subscription?.unsubscribe();
    }

    onFilterStatutChange(): void {
        this.filters.page = 1; 
        this.loadDemandes();
    }


    private loadDemandes(): void {
        if (!this.filters.page) {
            this.filters.page = 1;
        }

        this.subscription = this.demandeService.getDemandesRDV(this.filters).subscribe({
            next: (response: DemandeListeResponse[]) => {
                this.demandeResponse = response[0];
                this.successMessage = 'Chargement réussi !';
                setTimeout(() => this.successMessage = '', 3000);
            },
            error: (error) => {
                this.errorMessage = 'Erreur lors du chargement des demandes.';
                setTimeout(() => this.errorMessage = '', 3000);
            },
            complete: () => {
                console.log('Chargement des demandes terminé.');
            }
        });
    }

    onFilterSpecialiteChange(): void {
        this.filters.page = 1;
        this.loadDemandes();
    }

    applyFilters(): void {
        this.filters.page = 1;
        this.loadDemandes();
    }


    onPageChange(page: number): void {
        this.filters.page = page;
        this.loadDemandes();
    }

    onPreviousPage(): void {
        if (this.demandeResponse && this.demandeResponse.currentPage > 1) {
            this.filters.page = this.demandeResponse.currentPage - 1;
            this.loadDemandes();
        }
    }

    onNextPage(): void {
        if (this.demandeResponse && this.demandeResponse.currentPage < this.demandeResponse.totalPages) {
            this.filters.page = this.demandeResponse.currentPage + 1;
            this.loadDemandes();
        }
    }

} */


import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { DemandeListeResponse, DemandeRDVFiltreModel } from '@features/private/models/demande.models';
import { DemandeMockService } from '@features/private/demande-rdv/services/demande.mock.service';
import { Subscription } from 'rxjs';
import { AlertComponent } from '@shared/component/alert/alert.component';
import { BadgeComponent } from '@shared/component/badge/badge.component';
import { PaginationComponent } from '@shared/component/pagination/pagination.component';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, AlertComponent, BadgeComponent, PaginationComponent],
  templateUrl: './list-demande.component.html',
  styleUrls: ['./list-demande.component.css']
})
export class ListDemandeComponent implements OnInit, OnDestroy {
  demandeResponse?: DemandeListeResponse;
  errorMessage: string = '';
  successMessage: string = '';
  
  filters: DemandeRDVFiltreModel = {
    statut: 'En attente',
    specialite: undefined,
    page: 1,
    size: 5
  };
  
  private subscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private demandeService: DemandeMockService
  ) { }

  ngOnInit(): void {
    this.route.data.subscribe({
      next: (data) => {
        this.demandeResponse = data['demandes'];
        console.log('Données chargées via resolver:', this.demandeResponse);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des données';
        console.error('Erreur resolver:', error);
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  onFilterStatutChange(): void {
    this.filters.page = 1;
    this.loadDemandesWithFilters();
  }

  onFilterSpecialiteChange(): void {
    this.filters.page = 1;
    this.loadDemandesWithFilters();
  }

  applyFilters(): void {
    this.filters.page = 1;
    this.loadDemandesWithFilters();
  }

  onPageChange(page: number): void {
    this.filters.page = page;
    this.loadDemandesWithFilters();
  }

  onPreviousPage(): void {
    if (this.demandeResponse && this.demandeResponse.currentPage > 1) {
      this.filters.page = this.demandeResponse.currentPage - 1;
      this.loadDemandesWithFilters();
    }
  }

  onNextPage(): void {
    if (this.demandeResponse && this.demandeResponse.currentPage < this.demandeResponse.totalPages) {
      this.filters.page = this.demandeResponse.currentPage + 1;
      this.loadDemandesWithFilters();
    }
  }

  private loadDemandesWithFilters(): void {
    this.subscription = this.demandeService.getDemandesRDV(this.filters).subscribe({
      next: (response) => {
        this.demandeResponse = response;
        this.successMessage = 'Chargement réussi !';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des demandes.';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }
}