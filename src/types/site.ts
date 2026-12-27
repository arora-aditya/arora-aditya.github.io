export interface BulletSegment {
  text: string;
  href?: string;
}

export interface RoleEntry {
  id: string;
  title: string;
  timeline: string;
  location: string;
  current?: boolean;
  points: (string | BulletSegment[])[];
}

export interface CompanyExperience {
  id: string;
  companyName: string;
  companyWebsite?: string;
  overallTimeline: string;
  roles: RoleEntry[];
}

export interface ProjectItem {
  id: string;
  title: string;
  link: string;
  linkLabel: string;
  secondaryLink?: { label: string; href: string };
  description: string;
  tags: string[];
  featured: boolean;
  imageKey?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  year?: string;
}

export interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  formattedDate: string;
  year: string;
  description: string;
}

export type BookShelf = 'currently_reading' | 'reviewed' | 'read' | 'want_to_read';

export interface BookItem {
  title: string;
  author: string;
  link?: string;
  shelf: BookShelf;
  year?: string;
}

export interface ReadingData {
  currentlyReading: BookItem[];
  reviewed: BookItem[];
  read: BookItem[];
  wantToRead: BookItem[];
  allCount: number;
}
