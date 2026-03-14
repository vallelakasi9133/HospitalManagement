import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { StaticDataService } from '../../core/services/static-data.service';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Our Doctors</h1>
        <p>Meet our team of experienced medical professionals</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <!-- Filters -->
        <div class="filters">
          <select [(ngModel)]="selectedDept" (change)="filterDoctors()" class="filter-select">
            <option value="">All Departments</option>
            <option *ngFor="let d of departments" [value]="d.id">{{ d.name }}</option>
          </select>
          <input type="text" [(ngModel)]="searchSpec" (input)="filterDoctors()" placeholder="Search by specialization..." class="filter-input">
        </div>

        <div class="doctors-grid" *ngIf="filtered.length; else noResults">
          <div class="doctor-card" *ngFor="let doc of filtered">
            <div class="doctor-avatar">
              <img *ngIf="doc.profile_image" [src]="doc.profile_image" [alt]="doc.name">
              <div *ngIf="!doc.profile_image" class="avatar-placeholder">{{ doc.name[0] }}</div>
            </div>
            <div class="doctor-info">
              <h3>Dr. {{ doc.name }}</h3>
              <p class="specialization">{{ doc.specialization }}</p>
              <p class="department">{{ doc.department_name }}</p>
              <div class="doctor-meta">
                <span>🎓 {{ doc.qualification }}</span>
                <span>⏱ {{ doc.experience_years }} yrs exp</span>
              </div>
              <p class="fee">Consultation: {{ '$' + doc.consultation_fee }}</p>
              <a routerLink="/patient/book-appointment" [queryParams]="{doctorId: doc.id}" class="btn-book">Book Appointment</a>
            </div>
          </div>
        </div>
        <ng-template #noResults>
          <p class="no-results">No doctors found matching your criteria.</p>
        </ng-template>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: linear-gradient(135deg, #1565c0, #0d47a1); color: #fff; padding: 60px 20px; text-align: center; }
    .page-header h1 { font-size: 2.5rem; margin-bottom: 8px; }
    .container { max-width: 1200px; margin: auto; }
    .section { padding: 60px 20px; }
    .filters { display: flex; gap: 16px; margin-bottom: 40px; flex-wrap: wrap; }
    .filter-select, .filter-input { padding: 10px 16px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .95rem; outline: none; transition: border-color .2s; }
    .filter-select:focus, .filter-input:focus { border-color: #1976d2; }
    .filter-input { flex: 1; min-width: 200px; }
    .doctors-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; }
    .doctor-card { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,.08); transition: transform .2s; }
    .doctor-card:hover { transform: translateY(-4px); }
    .doctor-avatar { height: 200px; background: linear-gradient(135deg, #e3f2fd, #bbdefb); display: flex; align-items: center; justify-content: center; }
    .doctor-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .avatar-placeholder { width: 80px; height: 80px; background: #1976d2; color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 700; }
    .doctor-info { padding: 20px; }
    .doctor-info h3 { font-size: 1.1rem; color: #1a237e; margin-bottom: 4px; }
    .specialization { color: #1976d2; font-weight: 600; font-size: .9rem; margin-bottom: 2px; }
    .department { color: #666; font-size: .85rem; margin-bottom: 12px; }
    .doctor-meta { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 8px; }
    .doctor-meta span { font-size: .8rem; color: #555; background: #f5f5f5; padding: 4px 8px; border-radius: 12px; }
    .fee { color: #2e7d32; font-weight: 600; font-size: .9rem; margin-bottom: 16px; }
    .btn-book { display: block; background: #1976d2; color: #fff; text-align: center; padding: 10px; border-radius: 8px; text-decoration: none; font-weight: 600; transition: background .2s; }
    .btn-book:hover { background: #1565c0; }
    .no-results { text-align: center; color: #666; padding: 40px; }
  `]
})
export class DoctorsComponent implements OnInit {
  doctors: any[] = [];
  filtered: any[] = [];
  departments: any[] = [];
  selectedDept = '';
  searchSpec = '';

  constructor(private api: ApiService, private staticData: StaticDataService, private route: ActivatedRoute) {}

  ngOnInit() {
    // Load static data immediately
    this.doctors = this.staticData.doctors;
    this.filtered = this.staticData.doctors;
    this.departments = this.staticData.departments;

    // Try API refresh
    this.api.getDoctors().subscribe(d => { if (d?.length) { this.doctors = d; this.filterDoctors(); } });
    this.api.getDepartments().subscribe(d => { if (d?.length) this.departments = d; });

    // Support ?department= query param
    this.route.queryParams.subscribe(p => {
      if (p['department']) { this.selectedDept = p['department']; this.filterDoctors(); }
    });
  }

  filterDoctors() {
    this.filtered = this.doctors.filter(d => {
      const deptMatch = !this.selectedDept || d.department_id == this.selectedDept;
      const specMatch = !this.searchSpec || d.specialization?.toLowerCase().includes(this.searchSpec.toLowerCase());
      return deptMatch && specMatch;
    });
  }
}
