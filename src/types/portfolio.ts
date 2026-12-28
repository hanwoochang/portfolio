export interface EducationEntry {
  schoolName: string;
  majorOrTrack: string;
  period: string;
  status: string;
}

export interface MilitaryInfo {
  status: string;
  branchAndRank: string;
  period: string;
}

export interface CertificationEntry {
  name: string;
  acquiredDate: string;
  issuer: string;
}

export interface ProfileData {
  name: string;
  hanjaName: string;
  englishName: string;
  photoUrl?: string;
  phone: string;
  birthDate: string;
  email: string;
  location: string;
  roleTitle: string;
  targetCompany: string;
  coreIdentity: string;
  education: {
    highSchool: EducationEntry;
    university: EducationEntry;
  };
  military: MilitaryInfo;
  certifications: CertificationEntry[];
  activities: string[];
  links: {
    github: string;
    mainRepo: string;
  };
}

export interface CompetencyMatch {
  id: string;
  requirement: string;
  geniansSolution: 'Genian ZTNA' | 'Genian NAC' | 'Genian Insights E' | 'Solution Engineering';
  evidence: string;
  relatedProjectId: string;
}

export interface ProjectDetailSection {
  title: string;
  items: string[];
}

export interface ProjectDocument {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  dataUrl: string;
}

export interface ProjectVideo {
  id: string;
  url: string;
  videoId: string;
  title: string;
}

export interface ProjectItem {
  id: string;
  category: 'main' | 'sub';
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  period: string;
  role: string;
  techStack: string[];
  githubUrl?: string;
  images: {
    src: string;
    caption: string;
  }[];
  videos?: ProjectVideo[];
  background: string;
  sections: ProjectDetailSection[];
  insight: string;
}
