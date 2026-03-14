import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { StaticDataService } from '../../core/services/static-data.service';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Our Departments</h1>
        <p>Specialized care across all medical disciplines</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="dept-grid">
          <div class="dept-card" *ngFor="let d of departments">
            <div class="dept-icon">{{ d.icon }}</div>
            <h3>{{ d.name }}</h3>
            <p>{{ d.description }}</p>
            <a routerLink="/doctors" [queryParams]="{department: d.id}" class="dept-link">View Doctors →</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: linear-gradient(135deg, #1565c0, #0d47a1); color: #fff; padding: 60px 20px; text-align: center; }
    .page-header h1 { font-size: 2.5rem; margin-bottom: 8px; }
    .container { max-width: 1200px; margin: auto; }
    .section { padding: 60px 20px; }
    .dept-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }
    .dept-card { background: #fff; border-radius: 16px; padding: 32px 24px; box-shadow: 0 4px 16px rgba(0,0,0,.08); text-align: center; transition: transform .2s; }
    .dept-card:hover { transform: translateY(-4px); }
    .dept-icon { font-size: 3rem; margin-bottom: 16px; }
    .dept-card h3 { color: #1a237e; font-size: 1.2rem; margin-bottom: 12px; }
    .dept-card p { color: #666; font-size: .9rem; margin-bottom: 20px; line-height: 1.6; }
    .dept-link { color: #1976d2; font-weight: 600; text-decoration: none; }
    .dept-link:hover { text-decoration: underline; }
  `]
})
export class DepartmentsComponent implements OnInit {
  departments: any[] = [];
  constructor(private api: ApiService, private staticData: StaticDataService) {}
  ngOnInit() {
    this.departments = this.staticData.departments;
    this.api.getDepartments().subscribe(d => { if (d?.length) this.departments = d; });
  }
}
