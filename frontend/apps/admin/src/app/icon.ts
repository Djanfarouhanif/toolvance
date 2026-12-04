import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Line icons for the admin shell (24×24 grid, 1.8px stroke). */
const ICONS: Record<string, string[]> = {
  grid: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  tools: ['M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5', 'M14.5 6.5L17 4l3 3-2.5 2.5'],
  mail: ['M3 6h18v12H3z', 'M3 7l9 6 9-6'],
  external: ['M14 4h6v6', 'M20 4l-9 9', 'M18 14v6H4V6h6'],
  logout: ['M10 4H4v16h6', 'M14 8l4 4-4 4', 'M18 12H9'],
  refresh: ['M20 11a8 8 0 1 0-2 5.3', 'M20 4v7h-7'],
  cursor: ['M5 3l14 7-6 2-2 6z'],
  download: ['M12 4v11', 'M7 10l5 5 5-5', 'M5 20h14'],
  package: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M4 7.5l8 4.5 8-4.5', 'M12 12v9'],
  chevron: ['M7 10l5 5 5-5'],
  sun: ['M12 8a4 4 0 1 0 0.01 0', 'M12 2v2', 'M12 20v2', 'M4.9 4.9l1.4 1.4', 'M17.7 17.7l1.4 1.4', 'M2 12h2', 'M20 12h2', 'M4.9 19.1l1.4-1.4', 'M17.7 6.3l1.4-1.4'],
  moon: ['M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z'],
  alert: ['M12 4l9 16H3z', 'M12 10v4', 'M12 17h.01'],
  copy: ['M9 9h11v11H9z', 'M5 15V4h11'],
  globe: ['M12 3a9 9 0 1 0 0.01 0', 'M3 12h18', 'M12 3c3 3.5 3 14.5 0 18', 'M12 3c-3 3.5-3 14.5 0 18'],
  clock: ['M12 3a9 9 0 1 0 0.01 0', 'M12 7v5l3 2'],
  eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0.01 0'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
};

@Component({
  selector: 'tva-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', style: 'display:inline-flex' },
  template: `
    <svg viewBox="0 0 24 24" [attr.width]="size()" [attr.height]="size()" fill="none" stroke="currentColor"
         stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
})
export class AdminIcon {
  readonly name = input.required<string>();
  readonly size = input(20);
  protected readonly paths = computed(() => ICONS[this.name()] ?? []);
}
