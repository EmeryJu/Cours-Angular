import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { PatientRequest } from '@core/models/patient.models';
import { PatientService } from '@core/services/patient.service';


@Component({
  selector: 'app-creer-compte',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './creer-compte.component.html',
  styleUrl: './creer-compte.component.css'
})

export class CreerCompteComponent {
  CreerCompteForm: FormGroup;
  submitted: boolean = false;
  messageSuccess: string = '';
  
  constructor(private fb: FormBuilder, private patientService: PatientService) {
    this.CreerCompteForm = this.fb.group({
      numero: new FormControl('', [Validators.required, Validators.minLength(3)]),
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      adresse: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^(77|78|76)[0-9]{7}$/)]],
      antecedents: ['']
    });
  }

  get f() {
    return this.CreerCompteForm.controls;
  }

  onSubmit() {
    if (this.CreerCompteForm.valid) {
      this.submitted = true;
      const PatientData: PatientRequest = this.CreerCompteForm.value;
      this.patientService.createPatient(PatientData);
      this.messageSuccess = 'Compte créé avec succès !';
      this.resetForm();
  
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const fieldCtrl = this.f[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }

  resetForm() {
    this.CreerCompteForm.reset();
    this.submitted = false;
  }
}