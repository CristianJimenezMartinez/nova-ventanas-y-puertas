import {
  CatalogSeries,
  CrmLeadItem,
  EmailAccountConfig,
  EmailMessageItem,
  GlassComposition,
  PortalQuote,
  ShutterAndSolarOption,
  VeriFactuInvoice,
  WarehouseOrder
} from '../models/portal.models';
import { PricingMatrixEngineService } from './pricing-matrix-engine.service';
import { VeriFactuXmlService } from './verifactu-xml.service';

export const INITIAL_CATALOG_SERIES: CatalogSeries[] = [
  {
    id: 'serie-nova-therm-82',
    code: 'NT-82-OB2H',
    publicName: 'NOVA THERM 82 Triple Junta · Oscilobatiente 2 Hojas',
    supplierBrand: 'Gama Europea PVC Clase A (7 Cámaras)',
    showSupplierOnWeb: false,
    material: 'PVC',
    openingType: 'OSCILOBATIENTE_2H',
    pricingMode: 'CARPENTRY_ONLY',
    baseGlassIncludedCreditPerM2: 0,
    supplierDiscountChain: [50, 5],
    retailMarginMultiplier: 1.75,
    colorSurchargePercent: {
      BLANCO_ESTANDAR: 0,
      FOLIO_1_CARA: 18,
      FOLIO_2_CARAS: 28,
      LACADO_QUALICOAT: 25,
      BICOLOR_ARQUITECTONICO: 32,
      MADERA_NOBLE: 38
    },
    widthsMm: [800, 1000, 1200, 1400, 1600, 1800, 2000],
    heightsMm: [800, 1000, 1200, 1400, 1600, 2000, 2200],
    matrixTariffPrices: [
      [420, 465, 515, 565, 620, 680, 745],
      [460, 510, 565, 625, 685, 750, 820],
      [505, 560, 620, 685, 755, 825, 900],
      [555, 615, 680, 750, 825, 905, 985],
      [610, 675, 745, 820, 900, 985, 1075],
      [715, 790, 875, 965, 1060, 1160, 1265],
      [780, 865, 955, 1050, 1155, 1265, 1380]
    ],
    minWidthMm: 600,
    maxWidthMm: 2400,
    minHeightMm: 600,
    maxHeightMm: 2400,
    onlineStoreEnabled: true
  },
  {
    id: 'serie-nova-alu-minimal-75',
    code: 'NAM-75-HO1H',
    publicName: 'NOVA ALU MINIMAL 75 RPT · Hoja Oculta 1 Hoja Oscilobatiente',
    supplierBrand: 'Sistema Arquitectónico Aluminio Hoja Oculta',
    showSupplierOnWeb: false,
    material: 'ALUMINIO',
    openingType: 'OSCILOBATIENTE_1H',
    pricingMode: 'INCLUDES_BASE_GLASS',
    baseGlassIncludedCreditPerM2: 34,
    supplierDiscountChain: [45, 5],
    retailMarginMultiplier: 1.8,
    colorSurchargePercent: {
      BLANCO_ESTANDAR: 0,
      FOLIO_1_CARA: 14,
      FOLIO_2_CARAS: 22,
      LACADO_QUALICOAT: 12,
      BICOLOR_ARQUITECTONICO: 24,
      MADERA_NOBLE: 35
    },
    widthsMm: [600, 800, 1000, 1200, 1400, 1600],
    heightsMm: [800, 1000, 1200, 1400, 1600, 2100],
    matrixTariffPrices: [
      [510, 565, 625, 690, 760, 835],
      [560, 625, 690, 765, 845, 925],
      [620, 690, 765, 845, 930, 1020],
      [685, 760, 840, 930, 1025, 1125],
      [755, 835, 925, 1020, 1125, 1235],
      [890, 985, 1090, 1205, 1325, 1455]
    ],
    minWidthMm: 500,
    maxWidthMm: 1600,
    minHeightMm: 600,
    maxHeightMm: 2300,
    onlineStoreEnabled: true
  },
  {
    id: 'serie-nova-horizon-lift',
    code: 'NHL-160-EL2H',
    publicName: 'NOVA HORIZON LIFT Cota Cero · Corredera Elevable 2 Hojas',
    supplierBrand: 'Sistema Elevable Minimalista Cota Cero',
    showSupplierOnWeb: false,
    material: 'ALUMINIO',
    openingType: 'ELEVABLE_2H',
    pricingMode: 'CARPENTRY_ONLY',
    baseGlassIncludedCreditPerM2: 0,
    supplierDiscountChain: [42, 5],
    retailMarginMultiplier: 1.75,
    colorSurchargePercent: {
      BLANCO_ESTANDAR: 0,
      FOLIO_1_CARA: 15,
      FOLIO_2_CARAS: 22,
      LACADO_QUALICOAT: 10,
      BICOLOR_ARQUITECTONICO: 20,
      MADERA_NOBLE: 35
    },
    widthsMm: [2000, 2500, 3000, 3500, 4000, 4500],
    heightsMm: [2000, 2200, 2400, 2600, 2800],
    matrixTariffPrices: [
      [1890, 2140, 2420, 2720, 3050, 3410],
      [2040, 2310, 2610, 2940, 3290, 3680],
      [2210, 2500, 2825, 3180, 3560, 3980],
      [2390, 2710, 3060, 3440, 3860, 4310],
      [2590, 2935, 3315, 3730, 4185, 4675]
    ],
    minWidthMm: 1800,
    maxWidthMm: 5500,
    minHeightMm: 1900,
    maxHeightMm: 3000,
    onlineStoreEnabled: false
  },
  {
    id: 'serie-nova-shield-rc3',
    code: 'NSH-95-PIV',
    publicName: 'NOVA SHIELD Pivot & Acorazada RC3 · Puerta Entrada Coplanar',
    supplierBrand: 'División Puertas Monumentales RC3',
    showSupplierOnWeb: false,
    material: 'PUERTAS',
    openingType: 'PUERTA_PIVOTANTE',
    pricingMode: 'CARPENTRY_ONLY',
    baseGlassIncludedCreditPerM2: 0,
    supplierDiscountChain: [40],
    retailMarginMultiplier: 1.7,
    colorSurchargePercent: {
      BLANCO_ESTANDAR: 0,
      FOLIO_1_CARA: 12,
      FOLIO_2_CARAS: 18,
      LACADO_QUALICOAT: 10,
      BICOLOR_ARQUITECTONICO: 18,
      MADERA_NOBLE: 26
    },
    widthsMm: [1000, 1200, 1400, 1600, 1800],
    heightsMm: [2100, 2300, 2500, 2800, 3000],
    matrixTariffPrices: [
      [2450, 2720, 3010, 3340, 3690],
      [2680, 2980, 3295, 3650, 4030],
      [2940, 3260, 3610, 3990, 4410],
      [3290, 3650, 4040, 4470, 4940],
      [3620, 4015, 4445, 4920, 5435]
    ],
    minWidthMm: 900,
    maxWidthMm: 2000,
    minHeightMm: 2000,
    maxHeightMm: 3200,
    onlineStoreEnabled: false
  }
];

export const INITIAL_GLASS_COMPOSITIONS: GlassComposition[] = [
  {
    id: 'glass-be-argon-4-16-4',
    code: 'VID-BE-24',
    name: 'Doble 4 / 16 Argón / 4 Bajo Emisivo + Control Solar',
    thicknessMm: 24,
    ugValue: '1.0 W/m²K',
    rwDb: 33,
    gSolar: '0.38',
    costPerM2Eur: 44,
    minBillableM2: 0.5,
    weightKgPerM2: 20,
    isSafetyLaminated: false
  },
  {
    id: 'glass-laminar-silence-44-16-6',
    code: 'VID-LAM-SIL-30',
    name: 'Seguridad Acústico 4+4.2 Silence / 16 Argón / 6 Control Solar (CTE DB-SUA 2)',
    thicknessMm: 30,
    ugValue: '1.0 W/m²K',
    rwDb: 42,
    gSolar: '0.36',
    costPerM2Eur: 78,
    minBillableM2: 0.5,
    weightKgPerM2: 35,
    isSafetyLaminated: true
  },
  {
    id: 'glass-triple-passiv-48',
    code: 'VID-TRI-PASSIV-48',
    name: 'Triple Passivhaus 4+4.2 / 14 Ar / 4 / 14 Ar / 4+4.2 Doble Bajo Emisivo',
    thicknessMm: 48,
    ugValue: '0.5 W/m²K',
    rwDb: 46,
    gSolar: '0.34',
    costPerM2Eur: 124,
    minBillableM2: 0.5,
    weightKgPerM2: 50,
    isSafetyLaminated: true
  },
  {
    id: 'glass-rc2-66-16-6',
    code: 'VID-RC2-34',
    name: 'Antirrobo 6+6.2 Butiral Acústico / 16 Argón / 6 Templado Solar',
    thicknessMm: 34,
    ugValue: '1.0 W/m²K',
    rwDb: 45,
    gSolar: '0.36',
    costPerM2Eur: 112,
    minBillableM2: 0.5,
    weightKgPerM2: 45,
    isSafetyLaminated: true
  }
];

export const INITIAL_SHUTTER_OPTIONS: ShutterAndSolarOption[] = [
  {
    id: 'shutter-none',
    code: 'SIN-CAJON',
    name: 'Sin cajón de persiana (Luz 100% libre)',
    category: 'SIN_PERSIANA',
    boxHeightDeductionMm: 0,
    pricePerM2Eur: 0,
    motorAddonEur: 0
  },
  {
    id: 'shutter-monoblock-185',
    code: 'CAJ-ISO-185',
    name: 'Cajón Monoblock Termoacústico Rw 42dB (185 mm) + Lama Aluminio Térmica',
    category: 'MONOBLOCK_PVC',
    boxHeightDeductionMm: 185,
    pricePerM2Eur: 86,
    motorAddonEur: 135
  },
  {
    id: 'shutter-autoblocante-200',
    code: 'CAJ-SEC-200',
    name: 'Cajón Aislado 200 mm + Lama Aluminio Extruido Autoblocante Antirrobo',
    category: 'MONOBLOCK_PVC',
    boxHeightDeductionMm: 200,
    pricePerM2Eur: 142,
    motorAddonEur: 165
  }
];

export const INITIAL_WAREHOUSE_ORDERS: WarehouseOrder[] = [];

export const INITIAL_EMAIL_ACCOUNTS: EmailAccountConfig[] = [
  {
    id: 'mail-nova-soto',
    aliasName: 'NOVA Ventanas & Puertas · Comercial y Oficina Técnica',
    emailAddress: 'nova@gruposoto.es',
    department: 'PRESUPUESTOS',
    smtpHost: 'smtp.ionos.es',
    smtpPort: 587,
    imapHost: 'imap.ionos.es',
    imapPort: 993,
    useTls: true,
    status: 'CONECTADO_OK',
    signatureHtml: 'NOVA Ventanas & Puertas · GRUPO SOTO EMPRESARIAL SL · +34 613 75 42 71 · nova@gruposoto.es'
  },
  {
    id: 'mail-gerencia-soto',
    aliasName: 'Gerencia General · Grupo Soto',
    emailAddress: 'gerencia@gruposoto.es',
    department: 'GENERAL',
    smtpHost: 'smtp.ionos.es',
    smtpPort: 587,
    imapHost: 'imap.ionos.es',
    imapPort: 993,
    useTls: true,
    status: 'CONECTADO_OK',
    signatureHtml: 'GRUPO SOTO EMPRESARIAL SL · NOVA Ventanas & Puertas'
  }
];

export const INITIAL_EMAIL_MESSAGES: EmailMessageItem[] = [];

export const INITIAL_CRM_LEADS: CrmLeadItem[] = [];

export function buildSeedQuotes(_pricingEngine: PricingMatrixEngineService): PortalQuote[] {
  return [];
}

export function buildSeedChainedInvoices(_verifactuXml: VeriFactuXmlService): VeriFactuInvoice[] {
  return [];
}
