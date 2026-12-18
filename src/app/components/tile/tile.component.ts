import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy, Component, computed, contentChild, inject, input, output,
  TemplateRef, ViewEncapsulation,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { FsTileCaptionDirective } from '../../directives/tile-caption.directive';
import { FsTileContentDirective } from '../../directives/tile-content.directive';
import { FsTileLabelDirective } from '../../directives/tile-label.directive';
import { FsTileTone } from '../../interfaces';
import { FsTilesComponent } from '../tiles/tiles.component';


/**
 * One figure and what it counts, on a card that takes the page's light or
 * dark colors from @firestitch/style: its `fsTileLabel`, the figure itself as its
 * `fsTileContent` (formatted by the page), and an optional `fsTileCaption`
 * under it. An icon sits beside the label in the tile's tone. With a link, the
 * whole tile is a way into the page that lists what it counts, and an arrow
 * leans in on hover. With `selected` set, true or false, the tile is a toggle
 * that narrows a list on the same page: it shows pressed while selected, and a
 * click emits `selectedChange` with the opposite.
 */
@Component({
  selector: 'fs-tile',
  templateUrl: 'tile.component.html',
  styleUrls: ['tile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [
    NgTemplateOutlet,
    RouterLink,
    MatIcon,
  ],
  host: {
    '[class]': 'hostClass()',
    // The hooks @firestitch/test finds a tile by: its kind, and its parts in the template
    'data-fs': 'tile',
  },
})
export class FsTileComponent {

  public contentTemplate = contentChild(FsTileContentDirective, { read: TemplateRef });
  public labelTemplate = contentChild(FsTileLabelDirective, { read: TemplateRef });
  public captionTemplate = contentChild(FsTileCaptionDirective, { read: TemplateRef });

  public customClass = input<string | null>(null);
  /**
   * The tile's own fill (a status color), applied inline over its surface.
   * Left out, the background of the fs-tiles it sits in.
   */
  public backgroundColor = input<string | null>(null);
  /** A Material icon ligature, beside the label */
  public icon = input<string | null>(null);
  public tone = input<FsTileTone>('neutral');
  /** The page that lists what it counts, as a routerLink takes it */
  public link = input<unknown[] | string | null>(null);
  /** With a link, the query it is opened with: the filters that narrow it to what the tile counts */
  public queryParams = input<Record<string, unknown> | null>(null);
  /** Whether the list beside it is narrowed to what it counts; null, the tile is no toggle */
  public selected = input<boolean | null>(null);
  /**
   * @deprecated Does nothing: the tile takes the page's light or dark colors
   * from @firestitch/style. Kept so apps that still set it compile.
   */
  public theme = input<'dark' | 'light' | null>(null);
  /** A toggle tile was clicked: whether it should now be selected */
  public selectedChange = output<boolean>();

  public appliedBackgroundColor = computed(() => this.backgroundColor() ?? this._tiles?.backgroundColor() ?? null);
  public hostClass = computed(() => [
    'fs-tile',
    `tone-${this.tone()}`,
    this.customClass(),
  ]
    .filter(Boolean)
    .join(' '));

  /**
   * A tile given its own background picks black or white text by YIQ
   * contrast, the same rule fs-chip uses. With no background at all, the
   * page's light or dark colors apply.
   */
  public textColor = computed(() => {
    const backgroundColor = this.appliedBackgroundColor();

    if (!backgroundColor) {
      return null;
    }

    return this._isContrastYIQBlack(backgroundColor) ? '#393C4A' : '#fff';
  });

  private _tiles = inject(FsTilesComponent, { optional: true });

  public toggle(): void {
    this.selectedChange.emit(!this.selected());
  }

  private _isContrastYIQBlack(hexcolor: string): boolean {
    const hex = hexcolor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;

    return yiq >= 200;
  }

}
