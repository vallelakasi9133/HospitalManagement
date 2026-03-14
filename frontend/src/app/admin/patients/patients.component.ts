import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-patients',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>All Patients</h1>
        <div class="table-card">
          <table *ngIf="patients.length; else empty">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Gender</th><th>Blood Group</th><th>Registered</th></tr></thead>
            <tbody>
              <tr *ngFor="let p of patients">
                <td>{{ p.name }}</td>
                <td>{{ p.email }}</td>
                <td>{{ p.phone || '—' }}</td>
                <td>{{ p.gender || '—' }}</td>
                <td>{{ p.blood_group || '—' }}</td>
                <td>{{ p.created_at | date }}</td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty><div class="empty-state"><p>No patients found.</p></div></ng-template>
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
    .empty-state { text-align: center; padding: 40px; color: #666; }
  `]
})
export class AdminPatientsComponent implements OnInit {
  patients: any[] = [];
  constructor(private api: ApiService) {}
  ngOnInit() { this.api.getAllPatients().subscribe(p => this.patients = p); }
}
