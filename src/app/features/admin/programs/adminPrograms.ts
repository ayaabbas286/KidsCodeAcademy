import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Programs } from '../../../core/services/programs';
import { Program } from '../../../models/program';

type ProjectForm = { title: string; description: string; image: string };
type StepForm = { title: string; description: string; icon: string };
type FieldName = 'title' | 'ageLabel' | 'level' | 'duration' | 'price' | 'description';
type ImageField = 'image' | 'featuresImage';

@Component({
  selector: 'app-programs',
  standalone: true,
  imports: [ReactiveFormsModule, NgTemplateOutlet],
  templateUrl: './programs.html',
  styleUrl: './programs.css',
})
export class adminPrograms {
  private service = inject(Programs);
  private fb = inject(FormBuilder);

  programs = signal<Program[]>(this.service.getAll());
  editing = signal<Program | null>(null);
  message = signal('');
  imageError = signal('');
  showForm = signal(false);

  // ---- Choices ----
  levels = ['مبتدئ', 'متوسط', 'متقدم', 'تمهيدي'];

  themes = [
    { value: 'blue', label: 'أزرق' },
    { value: 'green', label: 'أخضر' },
    { value: 'orange', label: 'برتقالي' },
    { value: 'purple', label: 'بنفسجي' },
  ];

  // Existing CSS classes used by the public program cards
  cardStyles = [
    { value: 'explorer', label: 'المستكشف' },
    { value: 'beginner', label: 'المبتدئ' },
    { value: 'inventor', label: 'المبدع' },
    { value: 'expertDev', label: 'المحترف' },
    { value: 'new-program', label: 'افتراضي' },
  ];

  iconOptions = [
    'pi pi-book',
    'pi pi-face-smile',
    'pi pi-user',
    'pi pi-star',
    'pi pi-trophy',
    'pi pi-code',
    'pi pi-desktop',
    'pi pi-rocket',
    'pi pi-lightbulb',
    'pi pi-palette',
    'pi pi-compass',
    'pi pi-play-circle',
    'pi pi-cog',
    'pi pi-sliders-h',
    'pi pi-directions',
    'pi pi-heart',
    'pi pi-bolt',
    'pi pi-globe',
  ];

  // ---- Form ----
  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    ageLabel: ['', Validators.required],
    level: ['مبتدئ', Validators.required],
    duration: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    description: ['', Validators.required],

    icon: ['pi pi-book'],
    theme: ['blue'],
    classStyle: ['new-program'],
    projectsCount: [0, Validators.min(0)],

    image: [''],
    featuresImage: [''],

    previousExperience: [''],

    features: this.fb.nonNullable.array<string>([]),
    devices: this.fb.nonNullable.array<string>([]),
    technologies: this.fb.nonNullable.array<string>([]),

    projects: new FormArray<FormGroup>([]),
    learningJourney: new FormArray<FormGroup>([]),
  });

  get features() {
    return this.form.controls.features;
  }
  get devices() {
    return this.form.controls.devices;
  }
  get technologies() {
    return this.form.controls.technologies;
  }
  get projects() {
    return this.form.controls.projects;
  }
  get journey() {
    return this.form.controls.learningJourney;
  }

  // ---- Open / close ----
  openAdd(): void {
    this.editing.set(null);
    this.message.set('');
    this.fillForm(null);
    this.showForm.set(true);
  }

  openEdit(program: Program): void {
    this.editing.set(program);
    this.message.set('');
    this.fillForm(program);
    this.showForm.set(true);
  }

  cancel(): void {
    this.showForm.set(false);
    this.editing.set(null);
    this.imageError.set('');
    this.fillForm(null);
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  /** Fills every control (and the repeatable lists) from a program, or resets to blank. */
  private fillForm(p: Program | null): void {
    this.form.patchValue({
      title: p?.title ?? '',
      ageLabel: p?.ageLabel ?? '',
      level: p?.level ?? 'مبتدئ',
      duration: p?.duration ?? '',
      price: p?.price ?? 0,
      description: p?.description ?? '',
      icon: p?.icon ?? 'pi pi-book',
      theme: p?.theme ?? 'blue',
      classStyle: p?.classStyle ?? 'new-program',
      projectsCount: p?.projectsCount ?? 0,
      image: p?.image ?? '',
      featuresImage: p?.featuresImage ?? '',
      previousExperience: p?.requirements?.previousExperience ?? '',
    });

    this.resetStrings(this.features, p?.features ?? []);
    this.resetStrings(this.devices, p?.requirements?.devices ?? []);
    this.resetStrings(this.technologies, p?.requirements?.technologies ?? []);

    this.projects.clear();
    (p?.projects ?? []).forEach((x) => this.projects.push(this.projectGroup(x)));

    this.journey.clear();
    (p?.learningJourney ?? []).forEach((x) => this.journey.push(this.stepGroup(x)));
  }

  private resetStrings(arr: FormArray<any>, values: string[]): void {
    arr.clear();
    values.forEach((v) => arr.push(this.fb.nonNullable.control(v)));
  }

  private projectGroup(p?: ProjectForm): FormGroup {
    return this.fb.nonNullable.group({
      title: [p?.title ?? ''],
      description: [p?.description ?? ''],
      image: [p?.image ?? ''],
    });
  }

  private stepGroup(s?: StepForm): FormGroup {
    return this.fb.nonNullable.group({
      title: [s?.title ?? ''],
      description: [s?.description ?? ''],
      icon: [s?.icon ?? 'pi pi-star'],
    });
  }

  // ---- Add / remove rows ----
  addItem(arr: FormArray<any>): void {
    arr.push(this.fb.nonNullable.control(''));
  }

  removeItem(arr: FormArray<any>, index: number): void {
    arr.removeAt(index);
  }

  addProject(): void {
    this.projects.push(this.projectGroup());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  addStep(): void {
    this.journey.push(this.stepGroup());
  }

  removeStep(index: number): void {
    this.journey.removeAt(index);
  }

  pickIcon(icon: string): void {
    this.form.controls.icon.setValue(icon);
  }

  // ---- Images ----
  async onImage(event: Event, field: ImageField): Promise<void> {
    const url = await this.readInput(event);
    if (url) this.form.controls[field].setValue(url);
  }

  async onProjectImage(event: Event, index: number): Promise<void> {
    const url = await this.readInput(event);
    if (url) this.projects.at(index).controls['image'].setValue(url);
  }

  clearImage(field: ImageField): void {
    this.form.controls[field].setValue('');
  }

  clearProjectImage(index: number): void {
    this.projects.at(index).controls['image'].setValue('');
  }

  private async readInput(event: Event): Promise<string | null> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // allow choosing the same file again
    this.imageError.set('');

    if (!file) return null;

    if (!file.type.startsWith('image/')) {
      this.imageError.set('يرجى اختيار ملف صورة فقط');
      return null;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.imageError.set('حجم الصورة يجب ألا يتجاوز 5 ميجابايت');
      return null;
    }

    try {
      return await this.compressImage(file);
    } catch {
      this.imageError.set('تعذر قراءة الصورة، جرّب صورة أخرى');
      return null;
    }
  }

  /** Resizes the image and returns a small data URL (localStorage has a ~5MB limit). */
  private async compressImage(file: File, maxSize = 900): Promise<string> {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('bad image'));
      el.src = dataUrl;
    });

    const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);

    const ctx = canvas.getContext('2d');
    if (!ctx) return dataUrl;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL('image/webp', 0.8);
  }

  // ---- Save ----
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();
    const clean = (list: string[]) => list.map((s) => s.trim()).filter(Boolean);

    const projects = (v.projects as ProjectForm[]).filter((p) => p.title.trim());

    const journey = (v.learningJourney as StepForm[])
      .filter((s) => s.title.trim())
      .map((s, i) => ({ ...s, id: i + 1 }));

    const data = {
      title: v.title.trim(),
      ageLabel: v.ageLabel,
      ageRange: this.getAgeRange(v.ageLabel),
      level: v.level,
      duration: v.duration,
      price: v.price,
      description: v.description,

      icon: v.icon,
      theme: v.theme,
      classStyle: v.classStyle,

      image: v.image || 'assets/images/programs/default.png',
      featuresImage: v.featuresImage,

      features: clean(v.features),
      projectsCount: v.projectsCount,
      projects,
      learningJourney: journey,

      requirements: {
        previousExperience: v.previousExperience,
        devices: clean(v.devices),
        technologies: clean(v.technologies),
      },
    } as unknown as Partial<Program>;

    const current = this.editing();

    if (current) {
      this.service.update(current.value, data);
      this.message.set('تم تحديث البرنامج بنجاح');
    } else {
      this.service.add({ ...data, value: this.generateSlug(v.title) } as Program);
      this.message.set('تم إضافة البرنامج بنجاح');
    }

    this.programs.set(this.service.getAll());
    this.cancel();
    setTimeout(() => this.message.set(''), 3000);
  }

  deleteProgram(program: Program): void {
    const confirmed = confirm(`هل أنت متأكد من حذف برنامج "${program.title}"؟`);
    if (!confirmed) return;

    this.service.remove(program.value);
    this.programs.set(this.service.getAll());
    this.message.set('تم حذف البرنامج بنجاح');
    setTimeout(() => this.message.set(''), 3000);
  }

  // ---- Helpers ----
  private generateSlug(title: string): string {
    const baseSlug =
      title
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\u0600-\u06FFa-z0-9-]/g, '') || 'program';

    return `${baseSlug}-${Date.now()}`;
  }

  private getAgeRange(ageLabel: string): string {
    return ageLabel
      .replace(/\s*-\s*/g, '-')
      .replace(/\s*سنوات?/g, '')
      .replace(/\s*سنة/g, '')
      .trim();
  }

  hasError(field: FieldName): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  getError(field: FieldName): string {
    const control = this.form.controls[field];

    if (control.hasError('required')) return 'هذا الحقل مطلوب';
    if (control.hasError('minlength')) return 'يجب أن يحتوي على 3 أحرف على الأقل';
    if (control.hasError('min')) return 'القيمة يجب أن تكون صفر أو أكبر';

    return '';
  }
}