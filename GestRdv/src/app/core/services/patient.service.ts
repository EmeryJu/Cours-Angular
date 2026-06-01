import { Injectable } from '@angular/core';
import { PatientRequest } from '@core/models/patient.models';
import { MOCK_PATIENTS } from '@mock';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor() { }

  createPatient(patientData: PatientRequest ): void {
    const newPatient = {
      id: Math.floor(Math.random() * 1000),
      ...patientData
    };
    MOCK_PATIENTS.push(newPatient);
    console.log('Patient créé:', patientData);
  }
}

