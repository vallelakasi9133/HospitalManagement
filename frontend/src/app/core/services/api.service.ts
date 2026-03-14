import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StaticDataService } from './static-data.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient, private static$: StaticDataService) {}

  // ── Doctors ──────────────────────────────────────────────────────────────
  getDoctors(filters?: { department?: number; specialization?: string }): Observable<any[]> {
    let params = new HttpParams();
    if (filters?.department) params = params.set('department', filters.department);
    if (filters?.specialization) params = params.set('specialization', filters.specialization);
    return this.http.get<any[]>(`${this.base}/doctors`, { params }).pipe(
      catchError(() => of(this.static$.doctors))
    );
  }

  getDoctorById(id: number): Observable<any> {
    return this.http.get(`${this.base}/doctors/${id}`).pipe(
      catchError(() => of(this.static$.doctors.find(d => d.id === id)))
    );
  }

  getDoctorProfile(): Observable<any> {
    return this.http.get(`${this.base}/doctors/profile`);
  }

  createDoctor(data: any): Observable<any> {
    return this.http.post(`${this.base}/doctors`, data);
  }

  updateDoctor(id: number, data: any): Observable<any> {
    return this.http.put(`${this.base}/doctors/${id}`, data);
  }

  deleteDoctor(id: number): Observable<any> {
    return this.http.delete(`${this.base}/doctors/${id}`);
  }

  // ── Departments ──────────────────────────────────────────────────────────
  getDepartments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/departments`).pipe(
      catchError(() => of(this.static$.departments))
    );
  }

  createDepartment(data: any): Observable<any> {
    return this.http.post(`${this.base}/departments`, data);
  }

  updateDepartment(id: number, data: any): Observable<any> {
    return this.http.put(`${this.base}/departments/${id}`, data);
  }

  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.base}/departments/${id}`);
  }

  // ── Appointments ─────────────────────────────────────────────────────────
  bookAppointment(data: any): Observable<any> {
    return this.http.post(`${this.base}/appointments`, data);
  }

  getMyAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/appointments/my`).pipe(
      catchError(() => of([]))
    );
  }

  getDoctorAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/appointments/doctor`).pipe(
      catchError(() => of([]))
    );
  }

  getAllAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/appointments/all`).pipe(
      catchError(() => of([]))
    );
  }

  updateAppointmentStatus(id: number, status: string, notes?: string): Observable<any> {
    return this.http.put(`${this.base}/appointments/${id}/status`, { status, notes });
  }

  cancelAppointment(id: number): Observable<any> {
    return this.http.put(`${this.base}/appointments/${id}/cancel`, {});
  }

  // ── Patients ─────────────────────────────────────────────────────────────
  getAllPatients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/patients`).pipe(
      catchError(() => of([]))
    );
  }

  getMyPatientProfile(): Observable<any> {
    return this.http.get(`${this.base}/patients/me`);
  }

  updatePatientProfile(data: any): Observable<any> {
    return this.http.put(`${this.base}/patients/me`, data);
  }

  // ── Prescriptions ────────────────────────────────────────────────────────
  createPrescription(data: any): Observable<any> {
    return this.http.post(`${this.base}/prescriptions`, data);
  }

  getMyPrescriptions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/prescriptions/my`).pipe(
      catchError(() => of([]))
    );
  }

  // ── Reports ──────────────────────────────────────────────────────────────
  uploadReport(formData: FormData): Observable<any> {
    return this.http.post(`${this.base}/reports`, formData);
  }

  getMyReports(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/reports/my`).pipe(
      catchError(() => of([]))
    );
  }

  getAllReports(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/reports/all`).pipe(
      catchError(() => of([]))
    );
  }

  getReportDownloadUrl(id: number): string {
    return `${this.base}/reports/${id}/download`;
  }

  // ── Services ─────────────────────────────────────────────────────────────
  getServices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/services`).pipe(
      catchError(() => of(this.static$.services))
    );
  }

  createService(data: any): Observable<any> {
    return this.http.post(`${this.base}/services`, data);
  }

  updateService(id: number, data: any): Observable<any> {
    return this.http.put(`${this.base}/services/${id}`, data);
  }

  deleteService(id: number): Observable<any> {
    return this.http.delete(`${this.base}/services/${id}`);
  }

  // ── Feedback / Stats ─────────────────────────────────────────────────────
  submitFeedback(data: any): Observable<any> {
    return this.http.post(`${this.base}/feedback`, data);
  }

  getDoctorFeedback(doctorId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/feedback/doctor/${doctorId}`).pipe(
      catchError(() => of([]))
    );
  }

  getAdminStats(): Observable<any> {
    return this.http.get(`${this.base}/feedback/stats`).pipe(
      catchError(() => of({ totalPatients: 1240, totalDoctors: 8, totalAppointments: 3560, pendingAppointments: 24 }))
    );
  }
}
