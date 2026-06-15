export type Language = 'vi' | 'en' | 'ja' | 'ko' | 'zh';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  name: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  projectUrl: string;
}

export interface Translations {
  nav: {
    about: string;
    price: string;
    projects: string;
    contact: string;
  };
  hero: {
    heading: string;
    description: string;
    portraitAlt: string;
  };
  about: {
    heading: string;
    text: string;
  };
  services: {
    heading: string;
    items: ServiceItem[];
  };
  projects: {
    heading: string;
    liveProjectLabel: string;
    items: ProjectItem[];
  };
  footer: {
    websiteLabel: string;
    phoneLabel: string;
    connectWithMe: string;
    copyright: string;
  };
  buttons: {
    contactMe: string;
    liveProject: string;
  };
}
