import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Thin line icons (1.5px stroke, 48×48 grid) matching the monochrome identity. */
const ICONS: Record<string, string[]> = {
  text: ['M8 10h32', 'M8 18h32', 'M8 26h24', 'M8 34h28', 'M36 30v10', 'M31 40h10'],
  lock: ['M12 22h24v18H12z', 'M16 22v-6a8 8 0 0 1 16 0v6', 'M24 29v5', 'M22 29h4'],
  braces: ['M18 8c-5 0-6 3-6 7v4c0 3-2 5-5 5 3 0 5 2 5 5v4c0 4 1 7 6 7', 'M30 8c5 0 6 3 6 7v4c0 3 2 5 5 5-3 0-5 2-5 5v4c0 4-1 7-6 7', 'M22 24h4'],
  qr: ['M8 8h12v12H8z', 'M28 8h12v12H28z', 'M8 28h12v12H8z', 'M12 12h4v4h-4z', 'M32 12h4v4h-4z', 'M12 32h4v4h-4z', 'M28 28h4v4', 'M36 28h4', 'M28 36v4h4', 'M36 34v6h4'],
  image: ['M6 10h36v28H6z', 'M6 32l10-10 8 8 6-6 12 12', 'M32 18a3 3 0 1 0 0.01 0'],
  shield: ['M24 6l14 6v10c0 9-6 16-14 20-8-4-14-11-14-20V12z', 'M18 24l5 5 8-9'],
  user: ['M24 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'M10 40c0-8 6-13 14-13s14 5 14 13'],
  bolt: ['M26 6L12 26h11l-2 16 14-20H24z'],
  book: ['M8 10c6-2 11-2 16 2 5-4 10-4 16-2v28c-6-2-11-2-16 2-5-4-10-4-16-2z', 'M24 12v28'],
  arrow: ['M6 24h34', 'M32 16l8 8-8 8'],
  copy: ['M16 16h22v24H16z', 'M10 32V8h22'],
  download: ['M24 8v22', 'M16 22l8 8 8-8', 'M10 38h28'],
  check: ['M10 25l9 9 19-20'],
  menu: ['M8 14h32', 'M8 24h32', 'M8 34h32'],
  close: ['M12 12l24 24', 'M36 12L12 36'],
  refresh: ['M38 18A15 15 0 1 0 39 28', 'M38 8v10H28'],
  'file-check': ['M12 6h18l8 8v28H12z', 'M30 6v8h8', 'M18 28l5 5 9-10'],
  upload: ['M24 34V12', 'M16 20l8-8 8 8', 'M10 38h28'],
  receipt: ['M12 6h24v36l-4-3-4 3-4-3-4 3-4-3-4 3z', 'M18 15h12', 'M18 22h12', 'M18 29h7'],
  'file-pdf': ['M12 6h18l8 8v28H12z', 'M30 6v8h8', 'M17 26h14', 'M17 32h14', 'M17 38h8'],
  'file-image': ['M12 6h18l8 8v28H12z', 'M30 6v8h8', 'M17 36l6-8 5 5 3-3 4 6z', 'M20 20a2 2 0 1 0 0.01 0'],
  'pdf-merge': ['M6 6h14v18H6z', 'M28 6h14v18H28z', 'M13 24v4h22v-4', 'M24 28v6', 'M18 34h12v8H18z'],
  'pdf-split': ['M17 6h14v18H17z', 'M24 24v4', 'M13 32v-4h22v4', 'M6 32h14v10H6z', 'M28 32h14v10H28z'],
  'pdf-rotate': ['M20 16h18v26H20z', 'M8 30V14a8 8 0 0 1 8-8h6', 'M18 2l4 4-4 4'],
  'chevron-up': ['M14 30l10-10 10 10'],
  'chevron-down': ['M14 18l10 10 10-10'],
  clock: ['M24 40a16 16 0 1 0 0-32 16 16 0 0 0 0 32z', 'M24 14v10l7 5'],
  play: ['M16 10l22 14-22 14z'],
  'video-cut': ['M6 10h36v28H6z', 'M24 4v4', 'M24 12v4', 'M24 20v4', 'M24 28v4', 'M24 36v4', 'M24 44v0', 'M11 19l7 5-7 5z', 'M30 19l7 5-7 5z'],
  'video-compress': ['M6 10h36v28H6z', 'M13 18l6 6-6 6', 'M35 18l-6 6 6 6', 'M19 24h-8', 'M29 24h8'],
  'video-mute': ['M6 10h36v28H6z', 'M14 20h5l6-5v18l-6-5h-5z', 'M30 20l8 8', 'M38 20l-8 8'],
  'audio-extract': ['M6 6h26v18H6z', 'M15 11l8 4-8 4z', 'M19 24v6', 'M15 34a4 4 0 1 0 0.01 0', 'M19 38V30l14-4v10', 'M29 40a4 4 0 1 0 0.01 0'],
  'video-gif': ['M6 10h36v28H6z', 'M16 24a8 8 0 0 1 14-5', 'M30 14v5h-5', 'M32 24a8 8 0 0 1-14 5', 'M18 34v-5h5'],
};

@Component({
  selector: 'tv-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tv-icon', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 48 48" [attr.width]="size()" [attr.height]="size()" fill="none" stroke="currentColor"
         stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
})
export class IconComponent {
  readonly name = input.required<string>();
  readonly size = input(24);
  protected readonly paths = computed(() => ICONS[this.name()] ?? []);
}
