import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth';
import { RouterLink } from '@angular/router';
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
  styleUrls: ['./dashboard.css', '../../admin/dashboard/dashboard.css'],
})
export class Dashboard {
  name = inject(AuthService).name;

  // Fake data for now. Later it will come from the backend.
  program = {
    title: 'المبرمج المبتدئ',
    level: 'مبتدئ',
    progress: 72,
    nextLesson: 'الشروط والتكرار في Scratch',
  };

  stats: Stat[] = [
    {
      title: 'مشاريع مكتملة',
      value: 3,
      note: 'مشروع واحد قيد التنفيذ',
      icon: 'pi pi-folder-open',
      theme: 'purple',
    },
    {
      title: 'الشارات',
      value: 5,
      note: 'شارة جديدة هذا الشهر',
      icon: 'pi pi-star-fill',
      theme: 'orange',
    },
    {
      title: 'حصص حضرتها',
      value: 14,
      note: 'نسبة حضور 95%',
      icon: 'pi pi-check-circle',
      theme: 'green',
    },
    { title: 'واجبات مسلّمة', value: 8, note: 'واجب مطلوب', icon: 'pi pi-pencil', theme: 'blue' },
  ];

  nextSession = {
    title: 'بناء لعبة المتاهة',
    instructor: 'أ. سارة علي',
    time: '05:00 م',
    day: 'غدًا',
  };

  homework = [
    { title: 'واجب الحلقات التكرارية', due: 'ينتهي غدًا', status: 'review' },
    { title: 'تصميم شخصية متحركة', due: 'تم التسليم', status: 'active' },
    { title: 'أسئلة الشروط', due: 'تم التسليم', status: 'active' },
  ];

  projects = [
    { title: 'قصتي المتحركة', done: true },
    { title: 'لعبة اجمع النجوم', done: true },
    { title: 'لعبة المتاهة', done: false },
  ];

  badges = [
    { title: 'البداية القوية', icon: 'pi pi-flag' },
    { title: 'مبدع صغير', icon: 'pi pi-star-fill' },
    { title: 'منتظم في الحضور', icon: 'pi pi-calendar' },
    { title: 'حلّال المشكلات', icon: 'pi pi-lightbulb' },
    { title: 'مشروعي الأول', icon: 'pi pi-trophy' },
  ];
}
