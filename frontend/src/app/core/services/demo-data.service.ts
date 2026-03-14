import { Injectable } from '@angular/core';

const KEY = 'demo_appointments';

@Injectable({ providedIn: 'root' })
export class DemoDataService {

  getAll(): any[] {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  }

  save(appointments: any[]): void {
    localStorage.setItem(KEY, JSON.stringify(appointments));
  }

  add(appt: any): void {
    const list = this.getAll();
    list.unshift(appt);
    this.save(list);
  }

  updateStatus(id: number, status: string): void {
    const list = this.getAll().map(a => a.id === id ? { ...a, status } : a);
    this.save(list);
  }

  /** Filter by doctor name (for doctor view) */
  getForDoctor(doctorName: string): any[] {
    const all = this.getAll();
    if (!doctorName) return all;
    return all.filter(a =>
      a.doctor_name?.toLowerCase().includes(doctorName.toLowerCase().replace('dr. ', ''))
    );
  }

  getStats() {
    const all = this.getAll();
    return {
      totalAppointments: all.length,
      pendingAppointments: all.filter(a => a.status === 'pending').length,
      totalPatients: 1240,
      totalDoctors: 8
    };
  }
}
