import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { AdsenseService } from './adsense.service';

/**
 * A labelled ad container. Place it only between editorial blocks, never next to
 * tool controls (Generate / Copy / Download), to avoid accidental clicks.
 * Renders nothing at all when ads are inactive.
 */
@Component({
  selector: 'tv-ad-slot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (placement(); as p) {
      <aside class="ad-slot" [attr.aria-label]="label()">
        <span class="ad-slot__label">{{ label() }}</span>
        <ins
          #ins
          class="adsbygoogle"
          style="display:block"
          [attr.data-ad-client]="ads.ads()?.publisher_id"
          [attr.data-ad-slot]="p.slot_id"
          [attr.data-ad-format]="p.format === 'fluid' ? 'fluid' : p.format"
          [attr.data-ad-layout]="p.format === 'fluid' ? 'in-article' : null"
          data-full-width-responsive="true"
        ></ins>
      </aside>
    }
  `,
})
export class AdSlotComponent implements AfterViewChecked {
  protected readonly ads = inject(AdsenseService);
  readonly key = input.required<string>();
  readonly label = input('Advertisement');
  private readonly ins = viewChild<ElementRef<HTMLElement>>('ins');

  protected readonly placement = computed(() => (this.ads.active() ? this.ads.placement(this.key()) : null));

  ngAfterViewChecked(): void {
    const el = this.ins()?.nativeElement;
    if (el && !el.dataset['tvPushed']) {
      el.dataset['tvPushed'] = '1';
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        /* blocked by an ad blocker: nothing to do */
      }
    }
  }
}
