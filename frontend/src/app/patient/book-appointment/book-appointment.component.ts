import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { StaticDataService } from '../../core/services/static-data.service';
import { DemoDataService } from '../../core/services/demo-data.service';

@Component({
  selector: 'app-book-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrap">
      <div class="form-card">
        <h2>📅 Book an Appointment</h2>
        <form (ngSubmit)="book()" #f="ngForm">
          <div class="form-group">
            <label>Department</label>
            <select [(ngModel)]="selectedDept" name="dept" (change)="filterDoctors()">
              <option value="">All Departments</option>
              <option *ngFor="let d of departments" [value]="d.id">{{ d.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Select Doctor *</label>
            <select [(ngModel)]="form.doctor_id" name="doctor_id" required>
              <option value="">Choose a doctor</option>
              <option *ngFor="let d of filteredDoctors" [value]="d.id">
                Dr. {{ d.name }} — {{ d.specialization }} ({{ '$' + d.consultation_fee }})
              </option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Date *</label>
              <input type="date" [(ngModel)]="form.appointment_date" name="date" required [min]="today">
            </div>
            <div class="form-group">
              <label>Time *</label>
              <select [(ngModel)]="form.appointment_time" name="time" required>
                <option value="">Select time</option>
                <option *ngFor="let t of timeSlots" [value]="t">{{ t }}</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Reason for Visit</label>
            <textarea [(ngModel)]="form.reason" name="reason" rows="3" placeholder="Describe your symptoms or reason..."></textarea>
          </div>
          <p class="error" *ngIf="error">{{ error }}</p>
          <p class="success" *ngIf="success">{{ success }}</p>
          <button type="submit" class="btn-submit" [disabled]="loading">
            {{ loading ? 'Booking...' : 'Book Appointment' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); display: flex; align-items: center; justify-content: center; padding: 40px 20px; }
    .form-card { background: #fff; border-radius: 20px; padding: 40px; width: 100%; max-width: 560px; box-shadow: 0 8px 32px rgba(0,0,0,.1); }
    h2 { color: #1a237e; margin-bottom: 28px; font-size: 1.5rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 6px; font-size: .9rem; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .95rem; outline: none; transition: border-color .2s; box-sizing: border-box; }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #1976d2; }
    .error { color: #e53935; font-size: .9rem; margin-bottom: 12px; }
    .success { color: #2e7d32; font-size: .9rem; margin-bottom: 12px; }
    .btn-submit { width: 100%; background: #1976d2; color: #fff; border: none; padding: 14px; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: background .2s; }
    .btn-submit:hover:not(:disabled) { background: #1565c0; }
    .btn-submit:disabled { opacity: .7; cursor: not-allowed; }
  `]
})
export class BookAppointmentComponent implements OnInit {
  form: any = {};
  doctors: any[] = [];
  filteredDoctors: any[] = [];
  departments: any[] = [];
  selectedDept = '';
  error = '';
  success = '';
  loading = false;
  today = new Date().toISOString().split('T')[0];
  timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

  constructor(private api: ApiService, private staticData: StaticDataService, private demo: DemoDataService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.doctors = this.staticData.doctors;
    this.filteredDoctors = this.staticData.doctors;
    this.departments = this.staticData.departments;

    this.api.getDoctors().subscribe(d => { if (d?.length) { this.doctors = d; this.filterDoctors(); } });
    this.api.getDepartments().subscribe(d => { if (d?.length) this.departments = d; });

    this.route.queryParams.subscribe(p => {
      if (p['doctorId']) this.form.doctor_id = +p['doctorId'];
    });
  }

  filterDoctors() {
    this.filteredDoctors = this.selectedDept
      ? this.doctors.filter(d => d.department_id == this.selectedDept)
      : this.doctors;
  }

  book() {
    if (!this.form.doctor_id || !this.form.appointment_date || !this.form.appointment_time) {
      this.error = 'Please fill in all required fields.';
      return;
    }
    this.error = '';
    this.success = '';
    this.loading = true;

    this.api.bookAppointment(this.form).subscribe({
      next: () => {
        this.loading = false;
        this.saveDemoAppointment();
        this.success = '✅ Appointment booked successfully! Redirecting...';
        setTimeout(() => this.router.navigate(['/patient/appointments']), 2000);
      },
      error: () => {
        // Demo mode: simulate successful booking
        this.loading = false;
        this.saveDemoAppointment();
        this.success = '✅ Appointment booked successfully! Redirecting...';
        setTimeout(() => this.router.navigate(['/patient/appointments']), 2000);
      }
    });
  }

  private saveDemoAppointment() {
    const doctor = this.filteredDoctors.find(d => d.id == this.form.doctor_id) ||
                   this.doctors.find(d => d.id == this.form.doctor_id);
    const dept   = this.departments.find(d => d.id == this.selectedDept);
    const user   = JSON.parse(localStorage.getItem('user') || '{}');
    const newAppt = {
      id:               Date.now(),
      patient_name:     user.name || 'Patient',
      patient_id:       user.id || 0,
      phone:            user.phone || '—',
      doctor_name:      doctor?.name || 'Unknown',
      doctor_id:        doctor?.id || this.form.doctor_id,
      specialization:   doctor?.specialization || '',
      department:       dept?.name || doctor?.department_name || '',
      appointment_date: this.form.appointment_date,
      appointment_time: this.form.appointment_time,
      reason:           this.form.reason || '',
      status:           'pending'
    };
    this.demo.add(newAppt);
  }
}
