import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

type ThemeMode = 'light' | 'dark';

@Component({ selector: 'app-root', templateUrl: './app.html', styleUrl: './app.css' })
export class App {
  private readonly document = inject(DOCUMENT);
  protected readonly menuOpen = signal(false);
  protected readonly isDark = signal(false);
  protected readonly currentYear = new Date().getFullYear();
  protected readonly chartBars = [38, 55, 43, 72, 61, 84, 96];
  protected readonly solutions = [
    { number: '01', title: 'Εφαρμογές & συστήματα', text: 'Ψηφιακά εργαλεία σχεδιασμένα γύρω από πραγματικές ανάγκες και καθημερινές ροές εργασίας.' },
    { number: '02', title: 'Web εμπειρίες', text: 'Ιστοσελίδες και ψηφιακές παρουσίες με καθαρή δομή, συνέπεια και έμφαση στη χρηστικότητα.' },
    { number: '03', title: 'Ψηφιακή υποστήριξη', text: 'Από τη διερεύνηση μιας ιδέας έως την εξέλιξη μιας υπάρχουσας λύσης, με πρακτική καθοδήγηση.' },
  ];
  protected readonly steps = [
    { number: '01', title: 'Κατανοούμε', text: 'Ακούμε την ανάγκη, ξεκαθαρίζουμε τον στόχο και ορίζουμε τι έχει πραγματικά σημασία.' },
    { number: '02', title: 'Σχεδιάζουμε', text: 'Οργανώνουμε τη λύση και δίνουμε μορφή σε μια εμπειρία απλή, συνεπή και κατανοητή.' },
    { number: '03', title: 'Υλοποιούμε', text: 'Μετατρέπουμε τον σχεδιασμό σε λειτουργικό ψηφιακό προϊόν, με χώρο για εξέλιξη.' },
  ];

  constructor() {
    const saved = this.document.defaultView?.localStorage.getItem('app-theme-mode') as ThemeMode | null;
    const prefersDark = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    this.applyTheme(saved ?? (prefersDark ? 'dark' : 'light'));
  }

  protected toggleTheme(): void { this.applyTheme(this.isDark() ? 'light' : 'dark'); }
  protected toggleMenu(): void { this.menuOpen.update((open) => !open); }
  protected closeMenu(): void { this.menuOpen.set(false); }

  private applyTheme(mode: ThemeMode): void {
    const html = this.document.documentElement;
    html.setAttribute('data-theme', mode);
    html.classList.toggle('dark', mode === 'dark');
    this.document.defaultView?.localStorage.setItem('app-theme-mode', mode);
    this.isDark.set(mode === 'dark');
  }
}
