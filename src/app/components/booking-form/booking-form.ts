import { Component, inject, signal, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { I18nService } from '../../services/i18n.service';
import { SectionService } from '../../services/section.service';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="bookingForm" (submit)="$event.preventDefault()" class="booking-grid" [class.rtl]="i18n.isAr()" noValidate>
      <div class="row-two-col">
        <div class="form-group">
          <label for="name" class="form-label">{{ t().booking.name }}</label>
          <input
            id="name"
            type="text"
            [placeholder]="t().booking.namePh"
            maxLength="80"
            class="input-base"
            formControlName="name"
          />
          @if (isFieldInvalid('name')) {
            <p class="error-msg">{{ t().booking.errors.name }}</p>
          }
        </div>
        <div class="form-group">
          <label for="email" class="form-label">{{ t().booking.email }}</label>
          <input
            id="email"
            type="email"
            [placeholder]="t().booking.emailPh"
            maxLength="160"
            class="input-base ltr-input"
            formControlName="email"
          />
          @if (isFieldInvalid('email')) {
            <p class="error-msg">{{ t().booking.errors.email }}</p>
          }
        </div>
      </div>

      <div class="row-two-col">
        <div class="form-group">
          <label for="service" class="form-label">{{ t().booking.service }}</label>
          <select
            id="service"
            class="input-base"
            formControlName="service"
          >
            @for (s of activeServices(); track s.name) {
              <option [value]="s.name">{{ s.name }}</option>
            }
          </select>
        </div>
        <div class="form-group">
          <label for="duration" class="form-label">{{ t().booking.duration }}</label>
          <select
            id="duration"
            class="input-base"
            formControlName="duration"
          >
            @for (d of [30, 45, 60, 75, 90, 120]; track d) {
              <option [value]="d">{{ d }} {{ t().services.min }}</option>
            }
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="time" class="form-label">{{ t().booking.time }}</label>
        <input
          id="time"
          type="text"
          [placeholder]="t().booking.timePh"
          maxLength="120"
          class="input-base"
          formControlName="time"
        />
        @if (isFieldInvalid('time')) {
          <p class="error-msg">{{ t().booking.errors.time }}</p>
        }
      </div>

      <div class="action-buttons-group">
        <button
          type="button"
          [disabled]="submitting()"
          (click)="sendBooking()"
          class="btn-booking btn-whatsapp"
        >
          <svg viewBox="0 0 32 32" class="wa-icon" aria-hidden="true">
            <defs>
              <linearGradient id="wa-grad-ang-rec" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#25D366" />
                <stop offset="100%" stop-color="#128C7E" />
              </linearGradient>
            </defs>
            <circle cx="16" cy="16" r="16" fill="url(#wa-grad-ang-rec)" />
            <path
              fill="#fff"
              d="M22.6 9.4A8.9 8.9 0 0 0 8.5 20.1L7.5 24l4-1a8.9 8.9 0 0 0 13.3-7.7 8.8 8.8 0 0 0-2.2-5.9Zm-6.6 13.3a7.4 7.4 0 0 1-3.8-1l-.3-.2-2.4.6.6-2.3-.2-.3a7.4 7.4 0 1 1 6.1 3.2Zm4.1-5.6c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-1.8-1.1 6.8 6.8 0 0 1-1.2-1.6c-.1-.2 0-.4.1-.5l.3-.4.2-.4v-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4 5.4 5.4 0 0 0 2.4.4 2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3l-.4-.2Z"
            />
          </svg>
          {{ t().booking.submitWhatsApp }}
        </button>
      </div>
    </form>

    @if (showSuccessCard()) {
      <div class="success-card-overlay">
        <div class="success-card" [class.rtl]="i18n.isAr()">
          <div class="success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h3>{{ t().booking.successWhatsApp }}</h3>
          <button type="button" class="btn-close-card" (click)="closeSuccessCard()">
            {{ i18n.isAr() ? 'حسناً' : 'OK' }}
          </button>
        </div>
      </div>
    }
  `,
  styles: [`
    .booking-grid {
      display: grid;
      gap: 1.25rem;
    }

    .success-card-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }
    
    .success-card {
      background: var(--background);
      border-radius: 1.5rem;
      padding: 2rem;
      max-width: 400px;
      width: 100%;
      text-align: center;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      animation: slideUp 0.3s ease-out;
    }
    
    .success-icon {
      width: 4rem;
      height: 4rem;
      border-radius: 50%;
      background: #d1fae5;
      color: #059669;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
    }
    
    .success-icon svg {
      width: 2rem;
      height: 2rem;
    }

    .success-card h3 {
      font-size: 1.25rem;
      color: var(--foreground);
      margin-bottom: 1.5rem;
      font-weight: 600;
      line-height: 1.5;
    }

    .btn-close-card {
      background: var(--primary);
      color: var(--primary-foreground);
      border: none;
      border-radius: 9999px;
      padding: 0.75rem 2rem;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 0.2s;
      width: 100%;
    }

    .btn-close-card:hover {
      opacity: 0.9;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    
    .booking-grid.rtl {
      text-align: right;
    }
    
    .booking-grid:not(.rtl) {
      text-align: left;
    }

    .row-two-col {
      display: grid;
      gap: 1.25rem;
      grid-template-columns: 1fr;
    }

    @media (min-width: 640px) {
      .row-two-col {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-label {
      margin-bottom: 0.5rem;
      display: block;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--primary);
      opacity: 0.8;
      font-weight: 600;
    }

    .input-base {
      width: 100%;
      box-sizing: border-box;
      border-radius: 1rem;
      border: 1px solid var(--border);
      background-color: var(--background);
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
      color: var(--foreground);
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    .input-base::placeholder {
      color: var(--muted-foreground);
    }

    .input-base:focus {
      border-color: var(--primary);
      outline: none;
      box-shadow: 0 0 0 2px var(--ring-focus);
    }

    .ltr-input {
      direction: ltr;
    }

    .error-msg {
      margin-top: 0.25rem;
      font-size: 0.75rem;
      color: var(--destructive);
    }

    .action-buttons-group {
      margin-top: 0.5rem;
      display: grid;
      gap: 0.75rem;
      grid-template-columns: 1fr;
    }

    @media (min-width: 640px) {
      .action-buttons-group {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .btn-booking {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.625rem;
      border-radius: 9999px;
      padding: 0.75rem 1.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      border: none;
      cursor: pointer;
      box-shadow: var(--shadow-soft);
      transition: transform 0.2s, filter 0.2s, box-shadow 0.2s;
    }

    .btn-booking:active {
      transform: scale(0.98);
    }

    .btn-booking:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-whatsapp {
      background: linear-gradient(180deg, #10b981 0%, #047857 100%);
      color: white;
      border: 1px solid rgba(4, 120, 87, 0.4);
    }

    .btn-whatsapp:hover {
      background: linear-gradient(180deg, #34d399 0%, #059669 100%);
      box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3);
    }

    .btn-snapchat {
      background: linear-gradient(180deg, #FFFC00 0%, #F4D000 100%);
      color: black;
      font-weight: 700;
      border: 1px solid rgba(0, 0, 0, 0.1);
    }

    .btn-snapchat:hover {
      filter: brightness(1.05);
      box-shadow: 0 10px 15px -3px rgba(255, 252, 0, 0.3);
    }

    .wa-icon, .snap-icon {
      height: 1.25rem;
      width: 1.25rem;
      transition: transform 0.2s;
    }

    .btn-booking:hover .wa-icon, 
    .btn-booking:hover .snap-icon {
      transform: scale(1.1);
    }
  `]
})
export class BookingForm {
  readonly i18n = inject(I18nService);
  readonly section = inject(SectionService);
  readonly t = this.i18n.t;
  readonly activeServices = computed(() => 
    this.t().services.items.filter(item => item.target === 'both' || item.target === this.section.current())
  );
  private readonly fb = inject(FormBuilder);

  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly showSuccessCard = signal(false);

  readonly bookingForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.email, Validators.maxLength(160)]],
    service: ['', [Validators.required, Validators.maxLength(80)]],
    duration: [60, [Validators.required]],
    time: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]]
  });

  constructor() {
    // Synchronize default service/duration selections reactively
    effect(() => {
      const items = this.activeServices();
      if (items.length > 0 && !this.bookingForm.get('service')?.value) {
        this.bookingForm.patchValue({
          service: items[0].name,
          duration: items[0].duration
        });
      }
    });

    // Automatically update duration when the selected service control changes
    this.bookingForm.get('service')?.valueChanges.subscribe((serviceName) => {
      if (serviceName) {
        const found = this.activeServices().find((s) => s.name === serviceName);
        if (found) {
          this.bookingForm.patchValue({ duration: found.duration }, { emitEvent: false });
        }
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.bookingForm.get(fieldName);
    return !!(control && control.invalid && (control.touched || this.submitted()));
  }

  closeSuccessCard() {
    this.showSuccessCard.set(false);
    this.bookingForm.reset();
    this.submitted.set(false);
  }

  sendBooking() {
    this.submitted.set(true);

    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    const { name, email, service, duration, time } = this.bookingForm.value;
    const sectionName = this.t().sections[this.section.current()];
    const msg = this.t().booking.msgTemplate(
      name.trim(),
      email ? email.trim() : '',
      service,
      duration,
      time.trim(),
      sectionName
    );

    const phone = this.t().contact.phone.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    
    this.showSuccessCard.set(true);
    window.open(url, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      this.submitting.set(false);
    }, 600);
  }
}
