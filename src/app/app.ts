import { Component, inject } from '@angular/core';
import { BookingForm } from './components/booking-form/booking-form';
import { I18nService } from './services/i18n.service';
import { SectionService } from './services/section.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookingForm],
  templateUrl: './app.html',
})
export class App {
  readonly i18n = inject(I18nService);
  readonly section = inject(SectionService);
  readonly t = this.i18n.t;
  readonly currentYear = new Date().getFullYear();

  getCategory(key: string) {
    const categories = this.t().services.categories;
    return categories[key as keyof typeof categories];
  }

  readonly activeCategories = ['massage', 'hammam', 'packages', 'pedicure'];

  readonly galleryImages = ['assets/flyer.png'];
}
