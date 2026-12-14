import {
  NovaPdfCatalog,
  NovaTechnicalFaq,
  SolutionRecommendation
} from '../models/nova.model';

export { NOVA_TECHNICAL_SERIES_DATA } from './nova-catalog-extended.data';
export {
  NOVA_FINISHES_DATA,
  NOVA_GLAZING_SPECS_DATA,
  NOVA_INNOVATION_FEATURES_DATA,
  NOVA_PVC_COMPARISON_DATA
} from './nova-catalog-specs.data';

export const NOVA_PDF_CATALOGS_DATA: NovaPdfCatalog[] = [
  {
    id: 'cat-nova-general-72',
    code: 'DOSSIER PRINCIPAL · EDICIÓN ESPAÑOL',
    title: 'Catálogo General NOVA — Sistemas de Ventanas y Puertas Premium',
    subtitle:
      'Gama completa de ventanas PVC (Revolution, Elite Plus, Lux, Protec), triple vidrio Argón 95%, puertas HPL/balconeras, sistemas Portal, plegables, Invisifold, aluminio, fachadas y jardines de invierno.',
    pages: 72,
    category: 'CATÁLOGO MAESTRO B2B / B2C',
    specs: [
      '4 series PVC (70–82 mm) + Aluminio RPT y Fachadas',
      'Tablas técnicas de acristalamiento, herrajes RC1–RC3 y domótica',
      'Puertas HPL, autoLock AV3, plegables e Invisifold'
    ],
    downloadUrl: '/catalogs/Catalogo_NOVA_Ventanas_y_Puertas_ES.pdf',
    requestSubject: 'Catálogo General NOVA Ventanas & Puertas (72 págs.)',
    badgeNote: 'RECOMENDADO EMPRESAS'
  },
  {
    id: 'cat-puertas-seguridad-98',
    code: 'DOSSIER 02 · PUERTAS DE SEGURIDAD',
    title: 'Colección de Puertas Acorazadas, HPL, Lampre y Puertas Técnicas',
    subtitle:
      'Colecciones residenciales de seguridad metálica (Europe, Modern, Classic, Decoline) para piso y chalet, puertas de entrada Aluminio RPT/PVC HPL y puertas técnicas higiénicas.',
    pages: 98,
    category: 'PUERTAS & SEGURIDAD',
    specs: [
      '4 colecciones residenciales con núcleo de lana de roca',
      'Puertas de fachada HPL/Lampre y acceso biométrico',
      'Puertas técnicas lavables para clínicas, hoteles y colegios'
    ],
    requestSubject: 'Dossier de Puertas Acorazadas, Entrada HPL y Puertas Técnicas PVC',
    badgeNote: 'ENVÍO OFICINA TÉCNICA'
  },
  {
    id: 'cat-mallorquinas-skuro-15',
    code: 'DOSSIER 03 · CONTROL SOLAR',
    title: 'Catálogo Técnico de Contraventanas y Mallorquinas NOVA Skuro',
    subtitle:
      'Planos a escala 1:1 y 1:2 de contraventanas con hoja de 48 mm, lamas machihembradas de 120 mm, goznes rústicos a pared y marcos Reforma 50/100.',
    pages: 15,
    category: 'CONTROL SOLAR & REHABILITACIÓN',
    specs: [
      'Secciones constructivas 1:1 y 1:2 con cotas de fabricación',
      'Pernios vistos u ocultos regulables ±4 mm y cremonas rústicas',
      'Marcos Reforma 50, 50×25, 100 y manillas embutidas ZERO/LIFT'
    ],
    downloadUrl: '/catalogs/NOVA_Catalogo_Mallorquinas_Skuro_ES.pdf',
    requestSubject: 'Catálogo Técnico de Mallorquinas y Contraventanas NOVA Skuro (15 págs.)',
    badgeNote: 'PLANOS 1:1 Y 1:2'
  },
  {
    id: 'cat-prescripcion-b2b',
    code: 'DOSSIER 04 · CANAL PROFESIONAL B2B',
    title: 'Dossier de Prescripción CTE, Acabados y Suministro para Empresas',
    subtitle:
      'Documentación para constructoras, estudios de arquitectura, rehabilitadores SATE, fabricantes de viviendas modulares, distribuidores y hoteles: Marcado CE, DoP, carta de acabados y tarifas B2B.',
    pages: 133,
    category: 'PRESCRIPCIÓN B2B & CONTRACT',
    specs: [
      'Fichas CTE DB-HE / DB-HR / DB-SUA y Marcado CE oficial',
      'Carta de foliados estándar, Spectral Ultramate y RAL Seaside',
      'Suministro directo a obra o llave en mano UNE 85219'
    ],
    requestSubject: 'Dossier de Prescripción B2B, Fichas CTE y Condiciones para Empresas',
    badgeNote: 'CONSTRUCTORAS & ARQUITECTOS'
  }
];

export const NOVA_TECHNICAL_FAQS_DATA: NovaTechnicalFaq[] = [
  {
    id: 'faq-1',
    question: '¿Qué diferencia existe entre las 4 series de ventanas PVC NOVA (Revolution 82, Elite Plus 70, Lux 70 y Protec 72)?',
    answer:
      'NOVA Revolution 82 (7/6 cámaras, 3 juntas, Uf 1,0 W/m²K, triple vidrio hasta 52 mm, Clase A++) está pensada para viviendas Passivhaus y alto standing. Elite Plus 70 ofrece hoja desplazada de diseño (Clase A+), Lux 70 es la opción más versátil con recubrimiento exterior de aluminio opcional (Clase A+), y Protec 72 (Clase A) optimiza la relación calidad-precio en promociones residenciales y rehabilitación SATE.',
    normativeTag: 'UNE-EN 12608 · CTE DB-HE1'
  },
  {
    id: 'faq-2',
    question: '¿Qué diferencia real hay entre una ventana de Aluminio RPT de Hoja Oculta y una de PVC Clase A?',
    answer:
      'El PVC Clase A (serie NOVA Revolution 82) ofrece la menor conductividad térmica natural (Uw desde 0,72 W/m²K) y esquinas soldadas herméticamente, siendo imbatible en aislamiento térmico y acústico (hasta 47 dB). El Aluminio RPT de Hoja Oculta (NOVA ALU Minimal 75) aporta mayor rigidez estructural para grandes formatos con sección vista de solo 50 mm y lacado marino Qualicoat Seaside.',
    normativeTag: 'UNE-EN 14351-1 · Qualicoat Seaside'
  },
  {
    id: 'faq-3',
    question: '¿Por qué es tan importante el montaje en obra y qué ofrece NOVA a constructoras, arquitectos y hoteles (B2B)?',
    answer:
      'Una ventana de altas prestaciones pierde hasta un 40% de su aislamiento si se sella mal. Para clientes particulares y B2B (constructoras, promotoras, arquitectos, casas modulares, rehabilitadoras SATE y hoteles) ofrecemos tanto suministro directo a obra como instalación certificada con equipos propios según UNE 85219, además de fichas CTE, Marcado CE, DoP, facturación con ISP/VeriFactu y showroom en Molina de Segura.',
    normativeTag: 'UNE 85219 · Canal B2B Grupo Soto'
  },
  {
    id: 'faq-4',
    question: '¿Qué tipo de vidrio necesito en Murcia y Alicante para frenar el calor en verano y el ruido?',
    answer:
      'En el clima mediterráneo (Zonas B3 y C3/B4 del CTE), instalamos triples acristalamientos con gas Argón al 95% (32, 44 o 52 mm, Ug desde 0,50 W/m²K), intercalario térmico curvado Warm Edge y capa Multifuncional de Control Solar (g ≤ 0,38) que frena más del 60% de la radiación infrarroja, combinados con laminares acústicos de hasta 47 dB.',
    normativeTag: 'CTE DB-HE1 · DB-HR · Argón 95%'
  },
  {
    id: 'faq-5',
    question: '¿Cómo funciona la ventilación paralela segura RC2 y el control de acceso inteligente en puertas?',
    answer:
      'Nuestros sistemas practicables y portales correderos PAS desplazan toda la hoja 6 mm en paralelo al marco, renovando el aire sin corrientes ni pérdida brusca de temperatura mientras mantienen la resistencia antirrobo RC2. En puertas de entrada y contract ofrecemos cerradura automática con sensor magnético y gestión Smart/Compact (App hasta 99 llaves y 25 cilindros o red virtual para hoteles y oficinas).',
    normativeTag: 'DIN EN 1627 RC2 · Smart Home'
  },
  {
    id: 'faq-6',
    question: '¿Cuándo es obligatorio instalar vidrio laminar de seguridad según normativa?',
    answer:
      'El Código Técnico de la Edificación (CTE DB-SUA 2) exige vidrio laminar o templado de seguridad (clasificación 1B1 / 2B2 según UNE-EN 12600) en todas las puertas, balconeras, fijos inferiores y acristalamientos situados a menos de 900 mm del suelo.',
    normativeTag: 'CTE DB-SUA 2 · UNE-EN 12600'
  },
  {
    id: 'faq-7',
    question: '¿Cómo funcionan las deducciones fiscales en el IRPF por cambio de ventanas?',
    answer:
      'La normativa estatal permite deducir en el IRPF un 20% al reducir al menos un 7% la demanda de calefacción y refrigeración, un 40% al reducir un 30% el consumo de energía primaria no renovable (o alcanzar clase A o B), y hasta un 60% en actuaciones de edificio. Entregamos factura oficial, Marcado CE y DoP para los certificados energéticos.',
    normativeTag: 'Deducciones IRPF · Eficiencia Energética'
  }
];

export const NOVA_RECOMMENDATIONS_MAP: Record<string, SolutionRecommendation> = {
  'ventana-aislamiento': {
    title: 'TU SOLUCIÓN NOVA: Sistema NOVA REVOLUTION 82 con Triple Vidrio Acústico',
    system: 'NOVA REVOLUTION 82 · PVC Clase A++ (7/6 Cámaras y Triple Junta EPDM)',
    material: 'PVC de Alta Densidad con Soldadura Oculta e Intercalario Warm Edge',
    finish: 'Gris Antracita 7016 Ultramate, Roble Natural o Recubrimiento Aluminio RAL',
    benefit: 'Atenuación acústica Rw de hasta 47 dB y transmitancia Uw desde 0,72 W/m²K (Clase 4).',
    imageUrl: 'assets/images/material-pvc.jpg'
  },
  'ventana-diseno': {
    title: 'TU SOLUCIÓN NOVA: Ventana Arquitectónica NOVA ALU MINIMAL 75 Hoja Oculta',
    system: 'NOVA ALU MINIMAL 75 RPT · Bisagras y Sensores Ocultos',
    material: 'Aluminio Arquitectónico con Rotura de Puente Térmico de 35 mm',
    finish: 'Negro Azabache Mate Qualicoat Seaside o Anodizado Champagne',
    benefit: 'Sección vista frontal de solo 50 mm con un 22% más de luz natural.',
    imageUrl: 'assets/images/material-aluminio.jpg'
  },
  'ventana-seguridad': {
    title: 'TU SOLUCIÓN NOVA: Ventana Antiefracción Certificada DIN EN 1627 RC2/RC3',
    system: 'NOVA REVOLUTION 82 / ALU MINIMAL 75 con Herraje Perimetral RC2 + Sensor 5 mm',
    material: 'Perfilería Reforzada + Triple Vidrio Laminado Triplex + Ventilación Paralela RC2',
    finish: 'Gris Grafito Texturado con Manilla Secustik / SecuForte con Llave',
    benefit: 'Bulones octogonales antipalanca, placa antitaladro y ventilación segura RC2.',
    imageUrl: 'assets/images/pilar-seguridad.jpg'
  },
  'ventana-eficiencia': {
    title: 'TU SOLUCIÓN NOVA: Sistema Passivhaus NOVA REVOLUTION 82 / HYBRID WOOD 90',
    system: 'Carpintería de Consumo Casi Nulo (CTE DB-HE1) con Triple Vidrio 52 mm Argón 95%',
    material: 'PVC 82 mm Triple Junta (Ug 0,50) o Mixto Aluminio-Madera Noble',
    finish: 'Blanco Cálido Seda, NOVA Spectral o Roble Europeo Interior',
    benefit: 'Reduce hasta un 75% la pérdida térmica por vidrio y califica para deducción IRPF (hasta 60%).',
    imageUrl: 'assets/images/pilar-eficiencia.jpg'
  },
  'puerta-aislamiento': {
    title: 'TU SOLUCIÓN NOVA: Puerta de Entrada NOVA ENTRY T125 / SHIELD 95',
    system: 'Panel HPL 1,5 mm o Coplanar 95 mm con Umbral RPT y Sensor Magnético autoLock',
    material: 'Aluminio RPT 78/95 mm o PVC 82 mm con Doble Junta EPDM y Acero Inox',
    finish: 'Panel Enrasado Piedra Sinterizada, Roble Sheffield o Antracita Mate',
    benefit: 'Transmitancia Ud desde 0,68 W/m²K y sellado hermético automático al cerrar.',
    imageUrl: 'assets/images/solution-puertas.jpg'
  },
  'puerta-diseno': {
    title: 'TU SOLUCIÓN NOVA: Puerta Pivotante Monumental NOVA SHIELD Pivot',
    system: 'Eje Pivotante Excéntrico Oculto para Hojas de hasta 3,20 m + Acceso Biométrico',
    material: 'Panel Coplanar Mixto Aluminio, Porcelánico Técnico, HPL y Madera Noble',
    finish: 'Roble Natural con Perfilería Negra e Iluminación LED en Tirador',
    benefit: 'Apertura arquitectónica fluida sin bisagras vistas y presencia escultórica.',
    imageUrl: 'assets/images/pivot-door.jpg'
  },
  'puerta-seguridad': {
    title: 'TU SOLUCIÓN NOVA: Puerta Acorazada NOVA SHIELD RC3 / Colección ARMOR',
    system: 'Estructura de Acero Corte Láser / Aluminio RC3 + Cerradura Multipunto Automática',
    material: 'Núcleo de Lana de Roca Basáltica + Colecciones Europe, Modern, Classic y Decoline',
    finish: 'Antracita Mate o Maderas Nobles con Escudo Acero y Control Smart/Compact',
    benefit: 'Protección antiefracción certificada DIN EN 1627 RC3 para viviendas y promociones.',
    imageUrl: 'assets/images/pivot-door.jpg'
  },
  'puerta-eficiencia': {
    title: 'TU SOLUCIÓN NOVA: Puerta de Entrada Passivhaus Ud 0,68 W/m²K',
    system: 'NOVA SHIELD 95 / ENTRY Aluminio RPT con Rotura de Puente Térmico Integral',
    material: 'Panel Coplanar Aislante con Umbral Magnético Térmico y Triple Junta',
    finish: 'Acabado Bicolor: Exterior Anodizado o HPL / Interior Blanco Cálido',
    benefit: 'Elimina puentes térmicos en el acceso principal cumpliendo el estándar ECCN.',
    imageUrl: 'assets/images/solution-puertas.jpg'
  },
  'cerramiento-aislamiento': {
    title: 'TU SOLUCIÓN NOVA: Corredera Elevable NOVA HORIZON LIFT / MOTION 82 MAX',
    system: 'Elevable Aluminio (hasta 600 kg) o PVC 82 mm (hasta 6,0 × 2,7 m) con Argón 95%',
    material: 'Aluminio RPT o PVC Clase A con Triple Vidrio Control Solar Multifuncional',
    finish: 'Gris Piedra Arquitectónico, Negro Mate o Foliado Spectral',
    benefit: 'Hermeticidad Clase 4 en grandes luces acristaladas con +20% de luz natural.',
    imageUrl: 'assets/images/solution-correderas.jpg'
  },
  'cerramiento-diseno': {
    title: 'TU SOLUCIÓN NOVA: Elevable Cota Cero NOVA HORIZON LIFT o Plegable INVISIFOLD',
    system: 'Solera Empotrada a Ras de Suelo (Nudo 25 mm) o Apertura Total Invisifold',
    material: 'Aluminio RPT Minimalista con Apertura en Esquina 90° o Hojas Independientes',
    finish: 'Negro Mate Arquitectónico con Carril Oculto',
    benefit: 'Fusión total entre salón, porche, restaurante o jardín sin barreras ni postes.',
    imageUrl: 'assets/images/solution-correderas.jpg'
  },
  'cerramiento-seguridad': {
    title: 'TU SOLUCIÓN NOVA: Portal Corredero-Paralelo PAS / Elevable RC2',
    system: 'NOVA PORTAL PAS (Ventilación Paralela 6 mm RC2) o HORIZON LIFT RC2',
    material: 'Perfilería Estructural + Vidrio Laminar Antirrobo 6+6.2 + Cierres Gancho',
    finish: 'Grafito Anodizado Qualicoat Seaside de Alta Resistencia Climática',
    benefit: 'Máxima superficie panorámica con protección antiefracción incluso en ventilación.',
    imageUrl: 'assets/images/grand-format.jpg'
  },
  'cerramiento-eficiencia': {
    title: 'TU SOLUCIÓN NOVA: NOVA PANORAMA Bioclimática, Jardín de Invierno o Mallorquina SKURO',
    system: 'Pérgola Bioclimática + Cortina de Cristal / Jardín de Invierno / Contraventana Skuro',
    material: 'Aluminio Extruido Serie Cálida o Fría + Vidrio Templado Control Solar',
    finish: 'Bicolor Negro / Champagne, Carta RAL o Lacado Marino Seaside',
    benefit: 'Regulación bioclimática pasiva en verano y ampliación de espacio habitable todo el año.',
    imageUrl: 'assets/images/glass-terrace.jpg'
  }
};
