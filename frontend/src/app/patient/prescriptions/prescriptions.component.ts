import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-patient-prescriptions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <h1>My Prescriptions</h1>
        <div class="prescriptions-list" *ngIf="prescriptions.length; else empty">
          <div class="prescription-card" *ngFor="let p of prescriptions">
            <div class="rx-header">
              <div>
                <h3>Dr. {{ p.doctor_name }}</h3>
                <span class="spec">{{ p.specialization }}</span>
              </div>
              <span class="date">{{ p.appointment_date | date }}</span>
            </div>
            <div class="rx-body">
              <div class="rx-section">
                <label>Diagnosis</label>
                <p>{{ p.diagnosis }}</p>
              </div>
              <div class="rx-section">
                <label>Medicines</label>
                <p>{{ p.medicines }}</p>
              </div>
              <div class="rx-section" *ngIf="p.instructions">
                <label>Instructions</label>
                <p>{{ p.instructions }}</p>
              </div>
            </div>
          </div>
        </div>
        <ng-template #empty>
          <div class="empty-state"><p>💊 No prescriptions found.</p></div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 900px; margin: auto; }
    h1 { color: #1a237e; margin-bottom: 24px; }
    .prescription-card { background: #fff; border-radius: 16px; padding: 24px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,.06); border-left: 4px solid #1976d2; }
    .rx-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #f0f0f0; }
    .rx-header h3 { color: #1a237e; margin-bottom: 4px; }
    .spec { color: #1976d2; font-size: .85rem; }
    .date { color: #666; font-size: .85rem; }
    .rx-section { margin-bottom: 16px; }
    .rx-section label { display: block; font-weight: 700; color: #333; font-size: .85rem; margin-bottom: 4px; text-transform: uppercase; letter-spacing: .5px; }
    .rx-section p { color: #555; line-height: 1.6; white-space: pre-line; }
    .empty-state { text-align: center; padding: 60px; color: #666; font-size: 1.1rem; }
  `]
})
export class PatientPrescriptionsComponent implements OnInit {
  prescriptions: any[] = [];
  constructor(private api: ApiService) {}
  ngOnInit() { this.api.getMyPrescriptions().subscribe(p => this.prescriptions = p); }
}
