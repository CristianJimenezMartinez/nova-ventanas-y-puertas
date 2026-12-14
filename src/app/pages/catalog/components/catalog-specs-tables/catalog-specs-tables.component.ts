import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NovaService } from '../../../../core/services/nova.service';

@Component({
  selector: 'app-catalog-specs-tables',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog-specs-tables.component.html',
  styleUrls: ['./catalog-specs-tables.component.scss']
})
export class CatalogSpecsTablesComponent {
  private readonly novaService = inject(NovaService);

  readonly pvcComparison = this.novaService.pvcComparison;
  readonly glazingSpecs = this.novaService.glazingSpecs;
  readonly innovationFeatures = this.novaService.innovationFeatures;
  readonly finishes = this.novaService.finishes;
}
