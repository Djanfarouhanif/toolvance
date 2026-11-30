import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Faq } from '@toolvance/content';

/** Accessible FAQ using native <details>, readable without JavaScript. */
@Component({
  selector: 'tv-faq-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="faq">
      @for (item of items(); track item.q) {
        <details class="faq__item">
          <summary class="faq__q">{{ item.q }}</summary>
          <p class="faq__a">{{ item.a }}</p>
        </details>
      }
    </div>
  `,
})
export class FaqListComponent {
  readonly items = input.required<Faq[]>();
}
