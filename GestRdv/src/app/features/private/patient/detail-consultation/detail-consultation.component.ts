import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-detail-consultation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail-consultation.component.html',
  styleUrl: './detail-consultation.component.css'
})
export class DetailConsultationComponent {}