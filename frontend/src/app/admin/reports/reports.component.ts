import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>All Medical Reports</h1>
        <div class="table-card">
          <table *ngIf="reports.length; else empty">
            <thead><tr><th>Title</th><th>Patient</th><th>Doctor</th><th>Type</th><th>Date</th><th>Download</th></tr></thead>
            <tbody>
              <tr *ngFor="let r of reports">
                <td>{{ r.title }}</td>
                <td>{{ r.patient_name }}</td>
                <td>{{ r.doctor_name || '—' }}</td>
                <td>{{ r.report_type || '—' }}</td>
                <td>{{ r.created_at | date }}</td>
                <td>
                  <a *ngIf="r.file_path" [href]="getUrl(r.id)" class="btn-dl" target="_blank">⬇</a>
                  <span *ngIf="!r.file_path" class="no-file">—</span>
                </td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty><div class="empty-state"><p>No reports found.</p></div></ng-template>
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
    .btn-dl { background: #1976d2; color: #fff; padding: 6px 12px; border-radius: 6px; text-decoration: none; font-size: .85rem; }
    .no-file { color: #999; }
    .empty-state { text-align: center; padding: 40px; color: #666; }
  `]
})
export class AdminReportsComponent implements OnInit {
  reports: any[] = [];
  constructor(private api: ApiService) {}
  ngOnInit() { this.api.getAllReports().subscribe(r => this.reports = r); }
  getUrl(id: number) { return this.api.getReportDownloadUrl(id); }
}
