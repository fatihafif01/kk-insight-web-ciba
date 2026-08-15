export type Role = 'kk_insight' | 'sub_kk' | 'kepala_lab' | 'ppm';

export type RoleInfo = {
  title: string;
  subtitle: string;
  icon: typeof import('lucide-react').Database;
  copy: string;
  dashboard: string;
  permissions: string[];
};

export type LabNews = { title: string; date: string; category: string; summary: string };

export type Lab = {
  name: string;
  fullName: string;
  leader: string;
  leaderPhoto: string;
  dbId?: string;
  initials: string;
  icon: typeof import('lucide-react').Database;
  desc: string;
  philosophy: string;
  image: string;
  news: LabNews[];
};

export type LabMember = {
  id: string;
  lab_id: string;
  full_name: string;
  expertise: string | null;
  photo_path: string | null;
  photo_url?: string | null;
  scholar_url: string | null;
  scopus_url: string | null;
  display_order: number;
  created_at: string;
};

export type SubKK = {
  code: string;
  name: string;
  fullName: string;
  icon: typeof import('lucide-react').Database;
  color: string;
  image: string;
  focus: string;
  coordinator: string;
  coordinatorPhoto?: string;
  researchGroup?: { name: string; fullName: string; coordinator: string };
  labs: Lab[];
};

export type Program = {
  icon: typeof import('lucide-react').Database;
  number: string;
  title: string;
  copy: string;
  image: string;
};

export type ExpertiseLabRef = {
  name: string;
  subKK: string;
  subKKColor: string;
};

export type ExpertiseArea = {
  icon: typeof import('lucide-react').Database;
  title: string;
  short: string;
  desc: string;
  labs: ExpertiseLabRef[];
};

export type Partner = {
  name: string;
  shortName?: string;
  logo: string;
  alt: string;
  category: string;
  description: string;
  source: { label: string; url: string }[];
};

export type Publication = {
  id: string;
  title: string;
  authors: string;
  external_authors: string | null;
  journal_or_proceeding: string;
  publication_type: string;
  article_url: string | null;
  loa_url: string | null;
  year: number;
};

export type NewsItem = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  body?: string;
  cover_image_path: string | null;
  research_group_id?: string | null;
  lab_id?: string | null;
  status?: string;
  rejection_note?: string | null;
  created_at: string;
};

export type AuthUser = {
  id: string;
  email: string;
  role: Role;
  approval_status: string;
  full_name: string;
  research_group_id: string | null;
  lab_id: string | null;
};
