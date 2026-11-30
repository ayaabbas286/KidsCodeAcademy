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
  imports: [],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css','../../admin/dashboard/dashboard.css'],
})
export class Dashboard {
  name = inject(AuthService).name;

  // Fake data for now. Later it will come from the backend.
  stats: Stat[] = [
    {
      title: 'أبنائي',
      value: 2,
      note: 'مسجلين في الأكاديمية',
      icon: 'pi pi-users',
      theme: 'purple',
    },
    { title: 'برامج نشطة', value: 2, note: 'برنامج لكل طفل', icon: 'pi pi-book', theme: 'green' },
    {
      title: 'حصص تم حضورها',
      value: 18,
      note: 'هذا الشهر',
      icon: 'pi pi-check-circle',
      theme: 'blue',
    },
    {
      title: 'مدفوعات معلقة',
      value: 1,
      note: 'تحتاج متابعة',
      icon: 'pi pi-wallet',
      theme: 'orange',
    },
  ];

  children = [
    {
      name: 'يوسف',
      initials: 'Y',
      color: '#8a9cff',
      age: 9,
      program: 'المبرمج المبتدئ',
      progress: 72,
      next: 'غدًا 05:00 م',
    },
    {
      name: 'ليلى',
      initials: 'L',
      color: '#c58bff',
      age: 7,
      program: 'المستكشف الصغير',
      progress: 45,
      next: 'الثلاثاء 04:00 م',
    },
  ];

  sessions = [
    { time: '05:00 م', title: 'بناء لعبة المتاهة', who: 'يوسف • أ. سارة علي', theme: 'blue' },
    { time: '04:00 م', title: 'قصتي المتحركة', who: 'ليلى • أ. نور حسام', theme: 'green' },
  ];

  payments = [
    { child: 'يوسف', program: 'المبرمج المبتدئ', amount: 1500, status: 'active' },
    { child: 'ليلى', program: 'المستكشف الصغير', amount: 1200, status: 'review' },
  ];
}
