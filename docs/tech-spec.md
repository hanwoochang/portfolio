# 포트폴리오 웹사이트 기술 명세서 (Technical Specification)

> **문서 버전:** v1.0  
> **작성일:** 2026-12-15  
> **프로젝트 위치:** `C:\Portfolio`  
> **배포 목표:** GitHub Pages

---

## 1. 기술 스택 (Tech Stack)

| 구분 | 기술 / 라이브러리 | 선정 이유 |
| --- | --- | --- |
| **Build Tool** | **Vite** | 빠른 개발 서버(HMR) 및 경량화된 정적 번들 빌드, GitHub Pages 배포에 최적화 |
| **Framework** | **React 18+** | 컴포넌트 기반 UI 구성 및 모달 상태/데이터 관리 용이 |
| **Language** | **TypeScript** | 이력서·프로젝트 데이터 스키마 타입 안정성 보장 |
| **Styling** | **Tailwind CSS** | 다크 보안 콘솔 테마의 커스텀 컬러 토큰 관리 및 반응형 유틸리티 구현 |
| **Animation** | **Framer Motion** | 카드 호버 확대/축소 애니메이션 및 모달 `AnimatePresence` 전환 구현 |
| **Icons** | **lucide-react** | 보안(Shield, Lock), 네트워크(Network, Terminal), 링크 등 깔끔한 SVG 아이콘 제공 |

---

## 2. 디렉토리 구조 (Directory Structure)

```text
C:\Portfolio\
├── .github\
│   └── workflows\
│       └── deploy.yml          # GitHub Pages 자동 빌드 및 배포 워크플로우
├── docs\
│   ├── requirements.md         # 요구사항 명세서
│   └── tech-spec.md            # 기술 명세서
├── public\
│   └── images\                 # 추후 첨부할 프로젝트 스크린샷/다이어그램 저장소
├── src\
│   ├── components\
│   │   ├── Header.tsx          # 상단 내비게이션 바
│   │   ├── HeroProfile.tsx     # Core Identity + 이력서 요약 카드
│   │   ├── CompetencyGrid.tsx  # 지니언스 채용 요건 & 3대 솔루션 매칭 섹션
│   │   ├── ProjectGrid.tsx     # 프로젝트 목록 (호버 그룹 상태 관리)
│   │   ├── ProjectCard.tsx     # 개별 프로젝트 카드 (확대/축소 애니메이션)
│   │   ├── ProjectModal.tsx    # 프로젝트 상세 모달 (이미지 슬롯 + 상세 섹션)
│   │   └── AspirationFooter.tsx# 지원 포부 및 Footer
│   ├── data\
│   │   ├── profile.ts          # 이력서 기본 정보 (플레이스홀더 분리)
│   │   ├── matching.ts         # 지니언스 채용 요건/솔루션 매칭 데이터
│   │   └── projects.ts         # Main 1, 2 및 Sub 프로젝트 상세 데이터
│   ├── types\
│   │   └── portfolio.ts        # TypeScript 인터페이스 정의
│   ├── App.tsx                 # 메인 레이아웃 및 모달 상태 조합
│   ├── main.tsx                # 엔트리 포인트
│   └── index.css               # Tailwind 지시어 및 커스텀 스크롤바/폰트 설정
├── index.html                  # 메타태그 및 폰트 로드 (Pretendard / JetBrains Mono)
├── package.json
├── tailwind.config.js          # 지니언스 CI 기반 커스텀 컬러 팔레트 설정
├── tsconfig.json
└── vite.config.ts              # GitHub Pages용 base 경로 설정
```

---

## 3. 데이터 모델링 (`src/types/portfolio.ts`)

```typescript
export interface ProfileData {
  name: string;
  title: string;
  coreIdentity: string;
  email: string;
  education: string;
  certifications: string[];
  links: {
    github: string;
    mainRepo: string;
    blog?: string;
    notion?: string;
  };
}

export interface CompetencyMatch {
  id: string;
  requirement: string;       // 채용 요구 및 우대 역량
  geniansSolution: string;   // 연계 솔루션 (NAC / ZTNA / Insights E / 공통)
  evidence: string;          // 보유 역량 및 프로젝트 증명 근거
  relatedProjectId?: string; // 클릭 시 해당 프로젝트로 연결
}

export interface ProjectDetailSection {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  category: 'main' | 'sub';
  badge: string;             // 예: "MAIN PROJECT 01", "SUB PROJECT"
  title: string;
  subtitle: string;
  summary: string;
  techStack: string[];
  githubUrl?: string;
  images?: {
    src: string;
    caption: string;
  }[];
  background: string;        // 배경 및 기획 의도
  sections: ProjectDetailSection[]; // 핵심 아키텍처 및 구현 내용
  insight: string;           // 보안 솔루션 엔지니어링 인사이트 / 직무 연계
}
```

---

## 4. UI/UX 및 애니메이션 구현 전략

### 4.1 지니언스 CI 기반 Tailwind 커스텀 토큰 (`tailwind.config.js`)
* `console.bg`: `#0B1117`
* `console.surface`: `#111827`
* `console.elevated`: `#161F2E`
* `genians.green`: `#78BE20`
* `genians.teal`: `#00C2BD`
* `genians.amber`: `#FFD08F`

### 4.2 호버 확대/축소 애니메이션 (`ProjectGrid` & `ProjectCard`)
* `ProjectGrid`에서 `hoveredId: string | null` 상태를 관리한다.
* 어떤 카드에도 호버하지 않았을 때(`hoveredId === null`): 모든 카드 `scale: 1`, `opacity: 1`
* 특정 카드에 호버했을 때:
  * **대상 카드 (`hoveredId === card.id`):** `scale: 1.03`, `opacity: 1`, 테두리 `#78BE20` / `#00C2BD` 글로우 효과
  * **나머지 카드 (`hoveredId !== card.id`):** `scale: 0.97`, `opacity: 0.65`
* Framer Motion의 `transition={{ type: 'spring', stiffness: 300, damping: 25 }}`를 적용해 자연스럽고 반응성 좋은 움직임을 구현한다.

### 4.3 상세 모달 (`ProjectModal`)
* `AnimatePresence`를 사용하여 마운트/언마운트 시 `opacity` + `scale(0.95 -> 1)` 트랜지션 적용
* `useEffect`로 `keydown`(`Escape`) 이벤트 리스너 등록 및 `document.body.style.overflow = 'hidden'` 처리
* **이미지 미첨부 대응:** `images` 배열이 비어 있거나 로드되지 않은 경우에도 레이아웃이 깨지지 않도록 `이미지 첨부 예정 영역` 플레이스홀더 박스를 조건부 렌더링한다.

---

## 5. 빌드 및 GitHub Pages 배포 전략

### 5.1 Vite 설정 (`vite.config.ts`)
* GitHub Pages 저장소 형태에 따라 `base` 옵션을 설정한다.
  * 개인 페이지 저장소(`hanwoochang.github.io`)인 경우: `base: '/'`
  * 프로젝트 저장소(`hanwoochang.github.io/<repo-name>`)인 경우: `base: '/<repo-name>/'` (환경변수 또는 저장소명 확정 시 반영)

### 5.2 배포 파이프라인
* `.github/workflows/deploy.yml`을 구성하여 `main` 브랜치 푸시 시 자동으로 `npm ci` → `npm run build` → `actions/deploy-pages`를 실행하도록 설정한다.

---

## 6. 검증 계획

1. **정적 타입 및 빌드 검증:** `npx tsc --noEmit` 및 `npm run build` 무결성 확인
2. **브라우저 실동작 검증:**
   * 초기 화면에서 이력서 요약 및 프로젝트 목록 렌더링 확인
   * 카드 호버 시 확대/축소 애니메이션 동작 확인
   * 카드 클릭 → 모달 오픈 → `ESC`/배경 클릭으로 모달 닫힘 확인
   * 데스크톱/모바일 뷰포트 반응형 레이아웃 확인
