import { Component, computed, inject } from '@angular/core';
import { BookingForm } from './components/booking-form/booking-form';
import { I18nService } from './services/i18n.service';
import { SectionService } from './services/section.service';

type CategoryKey = 'massage' | 'hammam' | 'packages' | 'pedicure';

const CATEGORY_IMAGES: Record<CategoryKey, { women: string; men: string }> = {
  massage: {
    women: 'assets/service-massage.jpg',
    men: 'assets/service-massage-men.jpg',
  },
  hammam: {
    women: 'assets/service-hammam.jpg',
    men: 'assets/service-hammam-men.jpg',
  },
  packages: {
    women: 'assets/service-bridal.jpg',
    men: 'assets/service-groom-men.jpg',
  },
  pedicure: {
    women: 'assets/service-pedicure.jpg',
    men: 'assets/service-pedicure-men.jpg',
  },
};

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

  readonly activeCategories: CategoryKey[] = ['massage', 'hammam', 'packages', 'pedicure'];

  readonly heroImage = computed(() =>
    this.section.current() === 'men' ? 'assets/hero-spa-men.png' : 'assets/hero-spa.jpg',
  );

  readonly whyImage = computed(() =>
    this.section.current() === 'men' ? 'assets/spa-room-men.jpg' : 'assets/spa-room.jpg',
  );

  readonly vipImage = 'assets/service-vip-lux.png';

  readonly galleryImages = [
    'assets/gallery-1.jpg',
    'assets/gallery-2.jpg',
    'assets/gallery-3.jpg',
    'assets/gallery-4.png',
    'assets/gallery-5.png',
    'assets/gallery-6.png',
  ];

  getCategoryImage(catKey: CategoryKey): string {
    const section = this.section.current();
    return CATEGORY_IMAGES[catKey][section];
  }
}
