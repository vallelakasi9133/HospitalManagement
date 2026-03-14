import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-doctor-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>Upload Medical Report</h1>
        <div class="form-card">
          <form (ngSubmit)="upload()" #f="ngForm">
            <div class="form-row">
              <div class="form-group">
                <label>Patient ID *</label>
                <input type="number" [(ngModel)]="form.patient_id" name="patient_id" required placeholder="Patient ID">
              </div>
              <div class="form-group">
                <label>Appointment ID</label>
                <input type="number" [(ngModel)]="form.appointment_id" name="appointment_id" placeholder="Optional">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Report Title *</label>
                <input type="text" [(ngModel)]="form.title" name="title" required placeholder="e.g. Blood Test Results">
              </div>
              <div class="form-group">
                <label>Report Type</label>
                <select [(ngModel)]="form.report_type" name="report_type">
                  <option value="">Select type</option>
                  <option value="Blood Test">Blood Test</option>
                  <option value="X-Ray">X-Ray</option>
                  <option value="MRI">MRI</option>
                  <option value="CT Scan">CT Scan</option>
                  <option value="ECG">ECG</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Notes</label>
              <textarea [(ngModel)]="form.notes" name="notes" rows="3" placeholder="Additional notes..."></textarea>
            </div>
            <div class="form-group">
              <label>Upload File (PDF/Image)</label>
              <input type="file" (change)="onFile($event)" accept=".pdf,.jpg,.jpeg,.png" class="file-input">
            </div>
            <p class="error" *ngIf="error">{{ error }}</p>
            <p class="success" *ngIf="success">{{ success }}</p>
            <button type="submit" class="btn-submit" [disabled]="loading">
              {{ loading ? 'Uploading...' : 'Upload Report' }}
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
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 6px; font-size: .9rem; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .95rem; outline: none; transition: border-color .2s; box-sizing: border-box; }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #1976d2; }
    .file-input { padding: 8px; }
    .error { color: #e53935; font-size: .9rem; margin-bottom: 12px; }
    .success { color: #2e7d32; font-size: .9rem; margin-bottom: 12px; }
    .btn-submit { width: 100%; background: #1976d2; color: #fff; border: none; padding: 14px; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; }
    .btn-submit:hover:not(:disabled) { background: #1565c0; }
    .btn-submit:disabled { opacity: .7; cursor: not-allowed; }
  `]
})
export class DoctorReportsComponent {
  form: any = {};
  selectedFile: File | null = null;
  error = '';
  success = '';
  loading = false;

  constructor(private api: ApiService, private router: Router) {}

  onFile(event: any) {
    this.selectedFile = event.target.files[0];
  }

  upload() {
    this.error = '';
    this.loading = true;
    const fd = new FormData();
    Object.keys(this.form).forEach(k => fd.append(k, this.form[k]));
    if (this.selectedFile) fd.append('file', this.selectedFile);

    this.api.uploadReport(fd).subscribe({
      next: () => {
        this.success = 'Report uploaded successfully!';
        this.form = {};
        this.selectedFile = null;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Upload failed';
        this.loading = false;
      }
    });
  }
}
