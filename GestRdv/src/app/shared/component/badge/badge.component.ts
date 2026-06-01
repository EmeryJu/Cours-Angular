import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { StatutDemandeModel } from '@features/private/models/demande.models';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container [ngSwitch]="statut">
      <span *ngSwitchCase="'Acceptée'" class="badge bg-success">{{ statut }}</span>
      <span *ngSwitchCase="'En attente'" class="badge bg-warning text-dark">
        <i class="bi bi-clock-history me-1"></i>{{ statut }}
      </span>
      <span *ngSwitchCase="'Refusée'" class="badge bg-danger">{{ statut }}</span>
      <span *ngSwitchDefault class="badge bg-secondary">{{ statut }}</span>
    </ng-container>
  `
})
export class BadgeComponent {
  @Input() statut: StatutDemandeModel = 'En attente';
}