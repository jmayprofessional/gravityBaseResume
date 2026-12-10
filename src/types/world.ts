export type LandmarkId =
  | "town-hall"
  | "booz-allen-tower"
  | "ai-engineering-lab"
  | "tiag-command-campus"
  | "niwc-innovation-pavilion"
  | "shimano-harbor-pier"
  | "independent-ai-conservatory"
  | "sociology-amphitheater"
  | "charleston-hockey-arena"
  | "sullivans-outdoors"
  | "iop-family-cottage"
  | "marion-square-soccer";

export type LandmarkCategory =
  | "Overview"
  | "Career"
  | "Innovation"
  | "Roots"
  | "Lifestyle";

export type TimeOfDay = "day" | "sunset";
export type ViewMode = "3d" | "atlas";
export type ActiveModal = "story" | "resume" | "contact" | null;

export interface LandmarkMetric {
  label: string;
  value: string;
}

export interface LandmarkSection {
  heading: string;
  body: string;
}

export interface LandmarkImage {
  src: string;
  alt: string;
  caption: string;
}

export interface LandmarkLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface LandmarkConfig {
  id: LandmarkId;
  order: number;
  name: string;
  shortLabel: string;
  subtitle: string;
  category: LandmarkCategory;
  accentColor: string;
  tintBg: string;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  lookAtOffset: [number, number, number];
  timeframe: string;
  roleTitle: string;
  organization: string;
  summary: string;
  metrics: LandmarkMetric[];
  sections: LandmarkSection[];
  tags: string[];
  images?: LandmarkImage[];
  links?: LandmarkLink[];
}

export interface Profile {
  name: string;
  firstName: string;
  initials: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  clearance: string;
  experienceYears: string;
  headline: string;
  bio: string[];
  highlights: string[];
  avatarUrl: string;
  education: string;
}

export interface ResumeExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  landmarkId: LandmarkId;
  landmarkLabel: string;
  bullets: { title: string; detail: string }[];
}

export interface CompetencyGroup {
  category: string;
  skills: string[];
}

export interface ResumeData {
  profileSummary: string;
  experiences: ResumeExperience[];
  competencies: CompetencyGroup[];
  education: {
    degree: string;
    note: string;
    landmarkId: LandmarkId;
  };
}

export interface TownGridConfig {
  islandSize: number;
  avenuePositions: [number, number];
  avenueWidth: number;
  blockCenters: Record<LandmarkId, [number, number, number]>;
  parkCenter: [number, number, number];
  phoneBoothPosition: [number, number, number];
}
