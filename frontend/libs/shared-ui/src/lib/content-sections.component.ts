import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Section } from '@toolvance/content';

/** Renders plain-text editorial sections (no innerHTML: content cannot inject markup). */
@Component({
  selector: 'tv-content-sections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (section of sections(); track section.heading; let i = $index) {
      <section class="prose-section" [attr.id]="idPrefix() + i">
        <h2>{{ section.heading }}</h2>
        @for (p of section.paragraphs ?? []; track $index) {
          <p>{{ p }}</p>
        }
        @if (section.list?.length) {
          @if (section.ordered) {
            <ol class="steps">
              @for (item of section.list; track $index) {
                <li>{{ item }}</li>
              }
            </ol>
          } @else {
            <ul>
              @for (item of section.list; track $index) {
                <li>{{ item }}</li>
              }
            </ul>
          }
        }
      </section>
    }
  `,
})
export class ContentSectionsComponent {
  readonly sections = input.required<Section[]>();
  readonly idPrefix = input('section-');
}
