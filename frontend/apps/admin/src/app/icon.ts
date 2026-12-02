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
