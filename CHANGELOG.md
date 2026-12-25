# Changelog (`ta-yeom.github.io`)

`https://ta-yeom.github.io` 포트폴리오 사이트의 모든 버전 및 커밋 수정 이력을 기록하는 공식 변경 로그입니다.

## 버저닝 규칙 (Versioning Policy)
- **베타 단계 (`v0.1.0-beta` – `v0.8.0-beta`)**: 2026-12-14 정식 오픈 이전의 초기 구축·콘텐츠 통합·기능 실험 커밋(총 38건)
- **정식 버전 (`v1.0.0` 이후 — 절대 규칙)**: 모든 업데이트 시 아래 4단계 규칙에 따라 `index.html`(`About This Site`), `CHANGELOG.md`, Git 태그 버전을 자동으로 올립니다.
  - **MAJOR (`v2.0.0`)**: 테마가 아예 바뀌거나 전면적인 리뉴얼이 이루어질 때
  - **MINOR (`v1.2.0`)**: 홈페이지의 전체적인 레이아웃 변화, 메뉴 추가, 또는 신규 기능이 추가될 때
  - **PATCH (`v1.1.1`)**: 새로운 포트폴리오 게시물(카드)이 추가될 때 (예: `v1.1.0` → 새 게시물 추가 시 `v1.1.1`)
  - **POST REVISION (`v1.1.1-a` – `v1.1.1-z`)**: 기존 게시물의 내용·미디어·문구 등이 수정될 때 알파벳 접미사(`-a` → `-b` → … → `-z`) 순차 부여

---

## 정식 버전 (Official Releases)

### [v1.3.0] - 2026-12-25
- **신규 인터랙티브 기능 — Web Audio MIDI BGM 4트랙 확장 및 다음 트랙 전환**:
  - `assets/audio/workstation-midi.js`를 4가지 분위기의 오리지널 64스텝(8마디) Web Audio 신스 트랙으로 전면 확장 (`?v=2` 캐시 갱신)
    - `1/4 Chill Studio` (108 BPM): 기존의 차분한 로파이·일렉트릭 피아노 워크스테이션 분위기
    - `2/4 Sunny Pop` (128 BPM): 밝고 발랄한 업비트 신스 팝 리드 + 경쾌한 리듬
    - `3/4 Pixel Rock` (144 BPM): 오버드라이브 기타(`WaveShaperNode`) + 파워 코드 + 펀치감 있는 락 드럼
    - `4/4 Retro Jump!` (152 BPM): 익살스러운 8비트 레트로 플랫포머(슈퍼마리오 브라더스 풍) 스퀘어 리드 + 워킹 트라이앵글 베이스 + 코인 악센트
  - **다음 트랙 버튼(`▶|`) 연동**: Unity 상단 툴바의 스텝/다음 버튼(`#btnUnityStep`) 및 3ds Max·Unity 하단 상태바의 `▶|` 버튼(`#btnBgmNextMax`, `#btnBgmNextUnity`) 클릭 시 `1/4 → 2/4 → 3/4 → 4/4 → 1/4` 순서로 즉시 다음 곡 전환 및 자동 재생 (음소거 상태에서도 다음 트랙 전환 시 자동 해제)
  - 3ds Max / Unity 스킨 전환 시 현재 재생 중인 트랙이 초기화되지 않고 그대로 유지되도록 개선하고, 하단 상태바에 `♪ 1/4 Chill Studio` 형식으로 현재 트랙 번호와 곡명 표시
- **버전 표기**: 영구 버저닝 규칙(신규 기능 추가 → `MINOR` 업)에 따라 `About This Site` 버전 표기 `v1.3.0` 업데이트 및 Git 태그 `v1.3.0` 부여

### [v1.2.1-b] - 2026-12-25
- **기존 게시물 수정 (`2025 Works — Animation` 영상 오디오 볼륨 조정)**:
  - `assets/videos/18_tocatoca_2025.mp4`의 비디오 스트림을 무손실 복사(`-c:v copy`)하면서 오디오 볼륨을 원본 대비 **60%** 수준(`mean -10.2 dB → -14.7 dB`)으로 조정해 재생 시 청취 피로도 개선
  - `index.html` 영상 캐시 쿼리 갱신 (`?v=3` → `?v=4`)
- **버전 표기**: 영구 버저닝 규칙(기존 게시물 수정 `-b` 접미사)에 따라 `About This Site` 버전 표기 `v1.2.1-b` 업데이트 및 Git 태그 `v1.2.1-b` 부여

### [v1.2.1-a] - 2026-12-20
- **기존 게시물 수정 (`Rigging-Safe FBX Processor` — `v1.3.0` GUI 툴박스 반영 & 가독성 개선)**:
  - `Tools > FBX RigGuard` 통합 GUI 툴박스 축소 프리뷰 이미지(`assets/thumbs/20_fbxrigguard_gui.png`, 클릭 시 확대 라이트박스 지원)를 모달에 추가
  - 어려운 코드 용어(`PrefabUtility.LoadPrefabContents`, `m_Bones 오버라이드` 등)를 제거하고, 기본 상시 OFF · 신호등 표시 · iOS 슬라이드 스위치 · 1회 복구 후 자동 OFF · 선택 FBX 즉시 복구 · 2단계 GUID 고속 탐색을 아티스트·실무자가 바로 이해할 수 있는 쉬운 한/영 설명으로 전면 다듬기
- **버전 표기**: 영구 버저닝 규칙(기존 게시물 수정 `-a` 접미사)에 따라 `About This Site` 버전 표기 `v1.2.1-a` 업데이트 및 Git 태그 `v1.2.1-a` 부여

### [v1.2.1] - 2026-12-20
- **신규 게시물 7일 최상단 자동 고정 & `NEW` 배지 추가**:
  - 게시일(`publishedAt`) 기준 7일 이내 게시물(`Rigging-Safe FBX Processor` 등)을 `Default` 정렬 최상단에 자동 배치하고, 카드 헤더 제목 앞에 `NEW` 배지 및 강조 테두리 표시
  - 7일 경과 시 별도 수정 없이 자동으로 배지 해제 및 원래 기본 배치로 복귀
- **카드 정렬 필터 바 추가 (`Default` / `New` / `Popular` / `Most Viewed`)**:
  - `Click any asset to inspect Issue / Fix` 왼쪽에 `3ds Max 2026`·`Unity + ASE` 양쪽 스킨 톤을 맞춘 세그먼트 정렬 바 배치
- **하단 카드 메타 행 (게시일 · 실시간 조회수 `👁` · 좋아요 `♥`) 추가**:
  - 카드 클릭 시 세션당 1회 조회수 자동 누적(`abacus` 무료 카운터 API + 4초 타임아웃 및 `localStorage` 캐시)
  - 카드 하단 `♥` 좋아요 버튼 클릭 시 브라우저당 1회 글로벌 카운트 반영 및 `Popular` 정렬 연동
- **버전 표기**: `About This Site` 버전 표기 `v1.2.1` 업데이트 및 Git 태그 `v1.2.1` 부여

### [v1.1.0] - 2026-12-20
- **신규 포트폴리오 카드 추가 (`Rigging-Safe FBX Processor` / `Scripts` 카테고리, 총 17개 카드)**:
  - Unity Editor `AssetPostprocessor` 기반 무설정(Zero-Config) FBX 리깅 보호 파이프라인(`ta-scripts/Unity3D_Scripts/fbxrigguard`, `v1.1.0`) 수록
  - 사용 툴: `Unity3D`, `AI` · Tech Stack: `Unity Editor C#`, `AssetPostprocessor`, `SkinnedMeshRenderer`, `Prefab Pipeline`, `Avatar Sync`
  - 썸네일(`assets/thumbs/20_fbxrigguard.jpg`) 및 한/영(`KO`/`EN`) 모달 번역 완비
- **신규 인터랙티브 무채색 전/후 영상 비교 슬라이더 추가 (`mountBeforeAfterVideoModal`)**:
  - `01 · 설치 전/후 비교 슬라이더`: 노란색 강조를 배제한 심플 무채색(화이트/그레이) 분할 바·핸들 및 동기화 재생 컨트롤로 설치 전(메시 파손)과 설치 후(정상 Humanoid 재생)를 실시간 비교 (`20_fbxrigguard_ba_before.mp4` / `20_fbxrigguard_ba_after.mp4`, 왜곡 없는 원본 비율 `1440×930`, 개인정보 페더드 가우시안 블러 적용)
  - `02 · 전체 시연 (전 → 설치 → 후)`: `2026 Works` 하단 자막 스타일의 3단계 통합 시연 영상(`20_fbxrigguard_workflow.mp4`) 수록
- **버전 표기**: `About This Site` 버전 표기 `v1.1.0` 업데이트 및 Git 태그 `v1.1.0` 부여

### [v1.0.2] - 2026-12-14
- **소셜 공유 썸네일(Open Graph / Twitter Card) 추가**: 링크드인·카카오톡·슬랙·디스코드 공유 시 대표 썸네일(`1200×630`)과 설명이 표시되도록 `og:image`, `og:title`, `og:description`, `twitter:card` 메타 태그 및 `assets/thumbs/og_cover.jpg` 추가
- **버전 표기**: `About This Site` 버전 표기 `v1.0.2` 업데이트

### [v1.0.1] - 2026-12-14
- **썸네일 수정**: `2025 Works — Animation (TOCATOCA)` 썸네일(`assets/thumbs/18_tocatoca_2025.jpg`)의 `3D ANIMATION` 뒤에 남아 있던 마침표(`.`) 제거
- **캐시 갱신 & 버전 표기**: `index.html` 썸네일 쿼리(`?v=4`) 및 `About This Site` 버전 표기(`v1.0.1`) 업데이트

### [v1.0.0] - 2026-12-14 (정식 오픈)
> 베타 단계(38개 커밋)의 모든 작업물·미디어·분석·카운터 검증을 완료하고 정식 `v1.0.0`으로 전환했습니다.

- **버전 관리 체계 확립**:
  - `CHANGELOG.md` 신설 및 전체 베타 커밋 이력(`v0.1.0-beta` – `v0.8.0-beta`) 정리
  - `Help → About This Site` 다이얼로그에 현재 정식 버전(`v1.0.0`) 표기 및 GitHub `Changelog` 바로가기 추가
  - Git 공식 릴리즈 태그 `v1.0.0` 부여
- **정식 오픈 기준 구성 현황**:
  - 총 **16개** 포트폴리오 카드 (Animation / VFX / Rigging / Shader / Scripts 5개 카테고리, 다중 카테고리 지원)
  - 전체 16개 카드 + 메인 쇼릴 **한 / EN** 모달 번역 완비
  - Dual Workstation 테마 (`3ds Max 2026` / `Unity + ASE`) + 워크스페이스별 MIDI BGM
  - GA4 (`G-KT5K0XBEL0`), Microsoft Clarity (`zsneirb28n`), 실시간 방문자 카운터(`Since 2026.12.14`) 연동 완료

---

## 베타 버전 이력 (Beta Releases — 정식 오픈 이전 작업)

### [v0.8.0-beta] - 2026-12-14 (분석·방문자 카운터·Tech Stack 최종 정비)
- `8569171` (08:29) — 전체 16개 카드 Tech Stack에서 회사명·프로젝트명·연도·고유 툴명을 제외하고 순수 기술 명칭으로 전면 정비; `_YEOMTOOLS`에 `AI` 툴 아이콘 추가, `RenewPrefab`에서 `3dsmax` 아이콘 제거
- `3e61eed` (08:23) — 상단 `Help` 메뉴 활성화(`About This Site...` 드롭다운·모달) 및 하단 상태바 실시간 `Since 2026.12.14 · Today / Total` 방문자 카운터 연동 (`abacus` API + `Vercount` 폴백)
- `18eeb81` (08:11) — Google Analytics 4 (`G-KT5K0XBEL0`) 및 Microsoft Clarity (`zsneirb28n`) 추적 코드와 포트폴리오 이벤트(`view_project`, `play_showreel`, `select_category`, `switch_workstation`) 연동

### [v0.7.0-beta] - 2026-12-14 (3dsmax HLSL · _YEOMTOOLS · 인페이지 라이트박스)
- `0ad8bae` (07:43) — 두 3dsmax 카드 표기를 `3dsmax`(띄어쓰기 없음)로 통일, 시안 2 풀블리드 썸네일 확정, `3dsmax Fake Poiyomi HLSL`과 `Vertex Color Pallet` 아웃라인 weight 상호 연동 설명 기입
- `45b9eb1` (07:35) — `_YEOMTOOLS` 카드 썸네일을 분할 없는 단일 풀블리드 컬러 히어로 샷으로 교체
- `768b985` (07:32) — `3dsmax _YEOMTOOLS MaxScripts (3종)` 카드 추가 (`Vertex Color Pallet`, `Key Sequence Deleter`, `Remove Custom Attributes`) 및 블로그 시연 GIF 2종 MP4 경량 변환·3-탭 갤러리 구성
- `f5e934e` (07:23) — 썸네일 미준비 카드를 모든 탭 하단으로 자동 정렬(`hasCardThumb`), 모달 이미지를 새 창 없이 현재 화면에서 확대(화면 맞춤 / 100% 원본)하는 인페이지 라이트박스(`#imgLightbox`) 추가
- `7e3ff26` (07:18) — `3dsmax Fake Poiyomi HLSL` 카드 개편 (티스토리 원문 반영, 13.2 MB GIF를 1.6 MB 루프 MP4로 변환, 3-탭 미디어 갤러리 구성)

### [v0.6.0-beta] - 2026-12-14 (Constraint 전/후 비교 · 셰이더 실코드 동기화 · Impact Frame 슬라이더)
- `352a01b` (07:13) — `FBX Constraint Tool` 상단 배지를 `Runtime Rigging Automation`으로, 타이틀을 `FBX Constraint Tool`로 정리
- `d3d6534` (07:09) — `2D Impact Frame Shader - Amplify Shader` 카드명 교체, Amplify Shader Editor(`ase`) 툴 아이콘 추가, 시연 탭 `(음소거)` 문구 삭제
- `f472a50` (07:05) — `2D Impact Frame Shader` 모달에 인터랙티브 전/후 드래그 슬라이더, 실제 머티리얼 인스펙터 프로퍼티 이미지, 무음 시연 영상 추가
- `40d8301` (06:58) — `pp_Impactframe_ASE.shader`의 GrabPass + Overlay(ZTest Always) 변경 사항을 포트폴리오 스펙 카드에 동기화
- `8b42156` (06:52) — 전 카드 툴 아이콘 우선순위(`3dsmax → Unity → ASE → Photoshop → AE → AI`) 고정, Skill Priority(`Runtime Rigging`, `Shader Node`) 변경, 중복 `ASE Water`·`Custom Vertex Stream` 카드 삭제, 나머지 셰이더 카드를 실제 저장소 코드 기준으로 재작성
- `64ab235` (06:35) — `FBX Constraint Tool` 및 `RenewPrefab` 카드를 실제 C# 코드와 Unity 적용 전/후 비교 스샷 기반으로 쉬운 설명으로 재작성

### [v0.5.0-beta] - 2026-12-14 (다중 카테고리 · 카드 정리 · 2025 TOCATOCA 추가)
- `07966d6` (06:05) — `2025 Works` 설명 보강·썸네일 캐시 버스팅, `Unity Realtime Shoulder Rigging` 및 `FBX Constraint Tools` 타이틀 정리
- `1af9b1b` (05:47) — `2025 Works (TOCATOCA)` 썸네일을 풀 옐로우 팝 포스터 스타일(스튜디오 표기 제외)로 교체
- `e380edc` (05:34) — `2025 Works (TOCATOCA)` 영상을 `TocaToca_Final.mov` 기반 웹 최적화 MP4로 교체
- `114ea8e` (04:27) — `2025 Works — Animation` (TOCATOCA 댄스) 카드 신규 추가
- `9bee9a2` (04:09) — `ASE Surface Fix` 삭제, 다중 카테고리(`categories: [...]`) 지원, `2022–2024 Works` / `2020–2021 Works` 타이틀 통일, 카드 태그·블로그 버튼 제거로 카드 레이아웃 간소화

### [v0.4.0-beta] - 2026-12-12 (Shoulder Rigging 4-클립 갤러리)
- `381d7f1` (03:31) — `03_shoulder_rig` 썸네일을 Unity Scene View Animation Rigging 01:05 실제 스샷으로 교체
- `6cfd365` (03:21) — `Unity Realtime Shoulder & Armpit Rigging` 4-클립 인터랙티브 리깅 검증 갤러리 구축

### [v0.3.0-beta] - 2026-12-11 (2026 쇼릴 · 5대 카테고리 · 전 모달 한/영 번역)
- `0ebee53` (05:26) — 외주 경력에 동인 게임 '절망희' 배경 디자인(2006–2008) 추가
- `95bff52` (04:43) — 미연결 `Unreal Sequencer` 스킬 칩 비활성화 및 모달 언어 토글을 `한 / EN`으로 축약
- `15c9d8e` (04:38) — 전체 모달 통합 한/영 전환 토글 및 영문 번역(`MODAL_EN`) 완비
- `18c5646` (04:34) — 티스토리 기반 `Smash Legends` 애니메이션, `이토이랩`·`써니사이드` VFX 카드 추가 및 셰이더 3종을 `Shader` 탭으로 이동
- `325fda2` (04:13) — 히어로 소개글을 셰이더 포함 3줄 구성으로 다듬기
- `4f5148d` (04:10) — `2022–2024 Unity3D Timeline` 영상(`WfTcy1jBMyE`) 연결 및 사이드바 카테고리를 `Animation / VFX / Rigging / Shader / Scripts`로 분리
- `59a4a8a` (03:55) — 전체 직함 표기를 `Technical Artist | 3D Animation & VFX`로 통일, `21 YRS` 배지 제거, `2026 Works` 개요 수정, 지-엑셀 외주 이력 추가
- `ff9f6da` (03:27) — 쇼릴 한/영 개별 토글 버튼·고정 높이 적용, 경력 연도 수정, `2026 Works` 최상단 배치, `Unity3d - Direction tool` 리네임
- `4c17883` (03:17) — 쇼릴 서머리 한/영 토글 및 사용 툴 아이콘 배치
- `4c65c4a` (03:08) — 2026 메인 쇼릴 YouTube(`5ovMl8-rQaE`) 연결

### [v0.2.0-beta] - 2026-12-09 (히어로 통합 · 인터랙티브 툴 데모 · MIDI BGM)
- `3619db7` (03:30) — Unity 셰이더 스펙 카드 4종 추가, `Thumbnail.md` 자동 미디어 로더 및 3ds Max / Unity 대응 MIDI BGM 추가
- `0e5dd31` (02:17) — `Unity Direction Tool` 리뷰 영상 카드(`Unity + AI`) 추가, Skill Priority 및 외주·강의 경력 반영
- `0ae5c69` (01:57) — `Constraint_Tool.cs` 및 `RenewPrefab.cs` 모달용 인터랙티브 시뮬레이션 데모 구현
- `a7631e6` (01:23) — 3ds Max 아이콘을 공식 블루 폴디드-3 스타일로 교체
- `c81d89b` (01:13) — 히어로 영역 가로 단일 카드 통합, DCC 4종 툴 아이콘 추가, 비활성 메뉴 어둡게 처리, 21년차 경력 및 소개글 개편

### [v0.1.0-beta] - 2026-12-07 – 2026-12-08 (초기 프로토타입)
- `0941a8c` (2026-12-08 18:06) — 메인 `index.html` 포트폴리오 1차 통합
- `e6cd779` (2026-12-07 17:17) — 초기 HTML 구조 및 Dual Workstation CSS 스타일 구축
