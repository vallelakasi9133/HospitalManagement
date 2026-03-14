import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-doctor-prescriptions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>Write Prescription</h1>
        <div class="form-card">
          <form (ngSubmit)="submit()" #f="ngForm">
            <div class="form-group">
              <label>Appointment ID</label>
              <input type="number" [(ngModel)]="form.appointment_id" name="appointment_id" required placeholder="Appointment ID">
            </div>
            <div class="form-group">
              <label>Patient ID</label>
              <input type="number" [(ngModel)]="form.patient_id" name="patient_id" required placeholder="Patient ID">
            </div>
            <div class="form-group">
              <label>Diagnosis *</label>
              <textarea [(ngModel)]="form.diagnosis" name="diagnosis" required rows="3" placeholder="Enter diagnosis..."></textarea>
            </div>
            <div class="form-group">
              <label>Medicines *</label>
              <textarea [(ngModel)]="form.medicines" name="medicines" required rows="4" placeholder="List medicines, dosage, frequency..."></textarea>
            </div>
            <div class="form-group">
              <label>Instructions</label>
              <textarea [(ngModel)]="form.instructions" name="instructions" rows="3" placeholder="Special instructions for patient..."></textarea>
            </div>
            <p class="error" *ngIf="error">{{ error }}</p>
            <p class="success" *ngIf="success">{{ success }}</p>
            <button type="submit" class="btn-submit" [disabled]="loading">
              {{ loading ? 'Saving...' : 'Save Prescription' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 700px; margin: auto; }
    h1 { color: #1a237e; margin-bottom: 24px; }
    .form-card { background: #fff; border-radius: 16px; padding: 32px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 6px; font-size: .9rem; }
    .form-group input, .form-group textarea { width: 100%; padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .95rem; outline: none; transition: border-color .2s; box-sizing: border-box; }
    .form-group input:focus, .form-group textarea:focus { border-color: #1976d2; }
    .error { color: #e53935; font-size: .9rem; margin-bottom: 12px; }
    .success { color: #2e7d32; font-size: .9rem; margin-bottom: 12px; }
    .btn-submit { width: 100%; background: #1976d2; color: #fff; border: none; padding: 14px; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; }
    .btn-submit:hover:not(:disabled) { background: #1565c0; }
    .btn-submit:disabled { opacity: .7; cursor: not-allowed; }
  `]
})
export class DoctorPrescriptionsComponent implements OnInit {
  form: any = {};
  error = '';
  success = '';
  loading = false;

  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe(p => {
      if (p['appointmentId']) this.form.appointment_id = +p['appointmentId'];
      if (p['patientId']) this.form.patient_id = +p['patientId'];
    });
  }

  submit() {
    this.error = '';
    this.loading = true;
    this.api.createPrescription(this.form).subscribe({
      next: () => {
        this.success = 'Prescription saved successfully!';
        setTimeout(() => this.router.navigate(['/doctor/appointments']), 2000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to save prescription';
        this.loading = false;
      }
    });
  }
}
