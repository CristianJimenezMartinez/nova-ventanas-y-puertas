import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NovaService } from '../../../../core/services/nova.service';
import { NovaSeriesCategory, NovaTechnicalSeries } from '../../../../core/models/nova.model';
import { CatalogDossiersComponent } from './catalog-dossiers/catalog-dossiers.component';

type CatalogFilter = 'DESTACADAS' | 'TODAS' | NovaSeriesCategory;

@Component({
  selector: 'app-technical-catalog',
  standalone: true,
  imports: [CommonModule, RouterModule, CatalogDossiersComponent],
  templateUrl: './technical-catalog.component.html',
  styleUrls: ['./technical-catalog.component.scss']
})
export class TechnicalCatalogComponent {
  private readonly novaService = inject(NovaService);

  readonly allSeries = this.novaService.technicalSeries;
  readonly technicalFaqs = this.novaService.technicalFaqs;
  readonly selectedCategory = signal<CatalogFilter>('DESTACADAS');

  readonly filteredSeries = computed<NovaTechnicalSeries[]>(() => {
    const cat = this.selectedCategory();
    if (cat === 'DESTACADAS') {
      return this.allSeries.filter(s => s.featured);
    }
    if (cat === 'TODAS') {
      return this.allSeries;
    }
    return this.allSeries.filter(s => s.category === cat);
  });

  setCategory(cat: CatalogFilter): void {
    this.selectedCategory.set(cat);
  }

  scrollToConfigurator(): void {
    document.getElementById('configurador')?.scrollIntoView({ behavior: 'smooth' });
  }
}
