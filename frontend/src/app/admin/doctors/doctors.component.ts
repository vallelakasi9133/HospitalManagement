import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <div class="page-title">
          <h1>Manage Doctors</h1>
          <button class="btn-add" (click)="showForm = !showForm">{{ showForm ? 'Cancel' : '+ Add Doctor' }}</button>
        </div>

        <!-- Add Doctor Form -->
        <div class="form-card" *ngIf="showForm">
          <h2>Add New Doctor</h2>
          <form (ngSubmit)="createDoctor()" #f="ngForm">
            <div class="form-row">
              <div class="form-group"><label>Full Name *</label><input type="text" [(ngModel)]="form.name" name="name" required></div>
              <div class="form-group"><label>Email *</label><input type="email" [(ngModel)]="form.email" name="email" required></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Password *</label><input type="password" [(ngModel)]="form.password" name="password" required></div>
              <div class="form-group"><label>Phone</label><input type="tel" [(ngModel)]="form.phone" name="phone"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Department</label>
                <select [(ngModel)]="form.department_id" name="dept">
                  <option value="">Select</option>
                  <option *ngFor="let d of departments" [value]="d.id">{{ d.name }}</option>
                </select>
              </div>
              <div class="form-group"><label>Specialization *</label><input type="text" [(ngModel)]="form.specialization" name="spec" required></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Qualification</label><input type="text" [(ngModel)]="form.qualification" name="qual"></div>
              <div class="form-group"><label>Experience (years)</label><input type="number" [(ngModel)]="form.experience_years" name="exp"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>Consultation Fee ($)</label><input type="number" [(ngModel)]="form.consultation_fee" name="fee"></div>
              <div class="form-group"><label>Gender</label>
                <select [(ngModel)]="form.gender" name="gender">
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>
            <div class="form-group"><label>Bio</label><textarea [(ngModel)]="form.bio" name="bio" rows="2"></textarea></div>
            <p class="error" *ngIf="error">{{ error }}</p>
            <p class="success" *ngIf="success">{{ success }}</p>
            <button type="submit" class="btn-submit" [disabled]="loading">{{ loading ? 'Saving...' : 'Add Doctor' }}</button>
          </form>
        </div>

        <!-- Doctors Table -->
        <div class="table-card">
          <table *ngIf="doctors.length; else empty">
            <thead><tr><th>Name</th><th>Specialization</th><th>Department</th><th>Experience</th><th>Fee</th><th>Actions</th></tr></thead>
            <tbody>
              <tr *ngFor="let d of doctors">
                <td>Dr. {{ d.name }}</td>
                <td>{{ d.specialization }}</td>
                <td>{{ d.department_name }}</td>
                <td>{{ d.experience_years }} yrs</td>
                <td>{{ '$' + d.consultation_fee }}</td>
                <td><button class="btn-delete" (click)="deleteDoctor(d.id)">Delete</button></td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty><div class="empty-state"><p>No doctors found.</p></div></ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 1100px; margin: auto; }
    .page-title { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .page-title h1 { color: #1a237e; }
    .btn-add { background: #7b1fa2; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 600; }
    .form-card { background: #fff; border-radius: 16px; padding: 28px; margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
    .form-card h2 { color: #1a237e; margin-bottom: 20px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 16px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 6px; font-size: .85rem; }
    .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .9rem; outline: none; box-sizing: border-box; }
    .form-group input:focus, .form-group select:focus { border-color: #7b1fa2; }
    .error { color: #e53935; font-size: .9rem; margin-bottom: 12px; }
    .success { color: #2e7d32; font-size: .9rem; margin-bottom: 12px; }
    .btn-submit { background: #7b1fa2; color: #fff; border: none; padding: 12px 32px; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; }
    .table-card { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f5f7fa; padding: 12px; text-align: left; font-size: .85rem; color: #666; }
    td { padding: 12px; border-bottom: 1px solid #f0f0f0; font-size: .9rem; }
    .btn-delete { background: #ffebee; color: #c62828; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: .85rem; }
    .empty-state { text-align: center; padding: 40px; color: #666; }
  `]
})
export class AdminDoctorsComponent implements OnInit {
  doctors: any[] = [];
  departments: any[] = [];
  form: any = {};
  showForm = false;
  error = '';
  success = '';
  loading = false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getDoctors().subscribe(d => this.doctors = d);
    this.api.getDepartments().subscribe(d => this.departments = d);
  }

  createDoctor() {
    this.error = '';
    this.loading = true;
    this.api.createDoctor(this.form).subscribe({
      next: () => {
        this.success = 'Doctor added successfully!';
        this.form = {};
        this.showForm = false;
        this.api.getDoctors().subscribe(d => this.doctors = d);
        this.loading = false;
      },
      error: (err) => { this.error = err.error?.message || 'Failed'; this.loading = false; }
    });
  }

  deleteDoctor(id: number) {
    if (confirm('Deactivate this doctor?')) {
      this.api.deleteDoctor(id).subscribe(() => {
        this.doctors = this.doctors.filter(d => d.id !== id);
      });
    }
  }
}
