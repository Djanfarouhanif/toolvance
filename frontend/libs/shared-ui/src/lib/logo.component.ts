import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Toolvance mark: a T whose stem opens into a V (Tool + adVance). */
@Component({
  selector: 'tv-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 40 40" [attr.width]="size()" [attr.height]="size()" fill="none" stroke="currentColor"
         stroke-width="3" stroke-linecap="square" stroke-linejoin="miter" focusable="false">
      <path d="M5 8h30" />
      <path d="M11 8l9 24 9-24" />
      <path d="M20 32v0" />
    </svg>
  `,
})
export class LogoComponent {
  readonly size = input(36);
}
