import React, { createContext, useContext, useEffect, useState } from 'react';
import { ProfileData, ProjectDocument, ProjectItem } from '../types/portfolio';
import { profileData as initialProfile } from '../data/profile';
import { projectsData as initialProjects } from '../data/projects';
import { clearAllDocuments, loadAllDocuments, saveAllDocuments } from '../utils/docStorage';

export interface CoverLetterSection {
  id: string;
  category: string;
  title: string;
  body: string;
}

export const COVER_LETTER_DOC_KEY = '__cover_letter__';

const initialCoverLetter: CoverLetterSection[] = [
  {
    id: 'cl-motivation',
    category: '지원 동기',
    title: 'VPN의 한계에서 ZTNA 구현까지, 고객 환경을 지키는 엔지니어',
    body: `최근 국내 주요 기업과 공공기관에서 잇따라 발생한 대규모 데이터 유출 사고를 보며 경계 기반 보안의 한계와 내부망 가시성 확보의 중요성을 확인하였습니다. “한 번 외부 경계만 통과하면 내부는 안전하다”라는 기존 보안 방식만으로는 더 이상 기업 자산을 지키기 어렵다고 생각합니다.

지니언스는 이러한 보안 환경의 변화에 맞춰 단말 가시성 확보부터 제로트러스트 기반의 접근 제어까지 통합적인 보안 체계를 제공하는 기업입니다. 저는 VPN의 동작 원리와 경계 기반 보안의 한계를 공부하고, 제로트러스트 기반의 mini ZTNA를 직접 설계하고 구현한 경험이 있습니다. 그 과정에서 단순히 사용자를 인증하는 것뿐만 아니라 단말의 상태와 접근 환경을 지속적으로 검증하는 것이 중요하다는 점을 배웠습니다. 이런 경험을 통해 관심을 갖게 된 보안 아키텍처의 방향성과 지니언스가 추구하는 통합 보안의 가치가 부합한다고 생각하여 지원하게 되었습니다.

제가 직접 공부하고 구현하며 느꼈던 네트워크 가시성과 지속적 검증의 가치가 실제 기업에서 어떻게 작동하는지 가까이서 배우고, 어떠한 침해 시도에도 고객의 소중한 자산을 보호할 수 있는 보안 솔루션 엔지니어가 되겠습니다.`,
  },
  {
    id: 'cl-competency',
    category: '핵심 역량 및 대표 경험',
    title: 'VPN과 제로트러스트를 직접 설계하며 배운 ‘지속적 검증’의 가치',
    body: `처음에는 VPN이 어떻게 동작하며 데이터를 암호화해 보호하는지를 이해하기 위해서 Cisco Packet Tracer로 직접 터널링과 라우팅 경로를 구축해 보았습니다. 그 후 IPsec VPN과 SSL VPN의 구조와 장단점에 대해 비교·분석을 진행했고 각각의 강점에도 불구하고 암호화 터널만으로는 접속 단말의 보안 상태나 인증 이후의 위협까지 막기 어렵다는 보안의 한계를 알게 되었습니다.

이러한 한계를 극복할 방법을 찾는 과정에서 제로트러스트 아키텍처에 관심을 갖게 되었고, 미국 NIST SP 800-207과 한국인터넷진흥원(KISA)의 「제로트러스트 가이드라인 2.0」을 정독하며 핵심 원칙을 학습했습니다. 이 내용을 바탕으로 ‘절대 신뢰하지 않고, 항상 검증한다’라는 원칙을 사내 근태관리 애플리케이션에 적용해 mini ZTNA를 설계하고 구현했습니다.

이 프로젝트를 통해 한 번의 로그인으로 끝나는 것이 아닌 지속적으로 상태 및 접근 권한을 확인하면서 보안이 완성된다는 것을 확인했습니다. 또한 가이드라인의 추상적인 개념이 실제 서비스 환경에서 어떻게 동작하고 검증되어야 하는지를 이해할 수 있었습니다.`,
  },
  {
    id: 'cl-collaboration',
    category: '협업 및 학습방식',
    title: '낯선 환경에 부딪히며 배운 소통과 체계적인 협업',
    body: `처음 도전해 본 VR 게임 팀 프로젝트는 생소한 VR 개발 환경과 예상하지 못한 오류로 많은 어려움을 겪었습니다. 손동작 인식이나 물리 충돌 인식 오류가 반복되었지만 문제를 해결하기 위해 팀원들과 함께 오류를 재현하고 원인을 하나씩 분석했습니다. 해결이 어려운 부분은 팀원들과 공유하며 다양한 해결 방법을 검토했고, 함께 밤늦게까지 학교에 남아 고민하며 정상 동작하는 결과물을 완성할 수 있었습니다.

이 과정에서 문제를 세분화하여 해결 방법을 찾아가는 문제해결 능력과 어려운 상황에서도 포기하지 않는 끈기를 배웠습니다.

이후 진행한 StudyGroup 프로젝트에서는 보다 체계적인 협업 방식을 배웠습니다. 여러 명이 동시에 개발할 때 생기는 코드 충돌 등을 방지하기 위해 GitHub 브랜치 전략을 사용했습니다. 기능 단위로 브랜치를 나누고 변경 사항을 공유한 뒤 병합하는 과정을 거쳤습니다. 이를 통해 원활한 협업을 위해서는 단순한 의사소통뿐만 아니라 서로의 작업을 명확하게 구분하고 변경 사항을 기록하는 체계적인 관리가 중요하다는 것을 배웠습니다.

두 프로젝트를 통해 낯선 문제를 끈기 있게 해결하는 능력과 체계적인 협업은 여러 고객사 환경에서 솔루션을 안정적으로 구축하고 시스템 장비나 서비스가 멈추거나 오작동할 때 보안 솔루션 엔지니어로서 큰 강점이 될 것입니다.`,
  },
  {
    id: 'cl-goal',
    category: '입사 후 목표',
    title: '통합 보안 아키텍처 전문가로 성장하겠습니다',
    body: `3개월의 인턴십 기간에는 Genian NAC와 ZTNA 등 지니언스의 주요 솔루션과 현업의 구축 프로세스를 빠르게 익히고, 담당 업무를 정확하게 수행하며 실질적인 보조 역할을 수행하겠습니다. 지금까지 학습한 네트워크, 리눅스, 클라우드 운영 경험을 바탕으로 신속하게 지원 업무에 투입될 수 있도록 준비하겠습니다.

정규직 전환 이후에는 솔루션을 안정적으로 구축하고 복합적인 네트워크나 시스템 장애도 주도적으로 해결하는 보안 솔루션 전문가로 성장하겠습니다. 나아가 NAC와 ZTNA를 비롯한 통합 보안 기술에 대한 전문성을 꾸준히 쌓아 보안 문제에도 능동적으로 대응하겠습니다. 현장 경험과 끊임없는 기술 학습으로 고객이 가장 신뢰할 수 있는 지니언스의 기술 파트너가 되겠습니다.`,
  },
];

const initialProjectDocs: Record<string, ProjectDocument[]> = {
  'ztna-platform': [
    {
      id: 'static-ztna-presentation',
      name: 'ZTNA_Final_Presentation.pdf',
      mimeType: 'application/pdf',
      size: 1080301,
      dataUrl: './docs/ztna-presentation.pdf',
    },
  ],
  'vpn-analysis': [
    {
      id: 'static-vpn-report',
      name: 'VPN_IPSec_VPN&SSL_VPN_보고서.pdf',
      mimeType: 'application/pdf',
      size: 1704119,
      dataUrl: './docs/vpn-report.pdf',
    },
    {
      id: 'static-vpn-presentation',
      name: 'VPN_IPSec_VPN&SSL_VPN_발표자료.pdf',
      mimeType: 'application/pdf',
      size: 848972,
      dataUrl: './docs/vpn-presentation.pdf',
    },
  ],
};

const STORAGE_KEYS = {
  profile: 'portfolio_edit_profile_v6',
  projects: 'portfolio_edit_projects_v6',
  coverLetter: 'portfolio_edit_cover_letter_v3',
};

interface PortfolioContextValue {
  isEditMode: boolean;
  setIsEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  profile: ProfileData;
  updateProfile: (updater: (prev: ProfileData) => ProfileData) => void;
  projects: ProjectItem[];
  updateProject: (projectId: string, updater: (prev: ProjectItem) => ProjectItem) => void;
  coverLetter: CoverLetterSection[];
  updateCoverLetterSection: (
    sectionId: string,
    updater: (prev: CoverLetterSection) => CoverLetterSection,
  ) => void;
  projectDocs: Record<string, ProjectDocument[]>;
  addProjectDocuments: (projectId: string, docs: ProjectDocument[]) => void;
  updateProjectDocument: (projectId: string, docId: string, name: string) => void;
  removeProjectDocument: (projectId: string, docId: string) => void;
  resetAll: () => void;
  exportAllJson: () => string;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadProfileFromStorage(): ProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.profile);
    if (!raw) return initialProfile;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    if (
      !parsed?.education?.highSchool?.schoolName ||
      !parsed?.education?.university?.schoolName ||
      !parsed?.military?.status ||
      !Array.isArray(parsed?.certifications)
    ) {
      return initialProfile;
    }
    return {
      ...initialProfile,
      ...parsed,
      hanjaName: parsed.hanjaName ?? initialProfile.hanjaName,
      photoUrl: parsed.photoUrl ?? initialProfile.photoUrl,
      education: {
        highSchool: { ...initialProfile.education.highSchool, ...parsed.education.highSchool },
        university: { ...initialProfile.education.university, ...parsed.education.university },
      },
      military: { ...initialProfile.military, ...parsed.military },
      links: { ...initialProfile.links, ...parsed.links },
    };
  } catch {
    return initialProfile;
  }
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [profile, setProfile] = useState<ProfileData>(() => loadProfileFromStorage());
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.projects, initialProjects),
  );
  const [coverLetter, setCoverLetter] = useState<CoverLetterSection[]>(() =>
    loadFromStorage(STORAGE_KEYS.coverLetter, initialCoverLetter),
  );
  const [projectDocs, setProjectDocs] = useState<Record<string, ProjectDocument[]>>(initialProjectDocs);
  const [docsLoaded, setDocsLoaded] = useState(false);

  useEffect(() => {
    void loadAllDocuments().then((loaded) => {
      const merged: Record<string, ProjectDocument[]> = { ...initialProjectDocs };
      for (const [key, docs] of Object.entries(loaded)) {
        const staticList = merged[key] ?? [];
        const staticIds = new Set(staticList.map((d) => d.id));
        const staticNames = new Set(staticList.map((d) => d.name));
        const extraDocs = docs.filter((d) => !staticIds.has(d.id) && !staticNames.has(d.name));
        merged[key] = [...staticList, ...extraDocs];
      }
      setProjectDocs(merged);
      setDocsLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!docsLoaded) return;
    void saveAllDocuments(projectDocs);
  }, [projectDocs, docsLoaded]);

  const saveToStorage = (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  };

  const updateProfile = (updater: (prev: ProfileData) => ProfileData) => {
    setProfile((prev) => {
      const next = updater(prev);
      saveToStorage(STORAGE_KEYS.profile, next);
      return next;
    });
  };

  const updateProject = (projectId: string, updater: (prev: ProjectItem) => ProjectItem) => {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === projectId ? updater(p) : p));
      saveToStorage(STORAGE_KEYS.projects, next);
      return next;
    });
  };

  const updateCoverLetterSection = (
    sectionId: string,
    updater: (prev: CoverLetterSection) => CoverLetterSection,
  ) => {
    setCoverLetter((prev) => {
      const next = prev.map((sec) => (sec.id === sectionId ? updater(sec) : sec));
      saveToStorage(STORAGE_KEYS.coverLetter, next);
      return next;
    });
  };

  const addProjectDocuments = (projectId: string, docs: ProjectDocument[]) => {
    setProjectDocs((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] ?? []), ...docs],
    }));
  };

  const updateProjectDocument = (projectId: string, docId: string, name: string) => {
    setProjectDocs((prev) => ({
      ...prev,
      [projectId]: (prev[projectId] ?? []).map((d) => (d.id === docId ? { ...d, name } : d)),
    }));
  };

  const removeProjectDocument = (projectId: string, docId: string) => {
    setProjectDocs((prev) => ({
      ...prev,
      [projectId]: (prev[projectId] ?? []).filter((d) => d.id !== docId),
    }));
  };

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEYS.profile);
    localStorage.removeItem(STORAGE_KEYS.projects);
    localStorage.removeItem(STORAGE_KEYS.coverLetter);
    void clearAllDocuments();
    setProfile(initialProfile);
    setProjects(initialProjects);
    setCoverLetter(initialCoverLetter);
    setProjectDocs(initialProjectDocs);
  };

  const exportAllJson = () => {
    return JSON.stringify({ profile, projects, coverLetter }, null, 2);
  };

  return (
    <PortfolioContext.Provider
      value={{
        isEditMode,
        setIsEditMode,
        profile,
        updateProfile,
        projects,
        updateProject,
        coverLetter,
        updateCoverLetterSection,
        projectDocs,
        addProjectDocuments,
        updateProjectDocument,
        removeProjectDocument,
        resetAll,
        exportAllJson,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
