import { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: '한우창',
  hanjaName: '韓佑昌',
  englishName: 'Han Woochang',
  photoUrl: './images/profile.jpg',
  phone: '010-7763-3225',
  birthDate: '2002.05.24',
  email: '0421kws@naver.com',
  location: '대한민국 (경기/안양)',
  roleTitle: '보안 솔루션 엔지니어 인턴 지원자',
  targetCompany: '지니언스(Genians)',
  coreIdentity:
    'VPN의 한계에서 ZTNA 구현까지 — 경계 기반 보안의 한계를 분석하고 지속적 검증을 직접 설계·검증하며 고객 환경을 지키는 예비 보안 솔루션 엔지니어',
  education: {
    highSchool: {
      schoolName: '안양고등학교',
      majorOrTrack: '이공계',
      period: '2018.03 ~ 2021.02',
      status: '졸업',
    },
    university: {
      schoolName: '강남대학교',
      majorOrTrack: 'ICT융합공학부 소프트웨어전공',
      period: '2021.03 ~ 2027.02',
      status: '졸업(예정)',
    },
  },
  military: {
    status: '군필',
    branchAndRank: '육군 / 병장 만기전역',
    period: '2022.03 ~ 2023.09',
  },
  certifications: [
    {
      name: '정보처리기사',
      acquiredDate: '2026.06',
      issuer: '한국산업인력공단',
    },
    {
      name: 'ITQ OA Master',
      acquiredDate: '2021.09',
      issuer: '한국생산성본부',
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
