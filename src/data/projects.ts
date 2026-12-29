import { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'ztna-platform',
    category: 'main',
    badge: 'MAIN PROJECT 01',
    title: '제로트러스트(ZTNA) 기반 사내 근태관리 애플리케이션 구축',
    subtitle:
      'NIST SP 800-207 & KISA 제로트러스트 가이드라인 2.0 기반 접근 제어·실배포·보안 검증',
    summary:
      'PDP/PEP 접근 제어와 30초 주기 지속적 검증(Heartbeat), 4단계 공격 시뮬레이터를 구현하고 AWS EC2·Nginx·HTTPS 환경에 실배포·검증한 ZTNA 사내 근태관리 플랫폼입니다.',
    period: '',
    role: '아키텍처 설계, 풀스택 개발, 클라우드 배포 및 보안성 검증',
    techStack: ['TypeScript', 'React', 'Node.js', 'AWS EC2', 'Nginx'],
    githubUrl: 'https://github.com/hanwoochang/ZTNA',
    images: [
      {
        src: './images/ztna-architecture.jpg',
        caption: 'ZTNA 시스템 아키텍처 (Client · Policy Server(PDP) · Gateway(PEP) · Target Server)',
      },
      {
        src: './images/ztna-benchmark.jpg',
        caption: 'AWS EC2 실측 보안 오버헤드 벤치마크 결과 (1.851 ms · 291.1 RPS)',
      },
    ],
    background:
      '기존 VPN 기반 경계 보안은 최초 1회 로그인 이후 내부 자원에 과도한 신뢰를 부여해, 계정 탈취나 단말 감염 시 측면 이동(Lateral Movement) 공격에 취약합니다. 이를 해결하기 위해 NIST SP 800-207 및 KISA 「제로트러스트 가이드라인 2.0」 표준을 실제 사내 근태관리 서비스 아키텍처에 적용·구현하고 실운영 환경에서 보안성과 성능을 검증했습니다.',
    sections: [
      {
        title: '1. 표준 기반 PDP/PEP 접근 제어 및 지속적 검증(Heartbeat)',
        items: [
          'NIST SP 800-207 / 800-63B 및 KISA 가이드라인 2.0을 참조해 정책 결정 지점(PDP)과 정책 시행 지점(PEP) 기반의 근태관리 접근 통제 로직 설계',
          '로그인 이후에도 30초 주기의 Heartbeat 요청으로 사용자·단말의 보안 상태와 세션 유효성을 지속적으로 재검증하고, 정책 위반·비정상 행위 감지 시 세션을 즉각 차단',
        ],
      },
      {
        title: '2. 실시간 공격 시뮬레이터 및 정적·성능 보안 검증',
        items: [
          '4단계 실시간 공격 시뮬레이션 위젯(AttackSimulatorWidget.tsx)을 구현하여 비인가 접근 및 세션 탈취 시나리오에 대한 탐지·차단 흐름을 시각화',
          'Semgrep·npm audit으로 소스코드 및 오픈소스 의존성 취약점을 점검·조치하고, k6 부하 테스트를 통해 지속적 인증 트래픽 환경에서의 서버 응답 안정성 검증',
        ],
      },
      {
        title: '3. 클라우드(AWS) 및 리눅스 실서비스 인프라 배포',
        items: [
          'AWS EC2(Ubuntu) 서버 구축, Nginx 리버스 프록시 라우팅 구성 및 Let’s Encrypt 기반 HTTPS 암호화 통신 적용',
          '모바일 클라이언트(Android APK, Expo EAS Build)와 백엔드 인증 서버 연동 배포 완료',
        ],
      },
    ],
    insight:
      '로컬 개발에 그치지 않고 클라우드 인프라 세팅 → 리버스 프록시·HTTPS 구성 → 공격 시뮬레이션 → 정적 취약점 점검 및 부하 테스트까지 보안 솔루션의 설계·구축·검증 사이클 전반을 직접 수행했습니다.',
  },
  {
    id: 'vpn-analysis',
    category: 'main',
    badge: 'MAIN PROJECT 02',
    title: 'IPSec VPN & SSL VPN 프로토콜 비교 분석 및 터널링 구축',
    subtitle: 'Cisco Packet Tracer Site-to-Site 터널링 구현 및 3계층·응용계층 프로토콜 분석',
    summary:
      'Cisco Packet Tracer로 3대 라우터 기반 Site-to-Site VPN 터널링과 정적 라우팅을 구축·검증하고, IPSec과 SSL VPN의 패킷 구조·보안 취약점을 프로토콜 계층에서 비교 분석했습니다.',
    period: '',
    role: '네트워크 토폴로지 설계·CLI 구축 및 프로토콜 보안성 분석 (팀 프로젝트)',
    techStack: ['Cisco Packet Tracer', 'Cisco CLI', 'IPSec VPN', 'SSL VPN'],
    githubUrl: '',
    images: [
      {
        src: './images/vpn-packet-tracer.jpg',
        caption: 'Cisco Packet Tracer Site-to-Site VPN 터널링 토폴로지 및 tracert 경로 검증',
      },
      {
        src: './images/vpn-comparison.jpg',
        caption: 'IPSec VPN vs SSL VPN 프로토콜·보안·확장성 항목별 비교 분석표',
      },
    ],
    background:
      '기업 본·지사 연결 및 원격 근무 환경에서 핵심적으로 쓰이는 IPSec VPN과 SSL VPN의 동작 원리와 보안 취약점을 프로토콜 계층에서 비교 분석하고, 가상 네트워크 토폴로지를 직접 구축하여 터널링과 라우팅 경로를 실습 검증했습니다.',
    sections: [
      {
        title: '1. Cisco Packet Tracer 기반 Site-to-Site VPN 터널링 구축',
        items: [
          '3대의 라우터(Router0~2)와 분리된 사설 대역(192.168.10.0/24, 192.168.20.0/24)을 설계하고 Cisco CLI 명령어로 인터페이스 IP 및 정적 라우팅(ip route) 구성',
          '가상 터널(172.16.1.1 ↔ 172.16.1.2)을 수립한 뒤 ping·tracert로 패킷 경로를 추적해, 공용망 라우터(Router0)를 우회하여 터널로 직통 통신되는 것을 검증',
        ],
      },
      {
        title: '2. IPSec VPN vs SSL VPN 프로토콜 계층 비교 분석',
        items: [
          'IPSec VPN (3계층): AH(프로토콜 ID 51)·ESP(프로토콜 ID 50)의 전송/터널 모드 헤더 구조, IKEv1/v2 키 교환 및 SA 협상, Sequence Number 기반 재전송 공격(Replay Attack) 방어, NAT-T 이슈 분석',
          'SSL VPN (4~7계층): 포털(Clientless) 방식과 터널 방식의 아키텍처 차이, 핸드셰이크 단계의 Ciphersuite Rollback 공격 및 Change Cipher Spec 드롭 공격 등 프로토콜 취약점 분석',
        ],
      },
      {
        title: '3. 단말 보안 한계 도출 및 NAC·ZTNA 확장',
        items: [
          '공용·비관리 단말에서 VPN 접속 시 키로거, 악성코드 감염, 호스트 무결성 위변조 위험이 존재함을 도출',
          '접속 전 단말 무결성을 통제하는 NAC와 지속적 검증 기반의 ZTNA 필요성을 도출해 Main Project 1로 확장',
        ],
      },
    ],
    insight:
      '라우터 CLI 실습과 패킷 헤더 수준의 프로토콜 비교를 통해, 경계 기반 VPN의 구조적 한계와 NAC·ZTNA 통합 보안의 기술적 필요성을 명확히 정리했습니다.',
  },
  {
    id: 'vr-game-team',
    category: 'sub',
    badge: 'SUB PROJECT 01',
    title: 'VR 게임 개발 팀 프로젝트',
    subtitle: 'Unity·C# 기반 3D 공간 상호작용 구현 및 물리·인식 오류 디버깅',
    summary:
      'Unity와 C#으로 VR 상호작용 환경을 구현하며 발생한 손동작·물리 충돌 인식 오류를 원인 세분화 테스트와 팀원 간 협업 디버깅으로 해결해 완성한 팀 프로젝트입니다.',
    period: '',
    role: 'VR 인터랙션 개발 및 물리·충돌 트러블슈팅',
    techStack: ['Unity', 'C#', 'VR SDK'],
    githubUrl: 'https://github.com/hanwoochang/VR-Sports',
    images: [],
    videos: [
      {
        id: 'vr-game-demo',
        url: 'https://youtu.be/IZm7sdbeX4A?si=V4zy_EIK8L-xRcAP',
        videoId: 'IZm7sdbeX4A',
        title: 'VR 게임 프로젝트',
      },
    ],
    background:
      '팀원들과 기획·개발 파트를 분담해 VR 환경에서 동작하는 3D 게임을 제작한 팀 프로젝트입니다. 처음 다루는 VR SDK와 3D 공간 좌표·물리 엔진 환경에서 발생하는 다양한 런타임 오류를 해결하며 완성도를 높였습니다.',
    sections: [
      {
        title: '1. VR 상호작용 구현 및 물리 충돌 오류 디버깅',
        items: [
          '3D 공간 내 컨트롤러 손동작 추적, 오브젝트 잡기/던지기 등 핵심 VR 인터랙션 로직을 C# 스크립트로 구현',
          '손동작 인식 누락 및 물리 콜라이더(Collider) 충돌 오류 발생 시 문제를 컴포넌트 단위로 세분화해 재현 테스트 및 수정 완료',
        ],
      },
      {
        title: '2. 팀원 간 소통 기반 협업 및 정상 구동 빌드 완성',
        items: [
          '발생한 오류 화면과 테스트 결과를 팀원들과 실시간으로 공유하고 함께 원인을 좁혀 나가며 일정 내 정상 동작하는 결과물 완성',
        ],
      },
    ],
    insight:
      '처음 접하는 SDK·엔진 환경에서도 문서를 분석하고 문제를 세분화해 끝까지 디버깅하는 실전 트러블슈팅 역량을 길렀습니다.',
  },
  {
    id: 'emotion-shift-ai',
    category: 'sub',
    badge: 'SUB PROJECT 02',
    title: '한국어 감정 흐름 분류 및 변곡점 탐지 시스템',
    subtitle: '사전학습 언어모델(KR-Medium)과 커스텀 MLP 결합을 통한 상태 변화 탐지',
    summary:
      'snunlp/KR-Medium 사전학습 모델과 커스텀 MLP 분류기를 결합해 텍스트 시퀀스의 상태 변화와 변곡점(Shift-point)을 탐지·시각화한 Python/PyTorch 프로젝트입니다.',
    period: '',
    role: 'AI 모델 파이프라인 구현 및 변곡점 시각화',
    techStack: ['Python', 'PyTorch', 'Hugging Face'],
    githubUrl: 'https://github.com/hanwoochang/emotionFlow',
    images: [
      {
        src: './images/emotion-flow-result.png',
        caption: '한국어 감정 흐름 분류 모델 학습 결과 (Loss · F1 · Confusion Matrix)',
      },
    ],
    background:
      '연속된 한국어 텍스트 데이터에서 감정의 흐름을 추적하고, 급격한 상태 변화가 일어나는 변곡점(Shift-point)을 정량적으로 탐지하기 위해 구축한 AI 프로젝트입니다.',
    sections: [
      {
        title: '모델 아키텍처 및 구현',
        items: [
          '사전학습 언어모델(snunlp/KR-Medium) 기반 임베딩 추출 및 커스텀 MLP 분류기 결합',
          '텍스트 시퀀스의 상태 변화와 변곡점(Shift-point) 탐지 및 결과 시각화 파이프라인 구현',
        ],
      },
    ],
    insight:
      'Python 기반 데이터 전처리 및 AI 모델링 경험을 바탕으로 보안 로그 이상 징후 분석 및 자동화 업무에 기여할 수 있습니다.',
  },
  {
    id: 'fullstack-studymate',
    category: 'sub',
    badge: 'SUB PROJECT 03',
    title: '협업 관리 플랫폼 개발 (StudyGroup)',
    subtitle: '웹 풀스택 아키텍처 구축 및 GitHub 브랜치 기반 협업',
    summary:
      '스터디·협업 관리 플랫폼(StudyGroup)을 웹 환경으로 구축하며 REST API, JWT 인증, H2 데이터베이스를 연동하고 기능 단위 GitHub 브랜치 전략으로 협업했습니다.',
    period: '',
    role: '기능 단위 풀스택 개발 및 GitHub 브랜치 협업',
    techStack: ['React', 'Spring Boot', 'H2', 'GitHub'],
    githubUrl: 'https://github.com/StudyGroup12/StudyGroup',
    images: [],
    background:
      '다수의 사용자가 일정·스터디를 관리하는 협업 플랫폼(StudyGroup)을 웹 환경으로 구축하며, 웹 애플리케이션의 전체 계층 구조와 체계적인 GitHub 팀 협업 방식을 실습한 프로젝트입니다.',
    sections: [
      {
        title: '1. 웹 풀스택 및 데이터 계층 구현',
        items: [
          'React 기반 프론트엔드와 Spring Boot REST API 서버 연동 및 JWT 기반 로그인·회원 인증 구현',
          'H2 관계형 데이터베이스 스키마 설계 및 CRUD API 통신 구조 구축',
        ],
      },
      {
        title: '2. GitHub 브랜치 전략 기반 분업 및 병합',
        items: [
          '동시 개발 시 발생하는 코드 충돌을 방지하기 위해 기능 단위 브랜치를 분리하고, 변경 사항 공유 및 리뷰 후 안전하게 병합(Merge)하는 협업 프로세스 운영',
        ],
      },
    ],
    insight:
      '클라이언트-API 서버-RDBMS 전반의 동작 구조 이해와 규칙 기반의 GitHub 협업 경험을 함께 갖추었습니다.',
  },
];
