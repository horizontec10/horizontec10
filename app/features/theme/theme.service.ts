import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import type { ThemeMode } from './theme.model';

const THEME_STORAGE_KEY = 'horizontec-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly mode = signal<ThemeMode>('light');
  readonly isDark = computed(() => this.mode() === 'dark');

  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    const savedTheme = this.readSavedTheme();
    const systemPreference = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme) {
      this.applyTheme(savedTheme, false);
      return;
    }

    this.syncWithSystem(systemPreference.matches);
    systemPreference.addEventListener('change', (event) => {
      if (!this.readSavedTheme()) this.syncWithSystem(event.matches);
    });
  }

  toggle(): void {
    this.applyTheme(this.isDark() ? 'light' : 'dark');
  }

  setTheme(mode: ThemeMode): void {
    this.applyTheme(mode);
  }

  private applyTheme(mode: ThemeMode, persist = true): void {
    this.mode.set(mode);
    this.document.documentElement.setAttribute('data-theme', mode);
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', mode === 'dark' ? '#0d1724' : '#ffffff');

    if (persist && isPlatformBrowser(this.platformId)) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
        // O tema continua funcionando mesmo quando o armazenamento do navegador está indisponível.
      }
    }
  }

  private syncWithSystem(prefersDark: boolean): void {
    const mode: ThemeMode = prefersDark ? 'dark' : 'light';
    this.mode.set(mode);
    this.document.documentElement.removeAttribute('data-theme');
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', mode === 'dark' ? '#0d1724' : '#ffffff');
  }

  private readSavedTheme(): ThemeMode | null {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null;
    } catch {
      return null;
    }
  }
}
