import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { DemoDataService } from '../../core/services/demo-data.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-doctor-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>Scheduled Appointments</h1>
        <div class="table-card">
          <table *ngIf="appointments.length; else empty">
            <thead>
              <tr><th>Patient</th><th>Phone</th><th>Date</th><th>Time</th><th>Reason</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of appointments">
                <td>{{ a.patient_name }}</td>
                <td>{{ a.phone }}</td>
                <td>{{ a.appointment_date | date }}</td>
                <td>{{ a.appointment_time }}</td>
                <td>{{ a.reason || '—' }}</td>
                <td><span class="badge" [class]="a.status">{{ a.status }}</span></td>
                <td class="actions">
                  <button *ngIf="a.status === 'pending'" class="btn-confirm" (click)="updateStatus(a, 'confirmed')">Confirm</button>
                  <a *ngIf="a.status === 'confirmed'" routerLink="/doctor/prescriptions" [queryParams]="{appointmentId: a.id, patientId: a.patient_id}" class="btn-rx">Add Rx</a>
                </td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty><div class="empty-state"><p>📅 No appointments scheduled.</p></div></ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 1100px; margin: auto; }
    h1 { color: #1a237e; margin-bottom: 24px; }
    .table-card { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f5f7fa; padding: 12px; text-align: left; font-size: .85rem; color: #666; }
    td { padding: 12px; border-bottom: 1px solid #f0f0f0; font-size: .9rem; }
    .badge { padding: 4px 10px; border-radius: 12px; font-size: .8rem; font-weight: 600; text-transform: capitalize; }
    .badge.pending { background: #fff3e0; color: #e65100; } .badge.confirmed { background: #e8f5e9; color: #2e7d32; } .badge.completed { background: #e3f2fd; color: #1565c0; } .badge.cancelled { background: #ffebee; color: #c62828; }
    .actions { display: flex; gap: 8px; }
    .btn-confirm { background: #e8f5e9; color: #2e7d32; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: .85rem; font-weight: 600; }
    .btn-rx { background: #e3f2fd; color: #1565c0; padding: 6px 12px; border-radius: 6px; text-decoration: none; font-size: .85rem; font-weight: 600; }
    .empty-state { text-align: center; padding: 40px; color: #666; }
  `]
})
export class DoctorAppointmentsComponent implements OnInit {
  appointments: any[] = [];
  constructor(private api: ApiService, private demo: DemoDataService, private auth: AuthService) {}

  ngOnInit() {
    // Load from demo store immediately
    const doctorName = this.auth.currentUser?.name || '';
    this.appointments = this.demo.getForDoctor(doctorName);

    this.api.getDoctorAppointments().subscribe(a => {
      if (a?.length) this.appointments = a;
    });
  }

  updateStatus(appt: any, status: string) {
    this.api.updateAppointmentStatus(appt.id, status).subscribe({
      next: () => this.applyStatus(appt, status),
      error: () => this.applyStatus(appt, status)
    });
  }

  private applyStatus(appt: any, status: string) {
    appt.status = status;
    this.demo.updateStatus(appt.id, status);
  }
}
