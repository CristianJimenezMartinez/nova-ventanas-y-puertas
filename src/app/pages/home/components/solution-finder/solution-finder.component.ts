import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NovaService } from '../../../../core/services/nova.service';
import { SolutionRecommendation, WebLeadSubmission } from '../../../../core/models/nova.model';
import { PortalStoreService } from '../../../../portal/services/portal-store.service';

@Component({
  selector: 'app-solution-finder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './solution-finder.component.html',
  styleUrls: ['./solution-finder.component.scss']
})
export class SolutionFinderComponent {
  private readonly novaService = inject(NovaService);
  private readonly portalStore = inject(PortalStoreService);

  readonly selectedNeed = signal<'ventana' | 'puerta' | 'cerramiento'>('ventana');
  readonly selectedPriority = signal<'aislamiento' | 'diseno' | 'seguridad' | 'eficiencia'>('diseno');

  readonly clientName = signal<string>('');
  readonly clientPhone = signal<string>('');
  readonly clientEmail = signal<string>('');
  readonly clientCity = signal<string>('Murcia');
  readonly projectType = signal<WebLeadSubmission['projectType']>('OBRA_NUEVA');
  readonly leadSubmitted = signal<boolean>(false);
  readonly validationError = signal<string>('');

  readonly recommendation = computed<SolutionRecommendation>(() => {
    return this.novaService.getRecommendation(this.selectedNeed(), this.selectedPriority());
  });

  setNeed(need: 'ventana' | 'puerta' | 'cerramiento'): void {
    this.selectedNeed.set(need);
    this.leadSubmitted.set(false);
    this.validationError.set('');
  }

  setPriority(priority: 'aislamiento' | 'diseno' | 'seguridad' | 'eficiencia'): void {
    this.selectedPriority.set(priority);
    this.leadSubmitted.set(false);
    this.validationError.set('');
  }

  submitLeadToCrm(): void {
    const rec = this.recommendation();
    const name = this.clientName().trim() || 'Cliente Web NOVA';
    const phone = this.clientPhone().trim() || 'Pendiente confirmar';
    const email = this.clientEmail().trim().toLowerCase();
    const city = this.clientCity().trim() || 'Murcia';

    if (email && !this.portalStore.isValidEmail(email)) {
      this.validationError.set('Introduce un correo electrónico válido (ej. nombre@empresa.es).');
      return;
    }

    this.validationError.set('');
    this.portalStore.registerWebLead({
      fullName: name,
      phone,
      email,
      city,
      projectType: this.projectType(),
      recommendedSystem: `${rec.title} (${rec.system})`
    });

    this.leadSubmitted.set(true);
  }

  openEmailDirect(): void {
    const rec = this.recommendation();
    const subject = `Solicitud de estudio técnico NOVA · ${rec.system} (${this.clientCity() || 'Murcia'})`;
    const body = [
      'Hola equipo de NOVA Ventanas & Puertas,',
      '',
      'Solicito estudio técnico y valoración para mi proyecto:',
      `• Nombre / Empresa: ${this.clientName().trim() || 'Por indicar'}`,
      `• Teléfono: ${this.clientPhone().trim() || 'Por indicar'}`,
      `• Correo: ${this.clientEmail().trim() || 'Por indicar'}`,
      `• Municipio de la obra: ${this.clientCity().trim() || 'Murcia'}`,
      `• Tipología: ${this.projectType()}`,
      `• Solución recomendada: ${rec.title}`,
      `• Sistema: ${rec.system}`,
      '',
      'Adjunto / facilitaré planos o mediciones si procede. Gracias.'
    ].join('\n');
    window.location.href = `mailto:nova@gruposoto.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  openWhatsAppDirect(): void {
    const rec = this.recommendation();
    const url = this.novaService.generateWhatsAppUrl(rec, {
      fullName: this.clientName(),
      phone: this.clientPhone(),
      email: this.clientEmail(),
      city: this.clientCity(),
      projectType: this.projectType()
    });
    window.open(url, '_blank');
  }
}
