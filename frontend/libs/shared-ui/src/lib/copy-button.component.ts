import { ChangeDetectionStrategy, Component, OnDestroy, input, output, signal } from '@angular/core';
import { IconComponent } from './icon.component';

/** Copies text to the clipboard and confirms visually + to screen readers. */
@Component({
  selector: 'tv-copy-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <button type="button" [class]="variant() === 'ghost' ? 'btn btn--ghost btn--sm' : 'btn btn--sm'"
            [disabled]="!text()" (click)="copy()" [attr.aria-label]="ariaLabel() || null">
      <tv-icon [name]="done() ? 'check' : 'copy'" [size]="16" />
      <span>{{ done() ? copiedLabel() : label() }}</span>
    </button>
    <span class="visually-hidden" aria-live="polite">{{ done() ? copiedLabel() : '' }}</span>
  `,
})
export class CopyButtonComponent implements OnDestroy {
  readonly text = input<string>('');
  readonly label = input('Copy');
  readonly copiedLabel = input('Copied');
  readonly ariaLabel = input('');
  readonly variant = input<'solid' | 'ghost'>('ghost');
  readonly copied = output<void>();
  protected readonly done = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  async copy(): Promise<void> {
    const value = this.text();
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for browsers without async clipboard permission.
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    this.done.set(true);
    this.copied.emit();
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.done.set(false), 1800);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
