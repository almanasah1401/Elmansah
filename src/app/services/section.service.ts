import { Injectable, signal, effect } from '@angular/core';

export type Section = 'men' | 'women';

@Injectable({
  providedIn: 'root',
})
export class SectionService {
  readonly current = signal<Section>('women');

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('lavender-section') as Section;
      if (saved && (saved === 'men' || saved === 'women')) {
        this.current.set(saved);
      }
    }

    effect(() => {
      const activeSection = this.current();
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('lavender-section', activeSection);
        } catch (e) {}
      }
    });
  }

  setSection(section: Section) {
    this.current.set(section);
  }
}
