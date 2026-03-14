import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-admin-departments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-wrap">
      <div class="container">
        <div class="page-title">
          <h1>Manage Departments</h1>
          <button class="btn-add" (click)="showForm = !showForm">{{ showForm ? 'Cancel' : '+ Add Department' }}</button>
        </div>
        <div class="form-card" *ngIf="showForm">
          <form (ngSubmit)="save()">
            <div class="form-row">
              <div class="form-group"><label>Name *</label><input type="text" [(ngModel)]="form.name" name="name" required></div>
              <div class="form-group"><label>Icon (Material icon name)</label><input type="text" [(ngModel)]="form.icon" name="icon"></div>
            </div>
            <div class="form-group"><label>Description</label><textarea [(ngModel)]="form.description" name="desc" rows="2"></textarea></div>
            <p class="success" *ngIf="success">{{ success }}</p>
            <button type="submit" class="btn-submit">{{ editing ? 'Update' : 'Add' }} Department</button>
          </form>
        </div>
        <div class="table-card">
          <table *ngIf="departments.length; else empty">
            <thead><tr><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              <tr *ngFor="let d of departments">
                <td>{{ d.name }}</td>
                <td>{{ d.description }}</td>
                <td>
                  <button class="btn-edit" (click)="edit(d)">Edit</button>
                  <button class="btn-delete" (click)="remove(d.id)">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
          <ng-template #empty><div class="empty-state"><p>No departments found.</p></div></ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrap { background: #f5f7fa; min-height: calc(100vh - 128px); padding: 40px 20px; }
    .container { max-width: 900px; margin: auto; }
    .page-title { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .page-title h1 { color: #1a237e; }
    .btn-add { background: #7b1fa2; color: #fff; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 600; }
    .form-card { background: #fff; border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 16px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 6px; font-size: .85rem; }
    .form-group input, .form-group textarea { width: 100%; padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .9rem; outline: none; box-sizing: border-box; }
    .success { color: #2e7d32; font-size: .9rem; margin-bottom: 12px; }
    .btn-submit { background: #7b1fa2; color: #fff; border: none; padding: 10px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; }
    .table-card { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f5f7fa; padding: 12px; text-align: left; font-size: .85rem; color: #666; }
    td { padding: 12px; border-bottom: 1px solid #f0f0f0; font-size: .9rem; }
    .btn-edit { background: #e3f2fd; color: #1565c0; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: .85rem; margin-right: 8px; }
    .btn-delete { background: #ffebee; color: #c62828; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: .85rem; }
    .empty-state { text-align: center; padding: 40px; color: #666; }
  `]
})
export class AdminDepartmentsComponent implements OnInit {
  departments: any[] = [];
  form: any = {};
  showForm = false;
  editing = false;
  success = '';

  constructor(private api: ApiService) {}

  ngOnInit() { this.api.getDepartments().subscribe(d => this.departments = d); }

  edit(d: any) {
    this.form = { ...d };
    this.editing = true;
    this.showForm = true;
  }

  save() {
    const obs = this.editing
      ? this.api.updateDepartment(this.form.id, this.form)
      : this.api.createDepartment(this.form);
    obs.subscribe(() => {
      this.success = `Department ${this.editing ? 'updated' : 'created'}!`;
      this.form = {};
      this.editing = false;
      this.showForm = false;
      this.api.getDepartments().subscribe(d => this.departments = d);
      setTimeout(() => this.success = '', 3000);
    });
  }

  remove(id: number) {
    if (confirm('Delete this department?')) {
      this.api.deleteDepartment(id).subscribe(() => {
        this.departments = this.departments.filter(d => d.id !== id);
      });
    }
  }
}
