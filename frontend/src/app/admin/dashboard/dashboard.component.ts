import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';
import { DemoDataService } from '../../core/services/demo-data.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <div class="dash-header">
        <h1>Admin Dashboard</h1>
        <p>Hospital Management Overview</p>
      </div>
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card blue"><span class="stat-icon">👥</span><div><span class="stat-num">{{ stats.totalPatients }}</span><span>Total Patients</span></div></div>
          <div class="stat-card green"><span class="stat-icon">👨‍⚕️</span><div><span class="stat-num">{{ stats.totalDoctors }}</span><span>Doctors</span></div></div>
          <div class="stat-card purple"><span class="stat-icon">📅</span><div><span class="stat-num">{{ stats.totalAppointments }}</span><span>Appointments</span></div></div>
          <div class="stat-card orange"><span class="stat-icon">⏳</span><div><span class="stat-num">{{ stats.pendingAppointments }}</span><span>Pending</span></div></div>
        </div>
        <div class="nav-cards">
          <a routerLink="/admin/doctors" class="nav-card"><span>👨‍⚕️</span><h3>Manage Doctors</h3><p>Add, edit, remove doctors</p></a>
          <a routerLink="/admin/patients" class="nav-card"><span>👥</span><h3>Manage Patients</h3><p>View all patient records</p></a>
          <a routerLink="/admin/appointments" class="nav-card"><span>📅</span><h3>Appointments</h3><p>View all appointments</p></a>
          <a routerLink="/admin/departments" class="nav-card"><span>🏥</span><h3>Departments</h3><p>Manage hospital departments</p></a>
          <a routerLink="/admin/services" class="nav-card"><span>⚕️</span><h3>Services</h3><p>Manage hospital services</p></a>
          <a routerLink="/admin/reports" class="nav-card"><span>📋</span><h3>Reports</h3><p>View all medical reports</p></a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { background: #f5f7fa; min-height: calc(100vh - 128px); }
    .dash-header { background: linear-gradient(135deg, #4a148c, #6a1b9a); color: #fff; padding: 40px 20px; }
    .dash-header h1 { font-size: 1.8rem; margin-bottom: 4px; }
    .container { max-width: 1200px; margin: auto; padding: 32px 20px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 32px; }
    .stat-card { background: #fff; border-radius: 16px; padding: 24px; display: flex; align-items: center; gap: 16px; box-shadow: 0 2px 8px rgba(0,0,0,.06); border-left: 4px solid; }
    .stat-card.blue { border-color: #1976d2; } .stat-card.green { border-color: #2e7d32; } .stat-card.purple { border-color: #7b1fa2; } .stat-card.orange { border-color: #e65100; }
    .stat-icon { font-size: 2rem; }
    .stat-num { display: block; font-size: 1.8rem; font-weight: 700; color: #1a237e; }
    .stat-card span:last-child { font-size: .85rem; color: #666; }
    .nav-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
    .nav-card { background: #fff; border-radius: 16px; padding: 28px; text-decoration: none; color: inherit; box-shadow: 0 2px 8px rgba(0,0,0,.06); transition: all .2s; border: 2px solid transparent; }
    .nav-card:hover { border-color: #7b1fa2; transform: translateY(-2px); }
    .nav-card span { font-size: 2.5rem; display: block; margin-bottom: 12px; }
    .nav-card h3 { color: #1a237e; margin-bottom: 6px; }
    .nav-card p { color: #666; font-size: .9rem; }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats: any = { totalPatients: 1240, totalDoctors: 8, totalAppointments: 0, pendingAppointments: 0 };
  constructor(public auth: AuthService, private api: ApiService, private demo: DemoDataService) {}

  ngOnInit() {
    // Seed stats from demo store
    const s = this.demo.getStats();
    this.stats = { ...this.stats, ...s };

    this.api.getAdminStats().subscribe({ next: s => this.stats = s, error: () => {} });
  }
}
