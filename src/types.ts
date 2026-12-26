export type ProjectCategory = 'systems' | 'backend' | 'opensource';

export interface ProjectPillar {
  title: string; // e.g. "Batched Rendering."
  image: string; // Real screenshot or clean technical schematic
  text: string;  // Clear, authentic engineering explanation
}

export interface Project {
  id: string;
  title: string;
  badgeLabel?: string; // Short label for the offset badge in Projects gallery
  subtitle: string;
  shortSummary: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  year: string;
  role?: string;
  coverImage: string; // Card preview media (real screenshot or clean SVG schematic)
  bannerImage?: string; // Wide banner for project detail hero
  showcaseVideo?: string; // Optional embedded showcase MP4/WebM
  showcaseVideoPoster?: string; // Poster image for embedded video
  showcaseVideoCaption?: string; // Short description under embedded video
  architectureDiagram?: string; // High-level architecture blueprint SVG
  architectureCaption?: string; // Short technical summary caption
  pillars: ProjectPillar[]; // 3-column technical breakdown
  externalLinks: {
    github?: string;
    steam?: string;
    playStore?: string;
    docs?: string;
  };
  tags: string[];
  metrics: { label: string; value: string }[];
  deepDive: {
    overview: string;
    keyArchitecture: { title: string; detail: string }[];
    technicalTakeaways: string[];
  };
}

export interface ExperienceItem {
  company: string;
  companyUrl?: string;
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  period: string;
  details: string[];
}
