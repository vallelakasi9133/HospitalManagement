import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-patient-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>Medical Reports</h1>
        <div class="reports-grid" *ngIf="reports.length; else empty">
          <div class="report-card" *ngFor="let r of reports">
            <div class="report-icon">📋</div>
            <div class="report-info">
              <h3>{{ r.title }}</h3>
              <p class="type">{{ r.report_type }}</p>
              <p class="doctor" *ngIf="r.doctor_name">By Dr. {{ r.doctor_name }}</p>
              <p class="date">{{ r.created_at | date }}</p>
              <p class="notes" *ngIf="r.notes">{{ r.notes }}</p>
            </div>
            <a *ngIf="r.file_path" [href]="getDownloadUrl(r.id)" class="btn-download" target="_blank">⬇ Download</a>
          </div>
        </div>
        <ng-template #empty>
          <div class="empty-state"><p>📁 No medical reports found.</p></div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 900px; margin: auto; }
    h1 { color: #1a237e; margin-bottom: 24px; }
    .reports-grid { display: flex; flex-direction: column; gap: 16px; }
    .report-card { background: #fff; border-radius: 16px; padding: 20px 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); display: flex; align-items: center; gap: 20px; }
    .report-icon { font-size: 2.5rem; }
    .report-info { flex: 1; }
    .report-info h3 { color: #1a237e; margin-bottom: 4px; }
    .type { color: #1976d2; font-size: .85rem; font-weight: 600; margin-bottom: 4px; }
    .doctor, .date { color: #666; font-size: .85rem; }
    .notes { color: #555; font-size: .9rem; margin-top: 8px; }
    .btn-download { background: #1976d2; color: #fff; padding: 8px 16px; border-radius: 8px; text-decoration: none; font-size: .85rem; font-weight: 600; white-space: nowrap; }
    .empty-state { text-align: center; padding: 60px; color: #666; font-size: 1.1rem; }
  `]
})
export class PatientReportsComponent implements OnInit {
  reports: any[] = [];
  constructor(private api: ApiService) {}
  ngOnInit() { this.api.getMyReports().subscribe(r => this.reports = r); }
  getDownloadUrl(id: number) { return this.api.getReportDownloadUrl(id); }
}
