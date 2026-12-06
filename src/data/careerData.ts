export type CareerMetric = {
  value: string;
  label: string;
};

export type CareerChallenge = {
  title: string;
  problem: string;
  solution: string[];
  result: string;
};

export type CareerProject = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  stack: string[];
  metrics: CareerMetric[];
  highlights: string[];
  challenges: CareerChallenge[];
};

export type CareerSideProject = {
  id: string;
  title: string;
  period: string;
  role: string;
  description: string;
};

export type Career = {
  company: string;
  companyUrl: string;
  position: string;
  period: string;
  intro: string;
  metrics: CareerMetric[];
  featured: CareerProject[];
  others: CareerSideProject[];
};

export const careerData: Career = {
  company: '(주)아크스퀘어',
  companyUrl: 'https://arcsquare.ai/',
  position: '프론트엔드 개발자 · UI Platform 담당',
  period: '2026.02 ~ 현재',
  intro:
    'ERP·MES·MLOps·HRIS 등 사내 제품을 하나의 Nx 모노레포로 묶은 프론트엔드 플랫폼에서, 공용 디자인 시스템을 맡아 설계·운영하고 주요 업무 앱을 개발했습니다.',
  metrics: [
    { value: '57%', label: '모노레포 커밋 비중 (팀 내 1위)' },
    { value: '71개', label: '설계한 공용 컴포넌트' },
    { value: '7개', label: '디자인 시스템을 쓰는 앱' },
    { value: '1개월', label: 'MES 단독 구축 → 운영 배포' },
  ],
  featured: [
    {
      id: 'ui-platform',
      title: 'ARC UI Platform',
      subtitle: '7개 제품이 함께 쓰는 공용 디자인 시스템',
      period: '2026.07 ~ 현재',
      role: 'UI Platform 담당 · 단독 설계/개발',
      summary:
        'Tailwind CSS v4 토큰 위에 Radix UI와 cva로 만든 사내 디자인 시스템입니다. 흩어져 있던 공유 라이브러리를 하나로 통합하고, 컴포넌트·패턴·앱 셸까지 직접 설계해 모든 사내 앱에 적용했습니다.',
      stack: [
        'React 19',
        'TypeScript',
        'Tailwind CSS 4',
        'Radix UI',
        'cva',
        'Storybook 10',
        'Vitest',
        'Nx',
      ],
      metrics: [
        { value: '71개', label: '컴포넌트' },
        { value: '335개', label: 'Storybook 스토리' },
        { value: '약 800개', label: '테스트 케이스' },
        { value: '6종', label: '고객사 브랜드' },
      ],
      highlights: [
        '흩어진 공유 라이브러리 3종(토큰·UI 키트·API 클라이언트)을 libs/ui 하나로 통합',
        'AppShell·Header·Sidebar 등 앱 셸 계층과 인증·에러 화면 셸 제공',
        '고정 컬럼·컬럼 너비 조절·행 가상화를 지원하는 엑셀형 DataGrid 구현',
        '텍스트 색을 800 단계로 고정해 모든 톤에서 WCAG AA 대비(최소 6.37:1) 확보',
        '드래그·중첩이 가능한 Dialog, 브라우저 뒤로가기로 닫히는 모달 지원',
      ],
      challenges: [
        {
          title: '컴포넌트 수정 없이 다크모드 + 고객사 브랜드 지원',
          problem:
            '고객사마다 브랜드 색이 다르고 다크모드도 필요해, 컴포넌트마다 테마 분기 코드가 늘어날 상황이었습니다.',
          solution: [
            'primitive → semantic → brand 3단계 토큰 구조 설계',
            '컴포넌트는 semantic 토큰만 참조하도록 강제하고, data-theme과 data-brand를 독립적으로 전환',
            'SSR 단계에서 <html>에 브랜드를 주입해 첫 화면 깜빡임(FOUC) 방지',
          ],
          result:
            '컴포넌트 코드에 dark: 접두사 없이 다크모드와 브랜드 6종을 지원합니다.',
        },
        {
          title: '공용 라이브러리 때문에 커진 번들 절반으로 줄이기',
          problem:
            '공용 라이브러리 전체가 번들에 포함되어, 컴포넌트를 몇 개만 쓰는 로그인 화면의 JS가 1,585KB에 달했습니다.',
          solution: [
            'package.json에 sideEffects: false를 지정해 안 쓰는 컴포넌트가 트리셰이킹되도록 변경',
            'DataGrid 저장값 검증에서 무거운 zod 의존성을 제거하고 가벼운 검증으로 대체',
          ],
          result:
            '로그인 화면 JS를 1,585KB → 793KB로 약 50% 줄였고, 표가 있는 화면마다 약 100KB가 줄었습니다.',
        },
        {
          title: '앱별 중복 컴포넌트를 플랫폼으로 승격',
          problem:
            '모노레포로 옮겨 온 앱들이 검색 셀렉트·다이얼로그·날짜 입력 등 비슷한 컴포넌트를 각자 따로 갖고 있었습니다.',
          solution: [
            '단계(웨이브)를 나눠 Combobox·Dialog·DescriptionList·DatePicker 등을 플랫폼으로 승격',
            '앱 쪽 컴포넌트는 얇은 래퍼로 바꾼 뒤 최종 제거',
            'Storybook 스토리를 라이트/다크로 촬영해 픽셀 단위로 비교하는 시각 회귀 도구 제작',
          ],
          result:
            '앱 간 UI를 하나의 기준으로 맞추고, 변경 시 화면이 깨지는지 자동으로 확인할 수 있게 되었습니다.',
        },
      ],
    },
    {
      id: 'mlops',
      title: 'MLOps Platform',
      subtitle: '비전 AI 모델의 데이터 → 학습 → 배포를 한 곳에서',
      period: '2026.08 ~ 현재',
      role: '프론트엔드 · 앱 커밋의 65% 담당',
      summary:
        '이미지 데이터셋 버전 관리, 라벨링과 폴리곤 검수, 오토 라벨링, 학습 모니터링, 평가·비교, 배포까지 다루는 사내 MLOps 웹입니다. 초기 화면을 이어받아 핵심 기능 대부분을 고도화했습니다.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'TanStack Query',
        'TanStack Virtual',
        'Zustand',
        'SSE',
        'Web Worker',
        'Playwright',
      ],
      metrics: [
        { value: '50만 장', label: '대량 업로드 상한' },
        { value: '125ms → 0ms', label: '이미지 보정 시 메인 스레드 블로킹' },
        { value: '3개', label: 'E2E 테스트 브라우저 엔진' },
      ],
      highlights: [
        'SVG 기반 폴리곤 라벨링 편집기: 꼬임 방지, 복사·붙여넣기, 도형 합치기, 라벨 자동 배치',
        '폴더 탐색기를 60장 단위 무한 스크롤 + 가상화로 구현하고, 폴더·검색·정렬별 스크롤 위치 복원',
        '검수 편집 내용을 localStorage에 백업하고 일부만 저장에 실패하면 실패분만 다시 선택',
        '데이터셋 버전 관리를 Draft/Release 구조로 전환',
        'Safari 전용 호버 버그를 수정하고 E2E 테스트로 재발 방지',
      ],
      challenges: [
        {
          title: '최대 50만 장 이미지 대량 업로드',
          problem:
            '수천~수십만 장의 이미지를 API 서버를 거쳐 올리면 느리고, 중간에 실패하면 어디까지 올라갔는지 알기 어려웠습니다.',
          solution: [
            '1,000장 이상은 STS 임시 권한을 받아 MinIO(S3 호환)에 브라우저에서 직접 업로드',
            '서버 처리 상태를 폴링하고, 진행이 멈추면 정체로 감지',
            '실패 사유를 구분해 재시도 가능한 항목만 다시 시도',
          ],
          result:
            '서버 부하 없이 최대 50만 장까지 업로드하고, 실패해도 원인을 보고 이어서 올릴 수 있게 했습니다.',
        },
        {
          title: '끊겨도 멈추지 않는 학습 진행률',
          problem:
            '학습 진행률을 SSE로 받는데, 네트워크가 잠깐 끊기면 진행률 표시가 멈춘 채로 남았습니다.',
          solution: [
            '연결이 끊기면 스트림 토큰을 다시 발급받아 지수 백오프(1~30초)로 재연결',
            '8회 연속 실패하면 REST 폴링으로 자동 전환',
            'SSE가 살아 있는 동안에는 폴링을 줄여 중복 요청 제거',
          ],
          result:
            '네트워크가 불안정해도 진행률이 계속 갱신되고, 불필요한 요청도 줄었습니다.',
        },
        {
          title: '4K 이미지 보정 시 화면 멈춤 해결',
          problem:
            '라벨링 화면에서 4K 이미지에 CLAHE 대비 보정을 적용하면 메인 스레드가 막혀 화면이 멈췄습니다.',
          solution: [
            'CLAHE 연산을 Web Worker로 옮겨 메인 스레드와 분리',
            '무거운 화면 모듈을 번들 분할해 초기 로딩에서 제외',
            '측정 결과를 성능 보고서로 정리해 팀에 공유',
          ],
          result:
            '보정 중 메인 스레드 블로킹을 약 125ms에서 약 0ms로 줄였습니다(실측).',
        },
      ],
    },
    {
      id: 'mes',
      title: 'MES',
      subtitle: '제조 현장 업무를 위한 제조실행시스템',
      period: '2026.10 ~ 현재',
      role: '프론트엔드 단독 개발',
      summary:
        '고객사 생산 현장의 제품·공정·자재·재고·LOT 등 기준정보와 생산 업무를 다루는 MES 웹입니다. 프로젝트 생성부터 SSO 연동, 운영 배포까지 혼자 약 1개월 만에 구축했습니다.',
      stack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'TanStack Query',
        'axios',
        'zod',
        'next-intl',
        'Docker',
        'GitHub Actions',
      ],
      metrics: [
        { value: '1개월', label: '생성 → 운영 배포' },
        { value: '67개', label: '화면(라우트)' },
        { value: '2곳', label: '고객사별 배포' },
      ],
      highlights: [
        '사내 IAM 게이트웨이 SSO 연동 (인증 게이트, 배포 환경 전용 미들웨어, 로그인 후 복귀 처리)',
        '레일형 사이드바 · 하위 메뉴 플라이아웃 · 메뉴 검색, 호버가 없는 태블릿 환경 대응',
        '행정안전부 도로명주소 API로 고객사·협력사 주소 검색',
        '저장 실패 시 오류가 난 칸을 표시하고 첫 오류 위치로 스크롤·포커스',
      ],
      challenges: [
        {
          title: '웹 브라우저에서 산업용 라벨 프린터 직접 제어',
          problem:
            '현장에서 LOT 라벨을 Zebra 프린터로 바로 뽑아야 했는데, 웹에서는 프린터를 직접 다룰 수 없고 기존 라이브러리는 GPL-3.0이라 쓸 수 없었습니다.',
          solution: [
            'Zebra Browser Print의 로컬 HTTP API를 호출하는 클라이언트를 직접 구현',
            '라벨 레이아웃을 ZPL 명령어로 직접 생성하고 실물 크기 미리보기 제공',
            'localhost:9100 우선 연결로 인증서 경고 없이 연결, 라벨러 상태 실시간 확인',
          ],
          result:
            '라이선스 문제 없이 브라우저에서 바로 라벨을 인쇄할 수 있게 되었습니다.',
        },
        {
          title: '여러 화면을 오가는 현장 업무 UX',
          problem:
            '현장·관리자는 목록과 상세, 여러 메뉴를 번갈아 보며 비교해야 해서 화면 전환이 잦았습니다.',
          solution: [
            '상세 화면을 [새 창]으로 띄우는 팝아웃 라우트를 만들어 보조 모니터에서 사용',
            '헤더 가운데에 최근 방문 화면 5개를 탭으로 표시',
            '메뉴 단축키와 메뉴 검색 추가',
          ],
          result:
            '여러 화면을 동시에 띄워 놓고 비교하며 작업할 수 있게 되었습니다.',
        },
        {
          title: '하나의 코드로 고객사 2곳 배포',
          problem:
            '같은 MES를 고객사마다 다른 브랜드와 주소로 운영해야 했습니다.',
          solution: [
            '테넌트 설정(JSON)과 배포 환경 변수 조합으로 브랜드·주소를 분리',
            '디자인 시스템의 brand 토큰으로 색상 전환',
            'dev/prod × 고객사별 배포 파이프라인 구성 (Docker 이미지 → EC2)',
          ],
          result:
            '코드 분기 없이 고객사 2곳에 각자의 브랜드로 배포하고 있습니다.',
        },
      ],
    },
  ],
  others: [
    {
      id: 'migration',
      title: '레거시 앱 모노레포 이관 (ERP · Order · Nexus)',
      period: '2026.10 ~ 2026.11',
      role: '이관 주도',
      description:
        '독립 레포로 운영되던 앱들을 동작은 그대로 두고 화면만 디자인 시스템으로 새로 그리는 원칙으로 이관했습니다. Order는 4일 만에 이관하면서 로그인 저장 방식을 원본과 맞춰 배포 직후 강제 로그아웃이 없도록 했습니다.',
    },
    {
      id: 'org-chart',
      title: 'TSE 조직도 관리 시스템',
      period: '2026.03 ~ 2026.10',
      role: '1인 개발',
      description:
        '인사 엑셀을 올리면 조직도를 자동으로 그려 주는 웹앱입니다. 형식이 제각각인 부서명을 부서코드로 매핑하는 파서를 만들고, 시각화 라이브러리 없이 조직 트리를 직접 렌더링했으며, 날짜별 스냅샷으로 과거 조직도를 복원할 수 있게 했습니다.',
    },
    {
      id: 'attendance',
      title: '출퇴근 누락 알림 대시보드',
      period: '2026.09 ~ 2026.10',
      role: '1인 개발',
      description:
        'ERP 근태 엑셀에서 누락자를 자동 판정해 메일로 알리고, 정정 요청을 원본 서식 그대로 ERP 파일에 반영합니다. 약 2주 만에 오픈했고 단위 테스트 210개로 판정 로직을 검증했습니다.',
    },
    {
      id: 'hris',
      title: 'HRIS 조직도 · 직원 화면',
      period: '2026.07 ~ 2026.09',
      role: '프론트엔드',
      description:
        '인사정보시스템의 조직도 트리(겸직·외부인력 표시, 하위 조직 지연 로딩, 드래그 재정렬)와 직원 화면을 개발하고, 목 데이터를 실제 API로 전환했습니다. 디자인 시스템을 실제 제품에 처음 적용한 레퍼런스 앱입니다.',
    },
    {
      id: 'hmi',
      title: 'HMI 장비 모니터링 콘솔',
      period: '2026.02 ~ 2026.03',
      role: 'PM · 프론트엔드',
      description:
        '반도체 검사 장비 28대의 고장·복구 이력을 기록하고 가동률과 MTBF를 계산하는 콘솔입니다. 요구사항 수집부터 버전 정책 문서화까지 맡았고, DB 연동 전 단계에서 여러 탭이 같은 상태를 보도록 동기화했습니다.',
    },
    {
      id: 'etc',
      title: '그 외',
      period: '2026.02 ~ 현재',
      role: '개발 · 문서화',
      description:
        '회사 공식 홈페이지 뉴스·채용 관리 기능, Notion API 기반 회의록·점검 일정 자동 생성, Notion을 CMS로 쓰는 사내 HR 가이드 사이트를 만들었고, 사내 Next.js 스터디 커리큘럼을 짜서 동료 2명을 멘토링했습니다.',
    },
  ],
};
