import {
  CatalogFinishOption,
  CatalogGlazingSpec,
  CatalogInnovationFeature,
  CatalogPvcComparisonRow
} from '../models/nova.model';

export const NOVA_PVC_COMPARISON_DATA: CatalogPvcComparisonRow[] = [
  {
    model: 'NOVA Revolution 82',
    chambers: '7 / 6',
    depthMm: '82 mm',
    seals: '3 juntas EPDM',
    glazingMm: '44 / 52 mm (Argón 95%)',
    ufValue: '1,00 W/m²K',
    energyClass: 'Clase A++',
    aluCladding: 'Sí (opcional RAL)',
    idealUse: 'Villas de lujo, Passivhaus y viviendas ECCN'
  },
  {
    model: 'NOVA Elite Plus 70',
    chambers: '5 / 5',
    depthMm: '70 mm',
    seals: '2 juntas EPDM',
    glazingMm: '24 / 32 / 40 mm (Argón 95%)',
    ufValue: '1,20 W/m²K',
    energyClass: 'Clase A+',
    aluCladding: 'Hoja desplazada',
    idealUse: 'Vivienda unifamiliar premium y edificios en altura'
  },
  {
    model: 'NOVA Lux 70',
    chambers: '5 / 5',
    depthMm: '70 mm',
    seals: '2 juntas EPDM',
    glazingMm: '24 / 32 / 40 mm (Argón 95%)',
    ufValue: '1,20 W/m²K',
    energyClass: 'Clase A+',
    aluCladding: 'Sí (opcional RAL)',
    idealUse: 'Reforma integral, vivienda y espacios comerciales'
  },
  {
    model: 'NOVA Protec 72',
    chambers: '5 / 5',
    depthMm: '72 mm',
    seals: '2 juntas EPDM',
    glazingMm: '24 / 32 / 40 mm (Argón 95%)',
    ufValue: '1,27 W/m²K',
    energyClass: 'Clase A',
    aluCladding: 'Foliado / Blanco',
    idealUse: 'Promociones residenciales, obra nueva B2B y SATE'
  }
];

export const NOVA_GLAZING_SPECS_DATA: CatalogGlazingSpec[] = [
  {
    id: 'glass-52',
    code: 'TRIPLE VIDRIO 52 MM · PASSIVHAUS',
    title: '4i / 20Ar / 4 / 20Ar / 4MF',
    composition: 'Doble cámara con gas Argón al 95% + intercalario Warm Edge curvado',
    ugValue: 'Ug 0,50 W/m²K',
    highlight: 'Reduce hasta un 75% la pérdida térmica',
    application: 'Viviendas pasivas, zonas climáticas severas y máxima calificación A'
  },
  {
    id: 'glass-44',
    code: 'TRIPLE VIDRIO 44 MM · MULTIFUNCIONAL',
    title: '4i / 16Ar / 4 / 16Ar / 4MF',
    composition: 'Bajo emisivo interior + capa Multifuncional Control Solar exterior',
    ugValue: 'Ug 0,60 W/m²K',
    highlight: 'Bloquea radiación infrarroja estival sin oscurecer',
    application: 'Fachadas orientadas a sur y este en Murcia, Alicante y Costa Blanca'
  },
  {
    id: 'glass-32',
    code: 'TRIPLE VIDRIO 32 MM · ACÚSTICO & SEGURIDAD',
    title: '4i / 10Ar / 4 / 10Ar / 4MF · Laminado / Templado',
    composition: 'Opción vidrio laminado acústico Triplex o templado ESG (10× resistencia)',
    ugValue: 'Ug 0,80 W/m²K · -44 a -47 dB',
    highlight: 'Atenuación urbana y seguridad anti-impacto CTE DB-SUA',
    application: 'Avenidas, hoteles, colegios, clínicas y escaparates comerciales'
  }
];

export const NOVA_INNOVATION_FEATURES_DATA: CatalogInnovationFeature[] = [
  {
    id: 'inn-warm-edge',
    kicker: 'HERMETICIDAD DEL VIDRIO',
    title: 'Intercalario Térmico Curvado Warm Edge',
    metric: '95% Gas Argón',
    description:
      'Marcos intercalarios continuos curvados en las esquinas (en negro, marrón oscuro, marrón claro o gris) que evitan fugas de argón y eliminan condensaciones en el perímetro.'
  },
  {
    id: 'inn-parallel-vent',
    kicker: 'VENTILACIÓN SEGURA RC2',
    title: 'Desplazamiento Paralelo Perimetral de 6 mm',
    metric: 'RC2 Activo · -0,5 °C',
    description:
      'Renueva el aire sin corrientes ni portazos manteniendo el nivel antirrobo RC2 desde el exterior. A 0 °C durante 10 min la estancia solo pierde 0,5 °C frente a 2 °C en batiente tradicional.'
  },
  {
    id: 'inn-smarthome',
    kicker: 'DOMÓTICA & SEGURIDAD',
    title: 'Ventanas Motorizadas CO₂ y Sensor de Alarma',
    metric: 'Detección a 5 mm',
    description:
      'Accionamiento motorizado autónomo o Smart Home sincronizado con sensores de temperatura, humedad y CO₂, más sensores ocultos que alertan a la alarma si la hoja se desplaza 5 mm.'
  },
  {
    id: 'inn-access',
    kicker: 'CONTROL DE ACCESOS B2B',
    title: 'Cerradura Automática y Accesos Smart / Compact',
    metric: '99 Llaves · 25 Cilindros',
    description:
      'Bloqueo multipunto automático con sensor magnético en marco, función OneTouch diurna, gestión por App móvil con registro de eventos y red virtual para hoteles, oficinas y edificios.'
  },
  {
    id: 'inn-alu-cladding',
    kicker: 'HÍBRIDO ESTÉTICO',
    title: 'Recubrimiento Exterior de Aluminio sobre PVC',
    metric: 'Carta RAL + Madera Int.',
    description:
      'Combina la estética metálica de alta gama en cualquier color RAL por el exterior con la máxima eficiencia térmica y calidez foliada del PVC en el interior.'
  },
  {
    id: 'inn-weld-decor',
    kicker: 'ACABADO DE EBANISTERÍA',
    title: 'Soldadura Oculta, Barrotillos y Veneciana en Cámara',
    metric: 'Costura Invisible',
    description:
      'Soldadura perimetral sin cordón visto en ventanas blancas y foliadas, barrotillos interiores (7,5/18 mm) o exteriores (25/40/55 mm), Crystal Light y venecianas integradas en cámara.'
  }
];

export const NOVA_FINISHES_DATA: CatalogFinishOption[] = [
  { name: 'Gris Antracita', family: 'FOLIADO', swatchHex: '#373A3D', detail: 'Foliado estándar arquitectónico RAL 7016' },
  { name: 'Roble Dorado', family: 'FOLIADO', swatchHex: '#9C6B3B', detail: 'Veta cálida clásica de alta resistencia UV' },
  { name: 'Nogal Intenso', family: 'FOLIADO', swatchHex: '#4E3424', detail: 'Madera noble profunda para exteriores' },
  { name: 'Roble Sheffield', family: 'FOLIADO', swatchHex: '#7B6D5F', detail: 'Tono grisáceo contemporáneo de tendencia' },
  { name: 'Roble Montana', family: 'FOLIADO', swatchHex: '#8C6239', detail: 'Textura natural estructurada antihuella' },
  { name: 'Roble Natural', family: 'FOLIADO', swatchHex: '#B68F5E', detail: 'Luminosidad mediterránea en interior' },
  { name: 'Cerezo Oscuro', family: 'FOLIADO', swatchHex: '#5E2C24', detail: 'Rehabilitación clásica y carpintería noble' },
  { name: 'Plata Metalizado', family: 'FOLIADO', swatchHex: '#9FA4A8', detail: 'Estética metálica moderna de fácil limpieza' },
  { name: 'NOVA Spectral Ultramate', family: 'ARQUITECTONICO', swatchHex: '#232426', detail: 'Tacto sedoso ultramate antirreflejo y antihuella' },
  { name: 'Qualicoat Seaside', family: 'ARQUITECTONICO', swatchHex: '#1D1E20', detail: 'Pre-anodizado y lacado marino para primera línea de mar' },
  { name: 'Champagne / Latón', family: 'ARQUITECTONICO', swatchHex: '#C6AD82', detail: 'Anodizados arquitectónicos y acabados bicolor' },
  { name: 'Carta RAL Aluminio', family: 'ARQUITECTONICO', swatchHex: '#EAE5DC', detail: 'Lacados lisos, texturados arena y recubrimiento sobre PVC' }
];
