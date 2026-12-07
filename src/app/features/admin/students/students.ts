import { Component, computed, inject, signal } from '@angular/core';
import { Register } from '../../auth/register/register';
import { AuthService, RegisterData } from '../../../core/services/auth';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [],
  templateUrl: './students.html',
  styleUrls: ['../instructors/instructors.css', './students.css'],
})
export class Students {
  private auth = inject(AuthService);

  students = signal<RegisterData[]>(this.auth.getStudents());
  search = signal('');

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return this.students();
    return this.students().filter(
      (s) => s.fullName.toLowerCase().includes(q) || s.email.toLowerCase().includes(q),
    );
  });
  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  remove(email: string) {
    if (!confirm('هل تريد حذف هذا الطالب؟')) return;

    this.auth.removeStudent(email);
    this.students.set(this.auth.getStudents());
  }
}
