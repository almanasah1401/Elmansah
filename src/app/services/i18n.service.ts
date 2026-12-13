import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type Lang = 'ar' | 'en';
type Dir = 'ltr' | 'rtl';

export const translations = {
  en: {
    dir: 'ltr' as Dir,
    brand: 'Lavender',
    brandFull: 'Lavender Massage & Spa',
    tagline: 'Massage & Spa',
    nav: { services: 'Services', why: 'Why Lavender', booking: 'Book', contact: 'Contact' },
    hero: {
      eyebrow: 'Salon · Lavender',
      title: 'Your comfort. Your care. Pamper yourself with Lavender.',
      desc: 'Authentic massage, Moroccan hammam, and pedicure — in our salon, at home, or at your hotel. Separate sections for men and women with trained therapists and a calm, private atmosphere.',
      cta: 'Book a session',
      ctaAlt: 'Call us',
    },
    services: {
      eyebrow: 'Treatments',
      title: 'Our menu — honest pricing',
      desc: 'All prices in SAR · Free face scrub + hair oil bath when booking two or more services.',
      currency: 'SAR',
      min: 'min',
      book: 'Book',
      categories: {
        massage: { name: 'Massage', desc: 'From Thai and Swedish to reflexology and lymphatic — focused, unhurried care.' },
        hammam: { name: 'Moroccan Hammam', desc: 'Original Moroccan black soap, steam, and time-honored body rituals.' },
        pedicure: { name: 'Manicure & Pedicure', desc: 'Considered care for hands and feet.' },
        packages: { name: 'Packages & Offers', desc: 'Complete rituals combining massage, hammam, and pedicure.' },
        vip: { name: 'VIP Package', desc: 'Our complete signature experience — massage, royal hammam, and full pedicure.' },
      },
      items: [
        { name: 'Thai Massage', desc: 'Assisted stretching and deep pressure for renewed energy.', duration: 60, price: 210, cat: 'massage', target: 'both' },
        { name: 'Swedish Massage', desc: 'Classic European technique — gentle, rhythmic, restoring.', duration: 60, price: 200, cat: 'massage', target: 'both' },
        { name: 'Reflexology Massage', desc: 'Pressure-point therapy focused on feet and energy balance.', duration: 60, price: 200, cat: 'massage', target: 'both' },
        { name: 'Lymphatic Massage', desc: 'Gentle drainage techniques to reduce swelling and boost circulation.', duration: 60, price: 210, cat: 'massage', target: 'both' },
        { name: 'Relaxation Massage', desc: 'Slow, flowing strokes to release everyday tension.', duration: 60, price: 200, cat: 'massage', target: 'both' },
        { name: 'Moroccan Soap Bath + Steam', desc: 'Original Moroccan black soap with steam ritual.', duration: 60, price: 170, cat: 'hammam', target: 'both' },
        { name: 'Moroccan Soap Bath + Body Scrub + Steam', desc: 'Original Moroccan soap, full body scrub, and steam.', duration: 75, price: 190, cat: 'hammam', target: 'both' },
        { name: 'Hand Manicure & Pedicure', desc: 'Traditional hand manicure and pedicure.', duration: 45, price: 100, cat: 'pedicure', target: 'both' },
        { name: 'Foot Manicure & Pedicure', desc: 'Foot-focused manicure and pedicure.', duration: 45, price: 110, cat: 'pedicure', target: 'both' },
        { name: 'Hand & Foot Manicure & Pedicure', desc: 'Complete hand and foot care in one session.', duration: 60, price: 210, cat: 'pedicure', target: 'both' },
        { name: 'Deep Facial Cleansing', desc: 'Deep skin cleansing to remove impurities and restore a fresh glow.', duration: 0, price: 160, cat: 'pedicure', target: 'both' },
        { name: 'Lavender Relaxation Package', desc: 'Massage + original Moroccan soap bath + steam.', duration: 120, price: 340, cat: 'packages', target: 'both' },
        { name: 'Lavender Bride Package', desc: 'Massage + Moroccan soap bath + body scrub + steam.', duration: 150, price: 370, cat: 'packages', target: 'women' },
        { name: 'Lavender Groom Package', desc: 'Massage + Moroccan soap bath + body scrub + steam.', duration: 150, price: 370, cat: 'packages', target: 'men' },
        { name: 'VIP Package', desc: 'VIP massage + royal Moroccan bath + hand & foot pedicure.', duration: 180, price: 450, cat: 'vip', target: 'both' },
      ],
    },
    why: {
      eyebrow: 'Why Lavender',
      title: 'Quiet care, every detail considered',
      items: [
        { t: 'Certified therapists', d: 'Every member of our team holds professional certification.' },
        { t: 'Women\'s services', d: 'A private, comfortable space designed for women.' },
        { t: 'Home & hotel visits', d: 'We come to you — at home or at your hotel in Yanbu.' },
        { t: 'Effortless booking', d: 'Pick a time in seconds, by phone or WhatsApp.' },
      ],
      menItem: { t: 'Men\'s services', d: 'A private, comfortable space designed for men.' },
    },
    contact: {
      eyebrow: 'Visit',
      title: 'Come find your calm',
      hours: 'Open 24/7',
      phone: '+966 56 456 3997',
      address: 'Yanbu, KSA',
      cta: 'Book on WhatsApp',
    },
    footer: { rights: 'All rights reserved.' },
    switchLang: 'العربية',
    sections: {
      men: "Men's Section",
      women: "Women's Section",
    },
    booking: {
      eyebrow: 'Booking',
      title: 'Reserve your session',
      desc: "Tell us a little about your visit — we'll confirm by WhatsApp within minutes.",
      name: 'Full name',
      namePh: 'Your name',
      email: 'Email (Optional)',
      emailPh: 'you@example.com',
      duration: 'Duration',
      service: 'Treatment',
      time: 'Preferred time',
      timePh: 'e.g. Saturday, 7:00 PM',
      submit: 'Send booking request',
      submitWhatsApp: 'Book via WhatsApp',
      sending: 'Sending…',
      successWhatsApp: 'Thanks! Opening WhatsApp to confirm your booking.',
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email.',
        time: 'Please share a preferred time.',
      },
      msgTemplate: (name: string, email: string, service: string, duration: number, time: string, sectionName: string) =>
        `New booking request from Lavender website:\nSection: ${sectionName}\nName: ${name}${email ? `\nEmail: ${email}` : ''}\nTreatment: ${service}${duration ? ` (${duration} min)` : ''}\nPreferred time: ${time}`,
    },
  },
  ar: {
    dir: 'rtl' as Dir,
    brand: 'لافندر',
    brandFull: 'صالون لافندر للمساج والتدليك',
    tagline: 'للمساج والتدليك',
    nav: { services: 'الخدمات', why: 'لماذا لافندر', booking: 'احجز', contact: 'تواصل' },
    hero: {
      eyebrow: 'صالون · لافندر',
      title: 'راحتك… عنايتك… دلّل نفسك مع لافندر.',
      desc: 'مساج أصيل، حمّام مغربي، وبدكير — في الصالون أو في منزلك أو فندقك. أقسام منفصلة للرجال والنساء مع معالجين محترفين وأجواء هادئة وخاصة.',
      cta: 'احجز جلستك',
      ctaAlt: 'اتصل بنا',
    },
    services: {
      eyebrow: 'الجلسات',
      title: 'قائمة خدماتنا — أسعار واضحة',
      desc: 'جميع الأسعار بالريال السعودي · صنفرة وجه + حمام زيت شعر مجانًا عند حجز خدمتين أو أكثر.',
      currency: 'ريال',
      min: 'دقيقة',
      book: 'احجز',
      categories: {
        massage: { name: 'المساج', desc: 'من التايلندي والسويدي إلى الانعكاسي واللمفاوي — عناية متكاملة.' },
        hammam: { name: 'الحمام المغربي', desc: 'الصابون البلدي المغربي الأصلي، البخار، وطقوس الجسم العريقة.' },
        pedicure: { name: 'البدكير والمنكير', desc: 'عنايةٌ مدروسة لليدين والقدمين.' },
        packages: { name: 'العروض والباقات', desc: 'طقوس متكاملة تجمع المساج والحمام المغربي والبدكير.' },
        vip: { name: 'باقة VIP', desc: 'تجربتنا الشاملة — مساج VIP، حمام مغربي ملكي، وبدكير يد وقدم.' },
      },
      items: [
        { name: 'مساج تايلندي', desc: 'تمديداتٌ موجهة وضغطٌ عميق لإعادة النشاط.', duration: 60, price: 210, cat: 'massage', target: 'both' },
        { name: 'مساج سويدي', desc: 'تقنيةٌ كلاسيكية لطيفة تُجدّد الجسد بإيقاعٍ هادئ.', duration: 60, price: 200, cat: 'massage', target: 'both' },
        { name: 'مساج انعكاسي', desc: 'علاجٌ بنقاط الضغط يركّز على القدمين وتوازن الطاقة.', duration: 60, price: 200, cat: 'massage', target: 'both' },
        { name: 'مساج لمفاوي', desc: 'تقنيات تصريفٍ لطيفة لتقليل التورّم وتحفيز الدورة الدموية.', duration: 60, price: 210, cat: 'massage', target: 'both' },
        { name: 'مساج استرخائي', desc: 'حركاتٌ منسابة بإيقاعٍ هادئ لتحرير التوتر.', duration: 60, price: 200, cat: 'massage', target: 'both' },
        { name: 'حمام مغربي بالصابون + بخار', desc: 'بالصابون المغربي الأصلي مع طقس البخار.', duration: 60, price: 170, cat: 'hammam', target: 'both' },
        { name: 'حمام مغربي + صنفرة جسم + بخار', desc: 'بالصابون المغربي الأصلي مع صنفرة جسم كاملة وبخار.', duration: 75, price: 190, cat: 'hammam', target: 'both' },
        { name: 'بدكير ومنكير يد', desc: 'بدكير ومنكير تقليدي لليدين.', duration: 45, price: 100, cat: 'pedicure', target: 'both' },
        { name: 'بدكير ومنكير قدم', desc: 'بدكير ومنكير مخصّص للقدمين.', duration: 45, price: 110, cat: 'pedicure', target: 'both' },
        { name: 'بدكير ومنكير يد وقدم', desc: 'عنايةٌ كاملة لليدين والقدمين في جلسةٍ واحدة.', duration: 60, price: 210, cat: 'pedicure', target: 'both' },
        { name: 'تنظيف البشرة العميق', desc: 'تنظيف عميق للبشرة لإزالة الشوائب وإعادة النضارة.', duration: 0, price: 160, cat: 'pedicure', target: 'both' },
        { name: 'باقة استرخاء لافندر', desc: 'مساج + حمام مغربي بالصابون + بخار.', duration: 120, price: 340, cat: 'packages', target: 'both' },
        { name: 'باقة عروس لافندر', desc: 'مساج + حمام مغربي + صنفرة جسم + بخار.', duration: 150, price: 370, cat: 'packages', target: 'women' },
        { name: 'باقة عريس لافندر', desc: 'مساج + حمام مغربي + صنفرة جسم + بخار.', duration: 150, price: 370, cat: 'packages', target: 'men' },
        { name: 'باقة VIP', desc: 'مساج VIP + حمام مغربي ملكي + بدكير يد وقدم.', duration: 180, price: 450, cat: 'vip', target: 'both' },
      ],
    },
    why: {
      eyebrow: 'لماذا لافندر',
      title: 'رعايةٌ هادئة، وتفاصيلٌ محسوبة',
      items: [
        { t: 'معالجات معتمدات', d: 'كل فردٍ في فريقنا يحمل شهادةً مهنية.' },
        { t: 'خدمات نسائية', d: 'مساحةٌ خاصة ومريحة مصمّمة للنساء.' },
        { t: 'خدمات منزلية وفندقية', d: 'نأتي إليك — في منزلك أو فندقك في ينبع.' },
        { t: 'حجزٌ بلا عناء', d: 'اختر موعدك في ثوانٍ، عبر الهاتف أو واتساب.' },
      ],
      menItem: { t: 'خدمات رجالية', d: 'مساحةٌ خاصة ومريحة مصمّمة للرجال.' },
    },
    contact: {
      eyebrow: 'زرنا',
      title: 'تعال تجدي سكينتك',
      hours: 'على مدار الساعة · ٢٤/٧',
      phone: '+966 56 456 3997',
      address: 'ينبع، المملكة العربية السعودية',
      cta: 'احجز عبر واتساب',
    },
    footer: { rights: 'جميع الحقوق محفوظة.' },
    switchLang: 'English',
    sections: {
      men: 'قسم الرجال',
      women: 'قسم النساء',
    },
    booking: {
      eyebrow: 'الحجز',
      title: 'احجز جلستك',
      desc: 'أخبرينا قليلًا عن زيارتك — سنؤكّد الحجز عبر واتساب خلال دقائق.',
      name: 'الاسم الكامل',
      namePh: 'اسمك',
      email: 'البريد الإلكتروني (اختياري)',
      emailPh: 'you@example.com',
      duration: 'المدة',
      service: 'الجلسة',
      time: 'الوقت المفضل',
      timePh: 'مثال: السبت، الساعة ٧ مساءً',
      submit: 'إرسال طلب الحجز',
      submitWhatsApp: 'احجز عبر واتساب',
      sending: 'جارٍ الإرسال…',
      successWhatsApp: 'شكرًا! سنفتح واتساب لتأكيد حجزك.',
      errors: {
        name: 'يرجى إدخال اسمك.',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        time: 'يرجى تحديد وقت مفضل.',
      },
      msgTemplate: (name: string, email: string, service: string, duration: number, time: string, sectionName: string) =>
        `طلب حجز جديد من موقع لافندر:\nالقسم: ${sectionName}\nالاسم: ${name}${email ? `\nالبريد: ${email}` : ''}\nالجلسة: ${service}${duration ? ` (${duration} دقيقة)` : ''}\nالوقت المفضل: ${time}`,
    },
  },
};

type Dict = typeof translations['en'];

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private readonly document = inject(DOCUMENT);
  readonly lang = signal<Lang>('ar');
  readonly t = computed<Dict>(() => translations[this.lang()]);
  readonly isAr = computed(() => this.lang() === 'ar');

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('lavender-lang') as Lang;
      if (saved && (saved === 'ar' || saved === 'en')) {
        this.lang.set(saved);
      }
    }

    effect(() => {
      const currentLang = this.lang();
      const currentDir = translations[currentLang].dir;

      if (this.document) {
        this.document.documentElement.lang = currentLang;
        this.document.documentElement.dir = currentDir;
      }

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('lavender-lang', currentLang);
        } catch (e) {}
      }
    });
  }

  toggle(): void {
    this.lang.update((l) => (l === 'ar' ? 'en' : 'ar'));
  }
      }
