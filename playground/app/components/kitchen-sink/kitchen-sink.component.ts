import { Component, signal } from '@angular/core';

import { FsTileComponent } from '../../../../src/app/components/tile/tile.component';
import { FsTilesComponent } from '../../../../src/app/components/tiles/tiles.component';
import { FsTileCaptionDirective } from '../../../../src/app/directives/tile-caption.directive';
import { FsTileContentDirective } from '../../../../src/app/directives/tile-content.directive';
import { FsTileLabelDirective } from '../../../../src/app/directives/tile-label.directive';
import { FsTileTone } from '../../../../src/app/interfaces';


@Component({
  selector: 'kitchen-sink',
  templateUrl: 'kitchen-sink.component.html',
  styleUrls: ['kitchen-sink.component.scss'],
  standalone: true,
  imports: [
    FsTilesComponent,
    FsTileComponent,
    FsTileLabelDirective,
    FsTileContentDirective,
    FsTileCaptionDirective,
  ],
})
export class KitchenSinkComponent {

  public selectedStatus = signal<string | null>(null);
  public statuses: { name: string; icon: string; tone: FsTileTone; count: number; caption: string }[] = [
    { name: 'Live', icon: 'check_circle', tone: 'success', count: 42, caption: 'Spending today' },
    { name: 'Low balance', icon: 'warning', tone: 'warning', count: 6, caption: 'Under a week left' },
    { name: 'Disabled', icon: 'block', tone: 'danger', count: 3, caption: 'Closed by Meta' },
    { name: 'In review', icon: 'hourglass_top', tone: 'pending', count: 1, caption: 'Waiting on Meta' },
  ];

}
