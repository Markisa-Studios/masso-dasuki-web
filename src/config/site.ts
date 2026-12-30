/**
 * Centralised brand, contact and navigation configuration.
 *
 * Masso Dasuki is the personal brand. Markisa Studio is the separate business
 * brand founded by Masso — this website is a personal platform, not an agency
 * site. Business enquiries are directed to Markisa Studio.
 *
 * Secrets and environment-specific values are read from `import.meta.env`
 * (see `.env.example`). Never hardcode API keys or unverified contact channels.
 */

export interface SocialChannel {
  label: string;
  href: string;
  handle?: string;
}

export interface StudioConfig {
  name: string;
  url: string;
  positioning: string;
  tagline: string;
  focus: ReadonlyArray<string>;
  focusMs: ReadonlyArray<string>;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  role: string;
  url: string;
  tagline: string;
  positioning: string;
  promise: string;
  description: string;
  locale: string;
  contactEmail: string;
  formEndpoint?: string;
  linkedin?: SocialChannel;
  medium?: SocialChannel;
  whatsapp?: SocialChannel;
  studio: StudioConfig;
  nav: ReadonlyArray<{ label: string; labelEn: string; href: string }>;
  footerNav: ReadonlyArray<{
    heading: string;
    headingEn: string;
    links: ReadonlyArray<{ label: string; labelEn: string; href: string }>;
  }>;
}

const env = import.meta.env;

const rawUrl =
  (env.PUBLIC_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://masso.markisa.app';
const contactEmail = (env.PUBLIC_CONTACT_EMAIL as string | undefined)?.trim() || 'masso@markisa.app';
const linkedinUrl =
  (env.PUBLIC_LINKEDIN_URL as string | undefined)?.trim() || 'https://www.linkedin.com/in/massodasuki';
const mediumUrl =
  (env.PUBLIC_MEDIUM_URL as string | undefined)?.trim() || 'https://medium.com/@massodasuki';
const whatsappNumber = (env.PUBLIC_WHATSAPP_NUMBER as string | undefined)?.replace(/[^\d]/g, '');

/** Only render social channels that have been explicitly verified via environment config. */
const linkedin: SocialChannel | undefined = linkedinUrl
  ? { label: 'LinkedIn', href: linkedinUrl }
  : undefined;

const medium: SocialChannel | undefined = mediumUrl
  ? { label: 'Medium', href: mediumUrl, handle: '@massodasuki' }
  : undefined;

const whatsapp: SocialChannel | undefined = whatsappNumber
  ? {
      label: 'WhatsApp',
      href: `https://wa.me/${whatsappNumber}`,
      handle: `+${whatsappNumber}`,
    }
  : undefined;

export const site: SiteConfig = {
  name: 'Masso Dasuki',
  legalName: 'Massolihen Dasuki',
  role: 'Software Engineer · Entrepreneur · Technology Practitioner',
  url: rawUrl,
  tagline: 'Berfikir. Menyelidik. Membina.',
  positioning:
    'A Malaysian software engineer and entrepreneur exploring how technology, AI and business can create meaningful value.',
  promise:
    'Ruang peribadi untuk idea, tulisan dan kerja-kerja membina teknologi yang memberi nilai bermakna.',
  description:
    'Masso Dasuki ialah jurutera perisian dan usahawan Malaysia yang meneroka bagaimana teknologi, AI dan perniagaan boleh membina nilai bermakna. Pengasas Markisa Studio.',
  locale: 'ms_MY',
  contactEmail,
  formEndpoint: (env.PUBLIC_FORM_ENDPOINT as string | undefined)?.trim() || undefined,
  linkedin,
  medium,
  whatsapp,
  studio: {
    name: 'Markisa Studio',
    url: 'https://markisa.app',
    positioning:
      'An AI-powered technology studio helping businesses build smarter software, automate operations and scale with confidence.',
    tagline: 'Build with AI. Scale with Confidence.',
    focus: [
      'Custom Software Development',
      'AI Solutions & Integration',
      'Business Process Automation',
      'Digital Product Development',
      'SaaS Products',
    ],
    focusMs: [
      'Pembangunan Perisian Tersuai',
      'Penyelesaian & Integrasi AI',
      'Automasi Proses Perniagaan',
      'Pembangunan Produk Digital',
      'Produk SaaS',
    ],
  },
  nav: [
    { label: 'Tentang', labelEn: 'About', href: '/about/' },
    { label: 'Pengalaman', labelEn: 'Experience', href: '/experience/' },
    { label: 'Tulisan', labelEn: 'Writing', href: '/writing/' },
    { label: 'Projek', labelEn: 'Projects', href: '/projects/' },
    { label: 'Studio', labelEn: 'Studio', href: '/studio/' },
  ],
  footerNav: [
    {
      heading: 'Laman',
      headingEn: 'Pages',
      links: [
        { label: 'Tentang', labelEn: 'About', href: '/about/' },
        { label: 'Pengalaman', labelEn: 'Experience', href: '/experience/' },
        { label: 'Tulisan', labelEn: 'Writing', href: '/writing/' },
        { label: 'Projek', labelEn: 'Projects', href: '/projects/' },
      ],
    },
    {
      heading: 'Markisa Studio',
      headingEn: 'Markisa Studio',
      links: [
        { label: 'Tentang Studio', labelEn: 'About the Studio', href: '/studio/' },
        { label: 'markisa.app', labelEn: 'markisa.app', href: 'https://markisa.app' },
      ],
    },
  ],
};

export const absoluteUrl = (path: string): string => new URL(path, `${site.url}/`).href;
