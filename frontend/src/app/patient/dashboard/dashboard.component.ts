import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <div class="dash-header">
        <h1>Welcome, {{ auth.currentUser?.name }}</h1>
        <p>Manage your health records and appointments</p>
      </div>
      <div class="container">
        <!-- Stats -->
        <div class="stats-grid">
          <div class="stat-card blue">
            <span class="stat-icon">📅</span>
            <div><span class="stat-num">{{ appointments.length }}</span><span>Total Appointments</span></div>
          </div>
          <div class="stat-card green">
            <span class="stat-icon">⏳</span>
            <div><span class="stat-num">{{ pending }}</span><span>Pending</span></div>
          </div>
          <div class="stat-card purple">
            <span class="stat-icon">💊</span>
            <div><span class="stat-num">{{ prescriptions.length }}</span><span>Prescriptions</span></div>
          </div>
          <div class="stat-card orange">
            <span class="stat-icon">📋</span>
            <div><span class="stat-num">{{ reports.length }}</span><span>Reports</span></div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <h2>Quick Actions</h2>
          <div class="actions-grid">
            <a routerLink="/patient/book-appointment" class="action-card">
              <span>📅</span><span>Book Appointment</span>
            </a>
            <a routerLink="/patient/appointments" class="action-card">
              <span>📋</span><span>My Appointments</span>
            </a>
            <a routerLink="/patient/prescriptions" class="action-card">
              <span>💊</span><span>Prescriptions</span>
            </a>
            <a routerLink="/patient/reports" class="action-card">
              <span>📁</span><span>Medical Reports</span>
            </a>
          </div>
        </div>

        <!-- Recent Appointments -->
        <div class="recent-section">
          <h2>Recent Appointments</h2>
          <div class="table-wrap">
            <table *ngIf="appointments.length; else noAppt">
              <thead>
                <tr><th>Doctor</th><th>Department</th><th>Date</th><th>Time</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr *ngFor="let a of appointments.slice(0,5)">
                  <td>Dr. {{ a.doctor_name }}</td>
                  <td>{{ a.department }}</td>
                  <td>{{ a.appointment_date | date }}</td>
                  <td>{{ a.appointment_time }}</td>
                  <td><span class="badge" [class]="a.status">{{ a.status }}</span></td>
                </tr>
              </tbody>
            </table>
            <ng-template #noAppt><p class="empty">No appointments yet. <a routerLink="/patient/book-appointment">Book one now</a></p></ng-template>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { background: #f5f7fa; min-height: calc(100vh - 128px); }
    .dash-header { background: linear-gradient(135deg, #1565c0, #0d47a1); color: #fff; padding: 40px 20px; }
    .dash-header h1 { font-size: 1.8rem; margin-bottom: 4px; }
    .container { max-width: 1200px; margin: auto; padding: 32px 20px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 32px; }
    .stat-card { background: #fff; border-radius: 16px; padding: 24px; display: flex; align-items: center; gap: 16px; box-shadow: 0 2px 8px rgba(0,0,0,.06); border-left: 4px solid; }
    .stat-card.blue { border-color: #1976d2; }
    .stat-card.green { border-color: #2e7d32; }
    .stat-card.purple { border-color: #7b1fa2; }
    .stat-card.orange { border-color: #e65100; }
    .stat-icon { font-size: 2rem; }
    .stat-num { display: block; font-size: 1.8rem; font-weight: 700; color: #1a237e; }
    .stat-card span:last-child { font-size: .85rem; color: #666; }
    .quick-actions, .recent-section { background: #fff; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
    h2 { color: #1a237e; margin-bottom: 20px; font-size: 1.2rem; }
    .actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 16px; }
    .action-card { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px; background: #f5f7fa; border-radius: 12px; text-decoration: none; color: #1a237e; font-weight: 600; font-size: .9rem; transition: all .2s; }
    .action-card:hover { background: #e3f2fd; transform: translateY(-2px); }
    .action-card span:first-child { font-size: 1.8rem; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f5f7fa; padding: 12px; text-align: left; font-size: .85rem; color: #666; }
    td { padding: 12px; border-bottom: 1px solid #f0f0f0; font-size: .9rem; }
    .badge { padding: 4px 10px; border-radius: 12px; font-size: .8rem; font-weight: 600; text-transform: capitalize; }
    .badge.pending { background: #fff3e0; color: #e65100; }
    .badge.confirmed { background: #e8f5e9; color: #2e7d32; }
    .badge.completed { background: #e3f2fd; color: #1565c0; }
    .badge.cancelled { background: #ffebee; color: #c62828; }
    .empty { color: #666; text-align: center; padding: 20px; }
    .empty a { color: #1976d2; }
  `]
})
export class PatientDashboardComponent implements OnInit {
  appointments: any[] = [];
  prescriptions: any[] = [];
  reports: any[] = [];
  get pending() { return this.appointments.filter(a => a.status === 'pending').length; }

  constructor(public auth: AuthService, private api: ApiService) {}

  ngOnInit() {
    this.api.getMyAppointments().subscribe(a => this.appointments = a);
    this.api.getMyPrescriptions().subscribe(p => this.prescriptions = p);
    this.api.getMyReports().subscribe(r => this.reports = r);
  }
}
