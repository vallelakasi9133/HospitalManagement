import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { DemoDataService } from '../../core/services/demo-data.service';

@Component({
  selector: 'app-admin-appointments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>All Appointments</h1>
        <div class="table-card">
          <table *ngIf="appointments.length; else empty">
            <thead><tr><th>Patient</th><th>Doctor</th><th>Department</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
            <tbody>
              <tr *ngFor="let a of appointments">
                <td>{{ a.patient_name }}</td>
                <td>Dr. {{ a.doctor_name }}</td>
                <td>{{ a.department }}</td>
                <td>{{ a.appointment_date | date }}</td>
                <td>{{ a.appointment_time }}</td>
                <td><span class="badge" [class]="a.status">{{ a.status }}</span></td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty><div class="empty-state"><p>No appointments found.</p></div></ng-template>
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
    .empty-state { text-align: center; padding: 40px; color: #666; }
  `]
})
export class AdminAppointmentsComponent implements OnInit {
  appointments: any[] = [];
  constructor(private api: ApiService, private demo: DemoDataService) {}

  ngOnInit() {
    this.appointments = this.demo.getAll();
    this.api.getAllAppointments().subscribe(a => { if (a?.length) this.appointments = a; });
  }
}
