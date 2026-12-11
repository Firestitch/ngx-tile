import { NgModule, ModuleWithProviders } from '@angular/core';

import { FsTileComponent } from './components/tile/tile.component';
import { FsTilesComponent } from './components/tiles/tiles.component';
import { FsTileCaptionDirective } from './directives/tile-caption.directive';
import { FsTileContentDirective } from './directives/tile-content.directive';
import { FsTileLabelDirective } from './directives/tile-label.directive';


@NgModule({
  imports: [
    FsTileComponent,
    FsTilesComponent,
    FsTileContentDirective,
    FsTileLabelDirective,
    FsTileCaptionDirective,
  ],
  exports: [
    FsTileComponent,
    FsTilesComponent,
    FsTileContentDirective,
    FsTileLabelDirective,
    FsTileCaptionDirective,
  ],
})
export class FsTileModule {
  static forRoot(): ModuleWithProviders<FsTileModule> {
    return {
      ngModule: FsTileModule,
    };
  }
}
