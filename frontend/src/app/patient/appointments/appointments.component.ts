import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { DemoDataService } from '../../core/services/demo-data.service';

@Component({
  selector: 'app-patient-appointments',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrap">
      <div class="container">
        <div class="page-title">
          <h1>My Appointments</h1>
          <a routerLink="/patient/book-appointment" class="btn-new">+ Book New</a>
        </div>
        <div class="table-card">
          <table *ngIf="appointments.length; else empty">
            <thead>
              <tr><th>Doctor</th><th>Specialization</th><th>Department</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of appointments">
                <td>Dr. {{ a.doctor_name }}</td>
                <td>{{ a.specialization }}</td>
                <td>{{ a.department }}</td>
                <td>{{ a.appointment_date | date }}</td>
                <td>{{ a.appointment_time }}</td>
                <td><span class="badge" [class]="a.status">{{ a.status }}</span></td>
                <td>
                  <button *ngIf="a.status === 'pending'" class="btn-cancel" (click)="cancel(a.id)">Cancel</button>
                </td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty>
            <div class="empty-state">
              <p>📅 No appointments found.</p>
              <a routerLink="/patient/book-appointment" class="btn-new">Book your first appointment</a>
            </div>
          </ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 1100px; margin: auto; }
    .page-title { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .page-title h1 { color: #1a237e; }
    .btn-new { background: #1976d2; color: #fff; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; }
    .table-card { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f5f7fa; padding: 12px; text-align: left; font-size: .85rem; color: #666; }
    td { padding: 12px; border-bottom: 1px solid #f0f0f0; font-size: .9rem; }
    .badge { padding: 4px 10px; border-radius: 12px; font-size: .8rem; font-weight: 600; text-transform: capitalize; }
    .badge.pending { background: #fff3e0; color: #e65100; }
    .badge.confirmed { background: #e8f5e9; color: #2e7d32; }
    .badge.completed { background: #e3f2fd; color: #1565c0; }
    .badge.cancelled { background: #ffebee; color: #c62828; }
    .btn-cancel { background: #ffebee; color: #c62828; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: .85rem; }
    .empty-state { text-align: center; padding: 40px; color: #666; }
    .empty-state p { font-size: 1.1rem; margin-bottom: 16px; }
  `]
})
export class PatientAppointmentsComponent implements OnInit {
  appointments: any[] = [];
  constructor(private api: ApiService) {}

  ngOnInit() {
    // Load demo appointments from localStorage first
    const stored = localStorage.getItem('demo_appointments');
    if (stored) this.appointments = JSON.parse(stored);

    this.api.getMyAppointments().subscribe(a => {
      if (a?.length) this.appointments = a;
    });
  }

  cancel(id: number) {
    if (confirm('Cancel this appointment?')) {
      this.api.cancelAppointment(id).subscribe({
        next: () => this.updateStatus(id, 'cancelled'),
        error: () => this.updateStatus(id, 'cancelled') // demo mode
      });
    }
  }

  private updateStatus(id: number, status: string) {
    this.appointments = this.appointments.map(a => a.id === id ? { ...a, status } : a);
    localStorage.setItem('demo_appointments', JSON.stringify(this.appointments));
  }
}
