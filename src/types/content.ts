export interface HeroSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  locationLabel: string;
}

export interface CompanyStat {
  label: string;
  value: string;
}

export interface MissionItem {
  id: string;
  number: string;
  text: string;
}

export interface ValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
  pillar: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  scopes: string[];
}

export interface AdvantageItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  description: string;
}

export type GalleryCategory = 'darat' | 'laut' | 'bongkar-muat' | 'rekayasa';

export interface GalleryItem {
  id: string;
  number: string;
  category: GalleryCategory;
  tag: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface LegalInfo {
  nibNumber: string;
  kbliCode: string;
  kbliRisk: string;
  kbliTitle: string;
  investmentStatus: string;
  nibIssueDate: string;
  ossScope: string;
  operationalRights: string;
  nibCertImage: string;
  kbliLampiranImage: string;
  npwp15: string;
  npwp16: string;
  npwpRegisteredDate: string;
  taxOffice: string;
  taxpayerName: string;
  taxpayerAddress: string;
  npwpFrontImage: string;
  npwpBackImage: string;
  taxComplianceNote: string;
}

export interface ContactInfo {
  companyName: string;
  brandShort: string;
  tagline: string;
  specialtyBadge: string;
  establishedYear: string;
  country: string;
  headOfficeAddress: string;
  phone: string;
  emails: string[];
  logoUrl: string;
}

export interface SiteContent {
  contact: ContactInfo;
  heroIntervalSeconds: number;
  heroSlides: HeroSlide[];
  about: {
    heading: string;
    leadParagraph: string;
    paragraphs: string[];
    callout: string;
    imageUrl: string;
    stats: CompanyStat[];
  };
  vision: {
    quote: string;
    supportingImages: {
      url: string;
      caption: string;
    }[];
  };
  missions: MissionItem[];
  values: {
    intro: string;
    items: ValueItem[];
  };
  services: {
    intro: string;
    items: ServiceItem[];
    integratedTitle: string;
    integratedDescription: string;
  };
  advantages: {
    intro: string;
    summaryBanner: string;
    items: AdvantageItem[];
  };
  legal: LegalInfo;
  gallery: GalleryItem[];
  portfolios?: PortfolioItem[];
}

export type PageId =
  | 'beranda'
  | 'tentang-perusahaan'
  | 'visi-misi'
  | 'legalitas'
  | 'nilai-perusahaan'
  | 'kelebihan'
  | 'layanan'
  | 'portofolio'
  | 'galeri'
  | 'kontak';

export interface PortfolioItem {
  id: string;
  code: string;
  sector: string;
  title: string;
  route: string;
  fleet: string;
  summary: string;
  deliverables: string[];
  imageUrl: string;
  imageUrls?: string[];
}

export interface InquiryItem {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
  status: 'baru' | 'diproses' | 'selesai';
  createdAt: string;
}

export interface AuthStatusResponse {
  configured: boolean;
  usingEnvPasscode: boolean;
  authenticated: boolean;
}
