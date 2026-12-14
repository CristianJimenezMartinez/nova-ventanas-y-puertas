import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NovaService } from '../../../../../core/services/nova.service';
import { NovaPdfCatalog } from '../../../../../core/models/nova.model';

@Component({
  selector: 'app-catalog-dossiers',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './catalog-dossiers.component.html',
  styleUrls: ['./catalog-dossiers.component.scss']
})
export class CatalogDossiersComponent {
  private readonly novaService = inject(NovaService);

  readonly allSeriesCount = this.novaService.technicalSeries.length;
  readonly innovationHighlights = this.novaService.innovationFeatures.slice(0, 4);
  readonly pdfCatalogs = this.novaService.pdfCatalogs;

  requestCatalog(catalog: NovaPdfCatalog): void {
    const url = this.novaService.generateCatalogWhatsAppUrl(catalog);
    window.open(url, '_blank');
  }
}
