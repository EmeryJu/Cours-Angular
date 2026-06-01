import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-detail-rdv',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail-rdv.component.html',
  styleUrl: './detail-rdv.component.css'
})
export class DetailRdvComponent {}