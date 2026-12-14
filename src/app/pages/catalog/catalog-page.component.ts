import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../home/components/header/header.component';
import { FooterComponent } from '../home/components/footer/footer.component';
import { SolutionFinderComponent } from '../home/components/solution-finder/solution-finder.component';
import { CatalogSpecsTablesComponent } from './components/catalog-specs-tables/catalog-specs-tables.component';
import { NovaService } from '../../core/services/nova.service';
import { SeoService } from '../../core/services/seo.service';
import { NovaSeriesCategory, NovaTechnicalSeries } from '../../core/models/nova.model';

type FullCatalogFilter = 'TODAS' | NovaSeriesCategory;

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    SolutionFinderComponent,
    CatalogSpecsTablesComponent
  ],
  templateUrl: './catalog-page.component.html',
  styleUrls: ['./catalog-page.component.scss']
})
export class CatalogPageComponent implements OnInit {
  private readonly novaService = inject(NovaService);
  private readonly seoService = inject(SeoService);

  readonly allSeries = this.novaService.technicalSeries;
  readonly faqs = this.novaService.technicalFaqs;
  readonly selectedCategory = signal<FullCatalogFilter>('TODAS');

  readonly filteredSeries = computed<NovaTechnicalSeries[]>(() => {
    const cat = this.selectedCategory();
    if (cat === 'TODAS') {
      return this.allSeries;
    }
    return this.allSeries.filter(s => s.category === cat);
  });

  readonly familyCounts = computed(() => ({
    TODAS: this.allSeries.length,
    PVC: this.allSeries.filter(s => s.category === 'PVC').length,
    ALUMINIO: this.allSeries.filter(s => s.category === 'ALUMINIO').length,
    PORTAL: this.allSeries.filter(s => s.category === 'PORTAL').length,
    PUERTAS: this.allSeries.filter(s => s.category === 'PUERTAS').length,
    CERRAMIENTOS: this.allSeries.filter(s => s.category === 'CERRAMIENTOS').length,
    MIXTO: this.allSeries.filter(s => s.category === 'MIXTO').length
  }));

  ngOnInit(): void {
    this.seoService.applyCatalogSeo();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }

  setCategory(cat: FullCatalogFilter): void {
    this.selectedCategory.set(cat);
  }

  scrollToConfigurator(): void {
    document.getElementById('configurador')?.scrollIntoView({ behavior: 'smooth' });
  }

  openB2bWhatsApp(): void {
    const msg =
      'Hola NOVA Ventanas & Puertas,\n\n' +
      'Estoy revisando el Catálogo Completo en novaventanasypuertas.com/catalogo y deseo solicitar estudio técnico y tarifas para mi proyecto / empresa.';
    window.open(`https://wa.me/34613754271?text=${encodeURIComponent(msg)}`, '_blank');
  }
}
