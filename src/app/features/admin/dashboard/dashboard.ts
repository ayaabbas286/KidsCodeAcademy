import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
interface Stat {
  title: string;
  value: number;
  note: string;
  icon: string;
  theme: 'blue' | 'green' | 'orange' | 'purple';
}
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private auth = inject(AuthService);
  name = this.auth.name;

  studentsCount = this.auth.getStudents().length;
  instructorsCount = this.auth.getInstructors().length;
  // All numbers below are fake for now. Later they will come from the backend.
  stats: Stat[] = [
    {
      title: 'إجمالي الطلاب',
      value: this.studentsCount,
      note: '↑ 12% هذا الشهر',
      icon: 'pi pi-users',
      theme: 'blue',
    },
    {
      title: 'المدرّسون',
      value: this.instructorsCount,
      note: '14 مدرس نشط',
      icon: 'pi pi-user',
      theme: 'green',
    },
    {
      title: 'المجموعات',
      value: 24,
      note: '6 مجموعات جديدة',
      icon: 'pi pi-sitemap',
      theme: 'orange',
    },
    {
      title: 'البرامج التعليمية',
      value: 8,
      note: '3 برامج متاحة',
      icon: 'pi pi-book',
      theme: 'purple',
    },
  ];

  // Student growth (one number per month, max 100)
  yAxis = [100, 75, 50, 25, 0];
  months = [
    { label: 'يناير', value: 40 },
    { label: 'فبراير', value: 55 },
    { label: 'مارس', value: 55 },
    { label: 'أبريل', value: 62 },
    { label: 'مايو', value: 52 },
    { label: 'يونيو', value: 64 },
    { label: 'يوليو', value: 66 },
    { label: 'أغسطس', value: 78 },
    { label: 'سبتمبر', value: 90 },
    { label: 'أكتوبر', value: 78 },
    { label: 'نوفمبر', value: 78 },
    { label: 'ديسمبر', value: 55 },
  ];

  // Students per program (percentages must add up to 100)
  distribution = [
    { label: 'Scratch للأطفال', percent: 35, color: '#4c7cf3' },
    { label: 'Web Development', percent: 25, color: '#17b890' },
    { label: 'Game Development', percent: 20, color: '#ffb02e' },
    { label: 'AI & Robotics', percent: 15, color: '#8a5cf6' },
    { label: 'أخرى', percent: 5, color: '#ff6fa5' },
  ];

  // Builds the colors of the donut chart from the list above
  donutGradient = this.buildGradient();

  latestStudents = [
    {
      name: 'محمد أحمد',
      initials: 'MA',
      color: '#8a9cff',
      program: 'المستكشف الصغير',
      date: '28 نوفمبر 2026',
      status: 'active',
    },
    {
      name: 'سارة محمود',
      initials: 'SM',
      color: '#c58bff',
      program: 'المبرمج المبتدئ',
      date: '27 نوفمبر 2026',
      status: 'active',
    },
    {
      name: 'عمر خالد',
      initials: 'OK',
      color: '#ff9d6b',
      program: 'Web Development',
      date: '26 نوفمبر 2026',
      status: 'review',
    },
    {
      name: 'ليلى مصطفى',
      initials: 'LM',
      color: '#3fcf9b',
      program: 'Game Development',
      date: '25 نوفمبر 2026',
      status: 'active',
    },
  ];

  upcomingSessions = [
    { time: '10:00 صباحاً', title: 'المجموعة الأولى', instructor: 'أ. أحمد محمد', theme: 'blue' },
    { time: '12:00 مساءً', title: 'Web Development', instructor: 'أ. سارة علي', theme: 'green' },
    { time: '02:00 مساءً', title: 'Game Development', instructor: 'أ. عمر حسن', theme: 'purple' },
  ];

  private buildGradient(): string {
    let start = 0;

    const parts = this.distribution.map((d) => {
      const end = start + d.percent;
      const part = `${d.color} ${start}% ${end}%`;
      start = end;
      return part;
    });

    return `conic-gradient(${parts.join(', ')})`;
  }
}
