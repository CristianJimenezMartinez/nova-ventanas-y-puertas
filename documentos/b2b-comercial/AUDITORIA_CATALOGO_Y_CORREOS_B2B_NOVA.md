# Dossier Ejecutivo B2B — Revisión de Catálogos y Plantillas de Correo NOVA

> **Preparado para:** Pepa (envío comercial B2B) y **Luca** (revisión y aprobación de Dirección)  
> **Fecha:** 14 de diciembre de 2026  
> **Marca:** NOVA Ventanas & Puertas · División de Carpintería Arquitectónica de Grupo Soto  
> **Web y Catálogo Online:** `https://novaventanasypuertas.com/catalogo` · `https://novaventanasypuertas.com/profesionales-b2b`

---

## 1. Auditoría Completa de los 5 Catálogos PDF (Estado antes de enviar B2B)

Se han auditado página por página los **5 catálogos traducidos** en `document-pdf/traducidos/` (334 páginas totales). **Conclusión crítica para Luca:** **NO enviar por email los archivos `Maestro_Sistemas`, `Puertas_Seguridad` ni `T-Group_Catalogo_2` sin corregirlos antes.**

| Archivo PDF | Págs. | Peso | Estado B2B | Hallazgos Exactos Detectados | Acción Recomendada |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **`Catalogo_NOVA_Ventanas_y_Puertas_ES.pdf`** | **72** | 12,95 MB | 🟡 **CASI LISTO** *(Principal recomendado)* | ✅ 100% español, 0 cirílico, 0 marcas de perfilería (VEKA/Reynaers eliminadas).<br>⚠️ Falta teléfono (`+34 613 75 42 71`), email (`nova@gruposoto.es`), dirección Showroom y sello Grupo Soto en portada/contraportada.<br>⚠️ Págs. 2 y 4 conservan frases heredadas de fábrica (*"1997"*, *"NOVA Professional Center"*, *"Más de 2 millones de euros invertidos..."*).<br>⚠️ 12,95 MB sube a ~17,5 MB en Base64 al adjuntarlo → muchos correos Exchange de constructoras rechazan >10 MB. | **Enlazar online** a `novaventanasypuertas.com/catalogo` y al PDF alojado en servidor; antes de subir/enviar el PDF, añadir contacto NOVA en pág. 72 y validar con Luca págs. 2 y 4. |
| **`NOVA_Catalogo_Mallorquinas_Skuro_ES.pdf`** | **15** | 16,92 MB | 🟡 **SOLO ENLACE / COMPRIMIR** | ✅ 100% español técnico impecable con planos a escala 1:1 y 1:2.<br>⚠️ Sin bloque de contacto NOVA en contraportada y pesa 16,92 MB (demasiado grande para adjunto directo). | Usar como material de apoyo bajo demanda o enlace directo (comprimir a <4 MB y añadir contacto NOVA). |
| **`NOVA_Catalogo_Maestro_Sistemas_ES.pdf`** | **133** | 44,87 MB | 🔴 **NO ENVIAR TAL CUAL** | ❌ Texto sin traducir en **alemán, inglés e italiano** en págs. 5, 29, 32, 35, 42, 111, 112, 125 y 131.<br>❌ **Expone marcas de fabricantes** (`VEKA` ×39, `REYNAERS` ×20) incumpliendo política de Marca Propia NOVA.<br>❌ Contraportada (pág. 133) con **teléfono falso `+34 968 000 000`**, `info@gruposoto.es` y **dirección incorrecta** (`Gea y Truyols`).<br>❌ Peso 44,87 MB. | **Retirar de envíos B2B.** Su contenido útil (muros cortina, venecianas en cámara, puertas, acabados) ya queda integrado bajo marca propia NOVA en `/catalogo`. |
| **`NOVA_Catalogo_Puertas_Seguridad_ES.pdf`** | **98** | 175,67 MB | 🔴 **NO ADJUNTAR / CORREGIR PÁG. 98** | ✅ Contenido limpio en español (4 colecciones: Europe, Modern, Classic, Decoline).<br>❌ Contraportada (pág. 98) con **teléfono falso `+34 900 000 000`** y `info@gruposoto.es`.<br>❌ Pesa **175,67 MB** (bloquea correo y móvil). | Corregir pág. 98 con contacto real NOVA y comprimir a <15 MB antes de enlazarlo. Mientras tanto, enviar enlace a `/puertas-entrada-hpl-tecnicas-pvc`. |
| **`T-Group_Catalogo_2_ES_NOVA_v3.pdf`** | **16** | 63,51 MB | 🔴 **NO ENVIAR TAL CUAL** | ❌ El nombre del archivo expone al proveedor (`T-Group`).<br>❌ **Restos de italiano** en págs. 4 (*Permeabilità all'aria / Impermeabilità all'acqua*), 11 (*PORTEPER FACCIATE IN PVC*) y 15 (*PORTETECNICHE INPVC*).<br>❌ Portada con cifras de fábrica externa (*5.500 m², 35.000 ventanas/mes*) sin contacto NOVA.<br>❌ Peso 63,51 MB. | **No enviar.** Su contenido de alto valor B2B (puertas Aluminio RPT HPL, Lampre, puertas técnicas PVC lavables y 8 foliados) ya está integrado en la web bajo marca propia NOVA. |

### Checklist de 4 Decisiones Rápidas para Revisión de Luca
1. **Canal de envío del catálogo:** Recomendamos **NO adjuntar PDFs >10 MB** en el primer correo frío (evita rebotes en servidores de constructoras y filtros antispam) y enlazar directamente a `https://novaventanasypuertas.com/catalogo` y `https://novaventanasypuertas.com/profesionales-b2b`. Si el cliente responde pidiendo PDF, se envía el de 72 págs. (una vez añadida la contraportada con datos reales).
2. **Remitente y firma:** Confirmar si sale desde `nova@gruposoto.es` firmado por **Pepa [Apellidos] — Departamento Comercial B2B** (con copia o mención a Dirección / Oficina Técnica).
3. **Textos págs. 2 y 4 del catálogo de 72 págs.:** Confirmar si Luca prefiere mantener las referencias industriales de grupo (*"1997"*, *"más de 2M € en equipamiento"*) o sustituirlas por texto 100% alineado con **NOVA Ventanas & Puertas · Grupo Soto (Molina de Segura, Murcia)**.
4. **Compromiso de respuesta comercial:** El borrador propone **valoración sobre mediciones/planos en 24–48 h laborables** y dos modalidades (**solo suministro en toda España** o **suministro + instalación propia UNE 85219 en Sureste/Levante**). Confirmar si Luca aprueba ambos compromisos.

---

## 2. Correo Maestro B2B (Para Revisión de Luca y Envío de Pepa)

### Propuestas de Asunto (elegir 1 o hacer test A/B)
- **Opción A (Directa y profesional — Recomendada):** `Colaboración B2B en carpintería exterior: PVC Clase A, Aluminio RPT y Puertas RC3 | NOVA (Grupo Soto)`
- **Opción B (Enfocada a presupuestos de obra):** `Valoración en 24–48 h para carpintería exterior y puertas de obra | NOVA Ventanas & Puertas`
- **Opción C (Empresas de Murcia, Alicante, Almería y Albacete):** `Showroom y suministro técnico de ventanas, puertas y cerramientos en Molina de Segura | NOVA · Grupo Soto`

---

### Cuerpo del Correo Principal (Constructoras, Promotoras y Empresas)

> **Asunto:** Colaboración B2B en carpintería exterior: PVC Clase A, Aluminio RPT y Puertas RC3 | NOVA (Grupo Soto)
>
> Buenos días [Nombre / Departamento de Compras y Estudios de [Nombre Empresa]],
>
> Me pongo en contacto contigo desde **NOVA Ventanas & Puertas**, división especializada en carpintería arquitectónica y cerramientos de **Grupo Soto**, con sede central y showroom técnico en el Polígono Industrial La Serreta (Molina de Segura, Murcia).
>
> Nos dirigimos a **[Nombre Empresa]** para ponernos a vuestra disposición como proveedor técnico de carpintería exterior para vuestras próximas obras, promociones y reformas. Trabajamos con **18 sistemas propios certificados (UNE-EN 14351-1, DIN EN 1627 RC1–RC3 y CTE DB-HE / DB-HR / DB-SUA)** que cubren desde promoción residencial optimizada hasta arquitectura singular y contract:
>
> - **Ventanas de PVC Clase A (70 a 82 mm):** 4 gamas propias (*Revolution 82 A++, Elite Plus 70, Lux 70 y Protec 72*), triple acristalamiento con gas Argón al 95% (Ug desde 0,50 / Uw desde 0,72 W/m²K), atenuación acústica hasta 47 dB, soldadura invisible y opción de recubrimiento exterior de aluminio carta RAL.
> - **Aluminio RPT, Fachadas y Jardines de Invierno:** Hoja oculta de 50 mm con lacado marino Qualicoat Seaside, muros cortina estructurales de 50 mm y jardines de invierno.
> - **Sistemas Portal, Correderas y Plegables:** Elevables a cota cero en aluminio (hasta 600 kg/hoja y esquina a 90° sin poste) y PVC (hasta 6,0 × 2,7 m), oscilo-paralelas con ventilación segura RC2, plegables acordeón hasta 7 m y sistema exclusivo *Invisifold* de hojas independientes.
> - **Puertas de Entrada, Seguridad y Técnicas:** Pivotantes monumentales y acorazadas certificadas RC3, puertas de fachada Aluminio RPT / PVC con paneles HPL y Lampre, colecciones acorazadas metálicas (*Europe, Modern, Classic, Decoline*), control de acceso electrónico (App/red virtual) y puertas técnicas lavables en PVC para clínicas, hoteles y colegios.
> - **Control Solar y Exterior:** Cortinas de cristal, pérgolas bioclimáticas motorizadas y contraventanas/mallorquinas arquitectónicas *Skuro*.
>
> **Cómo trabajamos con empresas:**
> - **Valoración ágil en 24–48 h laborables** a partir de mediciones, planos o memoria de calidades (podemos presentar comparativa de gamas en la misma oferta).
> - **Dos modalidades de servicio:** solo suministro directo a obra/almacén en toda España, o suministro + instalación con equipos propios conforme a norma **UNE 85219** en Murcia, Alicante, Almería y Albacete.
> - **Documentación y fiscalidad de obra completas:** Marcado CE, Declaración de Prestaciones (DoP), croquis técnico por hueco y facturación adaptada (0% ISP, IVA 10% rehabilitación, retenciones y VeriFactu).
>
> Puedes consultar la gama completa online sin descargas pesadas aquí:  
> 👉 **Catálogo Técnico Online (18 Sistemas):** https://novaventanasypuertas.com/catalogo  
> 👉 **Información para Empresas y Profesionales B2B:** https://novaventanasypuertas.com/profesionales-b2b
>
> Si tenéis alguna obra en fase de estudio o presupuesto, estaremos encantados de enviaros una valoración comparativa sin compromiso —o de recibiros con un café en nuestro **Showroom de Molina de Segura** para ver los perfiles y sistemas a escala real—.
>
> ¿A qué dirección de estudios o compras os viene mejor que enviemos la documentación técnica o las futuras ofertas?
>
> Un saludo cordial,
>
> **[Pepa / Nombre Remitente]**  
> Departamento Comercial B2B · **NOVA Ventanas & Puertas (Grupo Soto)**  
> Polígono Industrial La Serreta · 30500 Molina de Segura (Murcia)  
> Tel. / WhatsApp Técnico: **+34 613 75 42 71**  
> Email: **nova@gruposoto.es**  
> Web: **https://novaventanasypuertas.com** · **https://gruposoto.es**

---

## 3. Adaptaciones Rápidas por Tipo de Empresa (Sustituir el 2.º párrafo)

### Variante 1 · Estudios de Arquitectura e Interiorismo
> Colaboramos con estudios de arquitectura e interiorismo facilitando **prescripción técnica CTE**, detalles de sección, hoja oculta de 50 mm, elevables a cota cero sin poste en esquina, puertas pivotantes monumentales RC3 hasta 3,20 m y recubrimiento exterior de aluminio sobre PVC. Además, ponemos nuestro **Showroom de Molina de Segura** a vuestra disposición para atender a vuestros clientes finales con muestras a escala real.

### Variante 2 · Reformas Integrales y Rehabilitación Energética (SATE / IRPF)
> Para obras de rehabilitación energética y reformas integrales aportamos soluciones con **Marcado CE y Declaración de Prestaciones (DoP)** listas para justificar deducciones fiscales en IRPF (20%–40%–60%) y ayudas de eficiencia, con series desde **NOVA Protec 72** hasta **Revolution 82 Passivhaus** (Uw 0,72 W/m²K), control solar mediterráneo y opción de **instalación propia UNE 85219** o solo suministro.

### Variante 3 · Fabricantes de Casas Modulares y Almacenes / Distribuidores B2B
> Ofrecemos **acuerdos marco recurrentes de solo suministro** con entregas programadas por lote o módulo en toda España: ventanas PVC Clase A (70–82 mm) con triple vidrio Argón 95%, aluminio RPT, puertas de entrada HPL/RC3 y paquetería embalada por referencia de hueco para agilizar vuestra línea de montaje o venta en exposición.

### Variante 4 · Hoteles, Resorts, Clínicas y Contract
> Para renovaciones hoteleras y proyectos contract disponemos de carpintería de **máxima atenuación acústica (hasta 47 dB)** con protección marina **Qualicoat Seaside**, cerraduras con **control de acceso Smart/Compact** (gestión hasta 99 llaves y 25 cilindros o red virtual), **puertas técnicas en PVC 100% lavables** resistentes a desinfectantes para clínicas/zonas de servicio, y **sistemas plegables Invisifold / pérgolas bioclimáticas** para rentabilizar terrazas y restaurantes todo el año.

---

## 4. Correo de Seguimiento (Enviar a los 5–7 días si no hay respuesta)

> **Asunto:** Re: Colaboración B2B en carpintería exterior | NOVA Ventanas & Puertas (Grupo Soto)
>
> Buenos días [Nombre],
>
> Retomo brevemente mi correo de la semana pasada por si quedó traspapelado.
>
> En **NOVA Ventanas & Puertas (Grupo Soto)** estamos cerrando agenda de estudios técnicos para las próximas semanas. Si tenéis alguna partida de ventanas, puertas de entrada/técnicas, correderas o cerramientos pendiente de valorar, basta con responder a este correo con el listado de huecos o los planos en PDF y os devolvemos una propuesta comparativa en **24–48 horas**.
>
> Aquí tenéis el acceso directo al catálogo completo: https://novaventanasypuertas.com/catalogo
>
> Quedo a vuestra disposición en el **+34 613 75 42 71** o por este mismo correo.
>
> Un saludo,  
> **[Pepa / Nombre Remitente]** · NOVA Ventanas & Puertas (Grupo Soto)
