import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
interface Stat {
  title: string;
  value: string | number;
  note: string;
  icon: string;
  theme: 'blue' | 'green' | 'orange' | 'purple';
}
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css', '../../admin/dashboard/dashboard.css'],
})
export class Dashboard {
  name = inject(AuthService).name;
  // Fake data for now. Later it will come from the backend.
  stats: Stat[] = [
    { title: 'فصولي', value: 4, note: '2 فصول اليوم', icon: 'pi pi-sitemap', theme: 'purple' },
    { title: 'طلابي', value: 36, note: '4 طلاب جدد', icon: 'pi pi-users', theme: 'blue' },
    { title: 'حصص الأسبوع', value: 9, note: '3 حصص اليوم', icon: 'pi pi-video', theme: 'orange' },
    { title: 'التقييم', value: '4.8', note: 'من 5', icon: 'pi pi-star-fill', theme: 'green' },
  ];

  students = [
    { name: 'يوسف محمد', initials: 'YM', color: '#8a9cff', group: 'المجموعة الأولى', progress: 72 },
    { name: 'ليلى أحمد', initials: 'LA', color: '#c58bff', group: 'المجموعة الأولى', progress: 58 },
    { name: 'عمر خالد', initials: 'OK', color: '#ff9d6b', group: 'المجموعة الثانية', progress: 35 },
    { name: 'جنى سامي', initials: 'JS', color: '#3fcf9b', group: 'المجموعة الثانية', progress: 90 },
  ];

  todaySessions = [
    { time: '04:00 م', title: 'أساسيات Scratch', group: 'المجموعة الأولى', theme: 'blue' },
    { time: '06:00 م', title: 'بناء لعبة المتاهة', group: 'المجموعة الثانية', theme: 'green' },
    { time: '08:00 م', title: 'مقدمة في JavaScript', group: 'المجموعة الثالثة', theme: 'purple' },
  ];

  homework = [
    { title: 'واجب الحلقات التكرارية', group: 'المجموعة الأولى', submitted: '12 / 15' },
    { title: 'مشروع قصتي المتحركة', group: 'المجموعة الثانية', submitted: '9 / 14' },
  ];
}
