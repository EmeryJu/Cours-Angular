import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-alert',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.css'
})


export class AlertComponent {
  @Input({ required: true }) message: string = ""
  @Input() type: 'info' | 'success' | 'warning' | 'danger' = 'info'
  @Input() dismissible: boolean = false;

  @Output() closed = new EventEmitter<void>();

  closeAlert(): void {
    this.closed.emit();
  }
}