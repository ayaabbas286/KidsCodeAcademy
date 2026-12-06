import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { IProfile } from '../../../models/iprofile';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css', '../../admin/dashboard/dashboard.css'],
})
export class Profile implements OnInit {
  Form!: FormGroup;

  previewUrl: string | null = null;

  private FB = inject(FormBuilder);

  ngOnInit(): void {
    this.initform();
  }

  // Initialize Form
  initform(): void {
    this.Form = this.FB.group({
      name: [''],
      email: [''],
      phone: [''],
      address: [''],
      Barthdate: [''],
      Gender: [''],
      City: [''],
      Aboutme: [''],
      imgurl: [''],
    });
  }

  // Upload Profile Image
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files?.length) return;

    const file = input.files[0];

    // Validate Image Size
    if (file.size > 2 * 1024 * 1024) {
      alert('حجم الصورة يجب ألا يتجاوز 2MB');
      input.value = '';
      return;
    }

    // Validate Image Type
    if (!file.type.startsWith('image/')) {
      alert('من فضلك اختر صورة صحيحة');
      input.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      this.previewUrl = reader.result as string;

      this.Form.patchValue({
        imgurl: this.previewUrl,
      });
    };

    reader.readAsDataURL(file);
  }

  // Remove Profile Image
  removeImage(): void {
    this.previewUrl = null;

    this.Form.patchValue({
      imgurl: '',
    });
  }

  // Submit Profile
  submitProfile(): void {
    if (this.Form.invalid) return;

    const profileData: IProfile = this.Form.getRawValue();

    console.log('Profile Data:', profileData);
  }

  // Reset Form
  resetForm(): void {
    this.Form.reset();
    this.previewUrl = null;
  }
}
