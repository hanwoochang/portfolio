import { CompetencyMatch } from '../types/portfolio';

export const competencyMatches: CompetencyMatch[] = [
  {
    id: 'match-network-vpn',
    requirement: '네트워크 및 보안 솔루션 지식',
    geniansSolution: 'Genian NAC',
    evidence:
      'Cisco Packet Tracer 기반 Site-to-Site VPN 터널링·라우팅 직접 구축 및 IPSec(AH/ESP, IKE)·SSL VPN 프로토콜 심층 비교 분석',
    relatedProjectId: 'vpn-analysis',
  },
  {
    id: 'match-ztna',
    requirement: '최신 보안 트렌드 (제로트러스트)',
    geniansSolution: 'Genian ZTNA',
    evidence:
      'NIST SP 800-207 / 800-63B 표준 기반 ZTNA 플랫폼 설계, 30초 주기 지속적 검증(Heartbeat) 및 동적 접근 제어 구현',
    relatedProjectId: 'ztna-platform',
  },
  {
    id: 'match-linux-cloud',
    requirement: 'Linux / 클라우드 인프라 운영',
    geniansSolution: 'Genian ZTNA',
    evidence:
      "AWS EC2(Ubuntu) 서버 구축, Nginx 리버스 프록시 구성, Let's Encrypt SSL/TLS 적용 및 Android 클라이언트 연동 배포",
    relatedProjectId: 'ztna-platform',
  },
  {
    id: 'match-verification',
    requirement: '보안성 검증 및 트러블슈팅',
    geniansSolution: 'Genian Insights E',
    evidence:
      '4단계 실시간 공격 시뮬레이터 구현, Semgrep·npm audit 정적 취약점 점검 및 조치, k6 인증 트래픽 부하 테스트 수행',
    relatedProjectId: 'ztna-platform',
  },
  {
    id: 'match-python-collab',
    requirement: 'Python / AI 및 협업·문제 해결력',
    geniansSolution: 'Solution Engineering',
    evidence:
      'Python·PyTorch 기반 감정 변곡점 탐지 모델 구현, VR 게임 팀 프로젝트를 통한 생소한 개발 환경 극복 및 협업·트러블슈팅 경험',
    relatedProjectId: 'vr-game-team',
  },
];
