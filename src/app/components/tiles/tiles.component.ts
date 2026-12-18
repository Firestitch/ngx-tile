import {
  ChangeDetectionStrategy, Component, input, ViewEncapsulation,
} from '@angular/core';


/**
 * A row of tiles in a grid, as many to a line as fit. Its background is the
 * default of the tiles inside it, which each read it from here; a tile's own
 * background wins over it.
 */
@Component({
  selector: 'fs-tiles',
  templateUrl: 'tiles.component.html',
  styleUrls: ['tiles.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  host: {
    class: 'fs-tiles',
    // The hook @firestitch/test finds a row of tiles by
    'data-fs': 'tiles',
  },
})
export class FsTilesComponent {

  public backgroundColor = input<string | null>(null);

}
