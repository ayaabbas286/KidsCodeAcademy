import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface IInfoCard {
  title: string;
  text: string;
  icon: string;
  theme: 'vision' | 'mission' | 'values';
}

interface IStat {
  value: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  infoCards: IInfoCard[] = [
    {
      title: 'رؤيتنا',
      text: 'أن نكون الخيار الأول في تعليم البرمجة والتكنولوجيا للأطفال في العالم العربي.',
      icon: 'pi pi-eye',
      theme: 'vision',
    },
    {
      title: 'رسالتنا',
      text: 'تمكين الأطفال من اكتساب مهارات المستقبل من خلال تعليم عملي وممتع.',
      icon: 'pi pi-rocket',
      theme: 'mission',
    },
    {
      title: 'قيمنا',
      text: 'الإبداع – التعلم باللعب – الدعم المستمر – بناء الثقة بالنفس.',
      icon: 'pi pi-heart-fill',
      theme: 'values',
    },
  ];

  reasons: string[] = [
    'مناهج تعليمية ممتعة ومناسبة لكل الأعمار',
    'مدرسون خبراء في مجال البرمجة والتكنولوجيا',
    'مشاريع عملية لتنمية المهارات بشكل حقيقي',
    'بيئة تعليمية آمنة ومحفزة على الإبداع',
  ];

  stats: IStat[] = [
    { value: '6+', label: 'برامج تعليمية متنوعة', icon: 'pi pi-graduation-cap' },
    { value: '98%', label: 'معدل رضا أولياء الأمور', icon: 'pi pi-star-fill' },
    { value: '10K+', label: 'طالب سعيد', icon: 'pi pi-users' },
    { value: '4+', label: 'سنوات من الخبرة', icon: 'pi pi-trophy' },
  ];
}
