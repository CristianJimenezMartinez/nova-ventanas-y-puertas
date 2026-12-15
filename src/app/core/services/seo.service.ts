import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SeoLandingPageData } from './seo-pages.data';
import { SeoLandingEnriched, getEnrichedLandingPages } from './seo-local-content.data';
import { NOVA_TECHNICAL_FAQS_DATA, NOVA_TECHNICAL_SERIES_DATA } from './nova-catalog.data';

const BASE_URL = 'https://novaventanasypuertas.com';
const BUSINESS_ID = `${BASE_URL}/#business`;
const DEFAULT_TITLE = 'NOVA | Ventanas, Puertas y Cerramientos de Diseño Arquitectónico';
const DEFAULT_DESCRIPTION =
  'Ventanas PVC Passivhaus (70–82 mm), aluminio RPT hoja oculta, puertas RC3/HPL, elevables y mallorquinas Skuro en Murcia, Alicante y España. Grupo Soto.';

const CATALOG_TITLE = 'Catálogo Técnico NOVA | 18 Sistemas PVC, Aluminio, Puertas y B2B';
const CATALOG_DESCRIPTION =
  'Explora los 18 sistemas NOVA: 4 series PVC (70–82 mm), aluminio RPT, muros cortina, elevables 600 kg, Invisifold, puertas RC3/HPL/técnicas y Skuro.';

const AREA_SERVED_GRAPH = [
  { '@type': 'AdministrativeArea', name: 'Región de Murcia' },
  { '@type': 'AdministrativeArea', name: 'Alicante' },
  { '@type': 'AdministrativeArea', name: 'Almería' },
  { '@type': 'AdministrativeArea', name: 'Albacete' },
  { '@type': 'Country', name: 'España' }
];

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  readonly landingPages: SeoLandingEnriched[] = getEnrichedLandingPages();

  getPageBySlug(slug: string): SeoLandingEnriched | undefined {
    return this.landingPages.find(p => p.slug === slug);
  }

  applyRouteSeo(urlPath: string): void {
    const cleanPath = urlPath.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');

    if (cleanPath === 'portal' || cleanPath.startsWith('portal/')) {
      this.applyPortalNoIndex();
      return;
    }

    if (!cleanPath) {
      this.applyHomeSeo();
      return;
    }

    if (cleanPath === 'catalogo') {
      this.applyCatalogSeo();
      return;
    }

    const landing = this.getPageBySlug(cleanPath);
    if (landing) {
      this.applyLandingSeo(landing);
    } else {
      this.applyHomeSeo();
    }
  }

  applyPortalNoIndex(): void {
    this.title.setTitle('NOVA Portal Profesional | Gestión Interna Grupo Soto');
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow, noarchive, nosnippet' });
    this.meta.updateTag({ name: 'googlebot', content: 'noindex, nofollow, noarchive, nosnippet' });
    this.meta.updateTag({ name: 'bingbot', content: 'noindex, nofollow, noarchive, nosnippet' });
    this.removeCanonicalLink();
    this.removeDynamicJsonLd();
    this.removeHomeFaqJsonLd();
  }

  applyHomeSeo(): void {
    const canonicalUrl = `${BASE_URL}/`;
    this.title.setTitle(DEFAULT_TITLE);
    this.meta.updateTag({ name: 'description', content: DEFAULT_DESCRIPTION });
    this.setIndexFollowMeta();
    this.updateOpenGraph(DEFAULT_TITLE, DEFAULT_DESCRIPTION, canonicalUrl, `${BASE_URL}/assets/images/hero-architecture.jpg`);
    this.setCanonicalLink(canonicalUrl);
    this.removeDynamicJsonLd();
  }

  applyCatalogSeo(): void {
    const canonicalUrl = `${BASE_URL}/catalogo`;
    const imageUrl = `${BASE_URL}/assets/images/hero-architecture.jpg`;
    this.title.setTitle(CATALOG_TITLE);
    this.meta.updateTag({ name: 'description', content: CATALOG_DESCRIPTION });
    this.setIndexFollowMeta();
    this.updateOpenGraph(CATALOG_TITLE, CATALOG_DESCRIPTION, canonicalUrl, imageUrl);
    this.setCanonicalLink(canonicalUrl);
    this.injectJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'NOVA Ventanas y Puertas', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Catálogo Técnico Completo', item: canonicalUrl }
          ]
        },
        {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: CATALOG_TITLE,
          description: CATALOG_DESCRIPTION,
          inLanguage: 'es-ES',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          about: { '@id': BUSINESS_ID },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.cat-hero__title', '.nova-direct-answer']
          },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: NOVA_TECHNICAL_SERIES_DATA.length,
            itemListElement: NOVA_TECHNICAL_SERIES_DATA.map((s, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Service',
                name: s.name,
                description: s.summary,
                url: s.landingSlug ? `${BASE_URL}${s.landingSlug}` : canonicalUrl,
                provider: { '@id': BUSINESS_ID }
              }
            }))
          }
        },
        {
          '@type': 'FAQPage',
          mainEntity: NOVA_TECHNICAL_FAQS_DATA.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        }
      ]
    });
  }

  applyLandingSeo(page: SeoLandingPageData): void {
    const canonicalUrl = `${BASE_URL}/${page.slug}`;
    const imageUrl = `${BASE_URL}/${page.heroImage.replace(/^\/+/, '')}`;
    this.title.setTitle(page.metaTitle);
    this.meta.updateTag({ name: 'description', content: page.metaDescription });
    this.setIndexFollowMeta();
    this.updateOpenGraph(page.metaTitle, page.metaDescription, canonicalUrl, imageUrl);
    this.setCanonicalLink(canonicalUrl);
    this.injectJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'NOVA Ventanas y Puertas', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Catálogo Técnico', item: `${BASE_URL}/catalogo` },
            { '@type': 'ListItem', position: 3, name: page.h1, item: canonicalUrl }
          ]
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: page.metaTitle,
          description: page.metaDescription,
          inLanguage: 'es-ES',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          about: { '@id': BUSINESS_ID },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.seo-hero__title', '.seo-direct-answer']
          }
        },
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: page.h1,
          description: page.metaDescription,
          url: canonicalUrl,
          image: imageUrl,
          brand: { '@type': 'Brand', name: 'NOVA Ventanas & Puertas' },
          provider: {
            '@type': 'HomeAndConstructionBusiness',
            '@id': BUSINESS_ID,
            name: 'NOVA Ventanas y Puertas — Grupo Soto',
            telephone: '+34613754271',
            email: 'nova@gruposoto.es',
            url: `${BASE_URL}/`
          },
          areaServed: AREA_SERVED_GRAPH
        },
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
        }
      ]
    });
  }

  private setIndexFollowMeta(): void {
    const content = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    this.meta.updateTag({ name: 'robots', content });
    this.meta.updateTag({ name: 'googlebot', content });
    this.meta.updateTag({ name: 'bingbot', content });
  }

  private updateOpenGraph(title: string, description: string, url: string, image: string): void {
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
  }

  private setCanonicalLink(url: string): void {
    let link: HTMLLinkElement | null = this.doc.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private removeCanonicalLink(): void {
    const link = this.doc.querySelector('link[rel="canonical"]');
    if (link) {
      link.remove();
    }
  }

  private injectJsonLd(payload: Record<string, unknown>): void {
    this.removeDynamicJsonLd();
    this.removeHomeFaqJsonLd();
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'nova-dynamic-jsonld';
    script.text = JSON.stringify(payload);
    this.doc.head.appendChild(script);
  }

  private removeDynamicJsonLd(): void {
    for (const id of ['nova-dynamic-jsonld', 'nova-prerender-jsonld']) {
      const existing = this.doc.getElementById(id);
      if (existing) {
        existing.remove();
      }
    }
  }

  private removeHomeFaqJsonLd(): void {
    const homeFaq = this.doc.getElementById('home-faq-jsonld');
    if (homeFaq) {
      homeFaq.remove();
    }
  }
}
