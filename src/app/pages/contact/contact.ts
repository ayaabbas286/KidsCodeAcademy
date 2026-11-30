import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
interface IContactCard {
  title: string;
  value: string;
  buttonLabel: string;
  buttonIcon: string;
  icon: string;
  href: string;
  external?: boolean;
  ltr?: boolean;
  theme: 'email' | 'phone' | 'location';
}

interface IFaq {
  question: string;
  answer: string;
}
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  private fb = inject(FormBuilder);

  contactForm!: FormGroup;
  isSuccess = false;
  openFaqIndex: number | null = null;

  contactCards: IContactCard[] = [
    {
      title: 'البريد الإلكتروني',
      value: 'info@kidscode-academy.com',
      buttonLabel: 'أرسل رسالة',
      buttonIcon: 'pi pi-envelope',
      icon: 'pi pi-envelope',
      href: 'mailto:info@kidscode-academy.com',
      ltr: true,
      theme: 'email',
    },
    {
      title: 'اتصل بنا',
      value: '+20 100 123 4567',
      buttonLabel: 'اتصل الآن',
      buttonIcon: 'pi pi-phone',
      icon: 'pi pi-phone',
      href: 'tel:+201001234567',
      ltr: true,
      theme: 'phone',
    },
    {
      title: 'موقعنا',
      value: 'الوادي الجديد الخارجة',
      buttonLabel: 'عرض على الخريطة',
      buttonIcon: 'pi pi-map',
      icon: 'pi pi-map-marker',
      href: 'https://maps.google.com/?q=Cairo,Egypt',
      external: true,
      theme: 'location',
    },
  ];

  inquiryTypes = [
    { value: 'general', label: 'استفسار عام' },
    { value: 'booking', label: 'الحجز والتسجيل' },
    { value: 'payment', label: 'الدفع والأسعار' },
    { value: 'support', label: 'الدعم الفني' },
    { value: 'other', label: 'أخرى' },
  ];

  faqs: IFaq[] = [
    {
      question: 'كم يستغرق الرد على استفساراتي؟',
      answer: 'نرد على جميع الرسائل خلال 24 ساعة في أيام العمل.',
    },
    {
      question: 'هل يمكنني تغيير البرنامج بعد التسجيل؟',
      answer: 'نعم، يمكنك التواصل مع فريقنا وسنساعدك في اختيار البرنامج الأنسب لطفلك.',
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'سيتواصل معك فريقنا بعد الحجز لتوضيح طرق الدفع المتاحة وتفاصيلها.',
    },
  ];

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      type: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  toggleFaq(index: number): void {
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }

  submitMessage(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    console.log('Contact Data:', this.contactForm.value);

    // Later: send this.contactForm.value to backend

    this.isSuccess = true;
    this.contactForm.reset({ type: '' });
  }
}
