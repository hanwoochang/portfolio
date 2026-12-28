import { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: '한우창',
  hanjaName: '韓佑昌',
  englishName: 'Han Woochang',
  photoUrl: './images/profile.jpg',
  phone: '010-0000-0000',
  birthDate: '2000.00.00',
  email: 'your-email@example.com',
  location: '대한민국 (경기/서울)',
  roleTitle: '보안 솔루션 엔지니어 인턴 지원자',
  targetCompany: '지니언스(Genians)',
  coreIdentity:
    'VPN의 한계에서 ZTNA 구현까지 — 경계 기반 보안의 한계를 분석하고 지속적 검증을 직접 설계·검증하며 고객 환경을 지키는 예비 보안 솔루션 엔지니어',
  education: {
    highSchool: {
      schoolName: 'OO고등학교',
      majorOrTrack: '인문계 / 이공계 (추후 입력)',
      period: '20XX.03 ~ 20XX.02',
      status: '졸업',
    },
    university: {
      schoolName: 'OO대학교',
      majorOrTrack: '컴퓨터·정보보안 관련 전공 (추후 입력)',
      period: '20XX.03 ~ 20XX.02',
      status: '졸업(예정)',
    },
  },
  military: {
    status: '군필 (추후 입력)',
    branchAndRank: '육군 / 병장 만기전역 (추후 입력)',
    period: '20XX.XX ~ 20XX.XX',
  },
  certifications: [
    {
      name: '정보처리기사 (예시)',
      acquiredDate: '202X.XX.XX',
      issuer: '한국산업인력공단',
    },
    {
      name: '네트워크관리사 2급 (예시)',
      acquiredDate: '202X.XX.XX',
      issuer: '한국정보통신자격협회',
    },
    {
      name: '리눅스마스터 2급 (예시)',
      acquiredDate: '202X.XX.XX',
      issuer: '한국정보통신진흥협회',
    },
  ],
  activities: [
    '네트워크·보안·AI 프로젝트 GitHub 지속 기록',
    'VR 게임 개발 팀 프로젝트 협업 및 트러블슈팅',
  ],
  links: {
    github: 'https://github.com/hanwoochang',
    mainRepo: 'https://github.com/hanwoochang/ZTNA',
  },
};
