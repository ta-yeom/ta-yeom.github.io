# 포트폴리오 썸네일 · 스샷 · 영상 관리 가이드 (`Thumbnail.md`)

`https://ta-yeom.github.io`의 각 프로젝트 카드와 메인 쇼릴에 필요한 미디어 목록 및 **자동 반영 업로드 방법**을 정리한 문서입니다.

---

## 1. 파일만 올리면 자동 반영되는 방법 (HTML 수정 불필요!)

이 저장소(`ta-yeom/ta-yeom.github.io`)는 아래 2개 폴더에 **정해진 파일명**으로 파일을 커밋·푸시하면, `index.html`을 직접 수정하지 않아도 사이트가 자동으로 인식해 화면에 표시합니다.

| 미디어 종류 | 업로드 폴더 | 지원 확장자 | 화면 반영 위치 |
| --- | --- | --- | --- |
| **썸네일 / 스샷 / GIF** | `assets/thumbs/` | `.gif`, `.webp`, `.png`, `.jpg`, `.jpeg` | 카드 썸네일 (+ 영상 없을 시 모달 화면) |
| **데모 / 리뷰 영상** | `assets/videos/` | `.mp4`, `.webm` | 모달 자동 재생 플레이어 (+ 썸네일 없을 시 영상 첫 프레임) |

> **표시 우선순위**
> - **카드 썸네일**: `assets/thumbs/<파일명>`(GIF → WebP → PNG → JPG 순)이 있으면 최우선 표시, 없으면 `assets/videos/<파일명>.mp4`의 2초 지점 프레임이 썸네일로 표시됩니다.
> - **모달(Inspect)**: `assets/videos/<파일명>.mp4`가 있으면 영상 플레이어가 열리고, 없으면 `assets/thumbs/<파일명>` 이미지/GIF가 열립니다.
> - **셰이더 4개 카드(`08-11`)**: 영상이나 스샷을 올리면 모달의 **셰이더 스펙 시트 바로 위**에 자동으로 함께 표시됩니다.
> - **대용량 영상(50MB 초과)**: GitHub 용량 제한을 피하려면 YouTube(일부 공개 가능)에 올린 뒤 `index.html`의 해당 항목 `youtubeId: "영상ID"`만 입력하는 것을 권장합니다.

---

## 2. 전체 미디어 준비 현황 (총 17개)

- ✅ **연결 완료 (13개)**: `00_main_showreel` (YouTube), `01_timeline_split` (YouTube), `02_2d_beatemup` (YouTube), `03_shoulder_rig` (4-클립 갤러리), `04_constraint_tool` (전/후 비교 스샷 + 데모), `11_shader_impact_frame` (전/후 슬라이더 + 음소거 시연 영상), `12_direction_tool`, `14_max_poiyomi_yeomtools` (3ds Max 뷰포트 시연 영상 + 2종 캡처 갤러리), `15_smash_legends_anim` (YouTube), `16_vfx_etoylab_2022_2024` (YouTube), `17_vfx_sunnyside_2017_2018` (YouTube), `18_tocatoca_2025` (MP4), `19_yeomtools_pack` (3ds Max 시연 영상 2종 + 스샷 갤러리)
- ⚡ **인터랙티브 데모 적용 (1개)**: `13_renew_prefab` *(영상/스샷 없이도 동작, 실제 Unity 영상 추가 선택 가능)*
- 📋 **셰이더 스펙 시트 적용 (3개)**: `08_shader_dissolve_pack`, `09_shader_etoylab_pack`, `10_shader_action_pack` *(실제 Unity 캡처 추가 권장)*
- ⬜ **미디어 준비 필요 (0개)**: 없음

---

## 3. 항목별 필요 파일명 체크리스트

### [Hero] 메인 쇼릴
| 상태 | 항목명 | 썸네일 / 스샷 / GIF 경로 | 영상 경로 | 준비 추천 내용 |
| :---: | --- | --- | --- | --- |
| ✅ | **Main Showreel** | *(YouTube `maxresdefault` 자동 표시 / 별도 교체 시 `assets/thumbs/00_main_showreel.jpg`)* | ✅ YouTube `5ovMl8-rQaE` *(반영 완료)* | 2026 TA 포트폴리오 쇼릴 연결 완료 |

### [Animation] (4개)
| 상태 | 항목명 | 썸네일 / 스샷 / GIF 경로 | 영상 경로 | 준비 추천 내용 |
| :---: | --- | --- | --- | --- |
| ✅ | **2026 Works — 2D/3D Action Hybrid Pipeline** | *(YouTube `maxresdefault` 자동 표시 / 별도 교체 시 `assets/thumbs/02_2d_beatemup.jpg`)* | ✅ YouTube `5ovMl8-rQaE` *(반영 완료)* | 3D→2D 하이브리드 액션 파이프라인 쇼릴 연결 완료 |
| ✅ | **2025 Works — Animation (TOCATOCA)** | ✅ `assets/thumbs/18_tocatoca_2025.jpg` *(반영 완료)* | ✅ `assets/videos/18_tocatoca_2025.mp4` *(반영 완료)* | OVERTHEHAND TOCATOCA 댄스 애니메이션 |
| ✅ | **2022-2024 Unity3d timeline work** | *(YouTube `maxresdefault` 자동 표시 / 별도 교체 시 `assets/thumbs/01_timeline_split.png`)* | ✅ YouTube `WfTcy1jBMyE` *(반영 완료)* | Unity Timeline 화면분할·만화적 연출 영상 연결 완료 |
| ✅ | **2020–2021 Works — Smash Legends Animation** | *(YouTube `maxresdefault` 자동 표시 / 별도 교체 시 `assets/thumbs/15_smash_legends_anim.png`)* | ✅ YouTube `SyWvdqA1cZo` *(반영 완료)* | 5MINLAB Smash Legends 애니메이션 & 가챠 연출 |

### [VFX] (2개)
| 상태 | 항목명 | 썸네일 / 스샷 / GIF 경로 | 영상 경로 | 준비 추천 내용 |
| :---: | --- | --- | --- | --- |
| ✅ | **2022–2024 Effect Works (이토이랩)** | *(YouTube `maxresdefault` 자동 표시)* | ✅ YouTube `vuvK8IEFags` *(반영 완료)* | 이토이랩 전투·스킬·궁극기 이펙트 모음 |
| ✅ | **Effect Works (2017–2018 · 써니사이드게임즈)** | *(YouTube `maxresdefault` 자동 표시)* | ✅ YouTube `e5VazF0aEQ8` *(반영 완료)* | 써니사이드게임즈 이펙트 전 공정 작업 모음 |

### [Rigging & Constraint] (2개)
| 상태 | 항목명 | 썸네일 / 스샷 / GIF 경로 | 영상 경로 | 준비 추천 내용 |
| :---: | --- | --- | --- | --- |
| ✅ | **Unity Realtime Shoulder & Armpit Rigging** | ✅ `assets/thumbs/03_shoulder_rig.jpg` *(반영 완료)* | ✅ `assets/videos/03_shoulder_rig_*.mp4` *(4종 클립 갤러리 반영 완료)* | Unity 실시간 변형·와이어프레임·보조본 4-탭 갤러리 완료 |
| ✅ | **FBX Constraint Tool & Renew prefab Tool** | ✅ `assets/thumbs/04_constraint_tool.jpg` + `_compare.png` *(반영 완료)* | *(선택: 실제 Unity 녹화 영상 추가 가능)* | 실제 Unity 전/후 본 계층 비교 스샷 + 인터랙티브 데모 적용 완료 |

### [Shader] (4개)
| 상태 | 항목명 | 썸네일 / 스샷 / GIF 경로 | 영상 경로 | 준비 추천 내용 |
| :---: | --- | --- | --- | --- |
| 📋 | **Particle Dissolve VFX Series (4종)** | `assets/thumbs/08_shader_dissolve_pack.gif` *(또는 `.png`)* | `assets/videos/08_shader_dissolve_pack.mp4` | 검기(Slash Add/Apb)·Fresnel·RGB 디졸브 4종 시연 (5-15초) |
| 📋 | **이토이랩 실무 셰이더 — Ocean Water & Fresnel Glitch (3종)** | `assets/thumbs/09_shader_etoylab_pack.gif` *(또는 `.png`)* | `assets/videos/09_shader_etoylab_pack.mp4` | Ocean Water·Ripple 파문 + Fresnel Glitch 시연 |
| 📋 | **2D/3D 액션 프로젝트 실무 셰이더 — 2-Sided Dissolve & Sprite Overlay (2종)** | `assets/thumbs/10_shader_action_pack.gif` *(또는 `.png`)* | `assets/videos/10_shader_action_pack.mp4` | 양면 컬러 불투명 디졸브 + 스프라이트 피격 플래시 시연 |
| ✅ | **2D Impact Frame Shader (1종)** | ✅ `assets/thumbs/11_shader_impact_frame.jpg` + Before/After/Props *(반영 완료)* | ✅ `assets/videos/11_shader_impact_frame.mp4` *(음소거 반영 완료)* | 인터랙티브 전/후 슬라이더 + 인스펙터 프로퍼티 + 음소거 시연 영상 완료 |

### [TA Scripts & Tools] (4개)
| 상태 | 항목명 | 썸네일 / 스샷 / GIF 경로 | 영상 경로 | 준비 추천 내용 |
| :---: | --- | --- | --- | --- |
| ✅ | **Unity Direction Tool (연출 프리뷰 툴)** | *(영상 2초 프레임 자동 표시 중 / 별도 교체 시 `assets/thumbs/12_direction_tool.png`)* | ✅ `assets/videos/Unity3d_script_DirectionTool.mp4` *(반영 완료)* | 실제 Unity 리뷰 영상 연결 완료 |
| ⚡ | **Unity RenewPrefab Pipeline Tool** | `assets/thumbs/13_renew_prefab.png` *(선택)* | `assets/videos/13_renew_prefab.mp4` *(선택)* | 현재 인터랙티브 데모 적용됨 (실제 Unity 실행 녹화 선택 추가) |
| ✅ | **3ds Max Fake Poiyomi HLSL** | ✅ `assets/thumbs/14_max_poiyomi_yeomtools.jpg` + `_viewport`/`_outline.jpg` *(반영 완료)* | ✅ `assets/videos/14_max_poiyomi_hlsl_demo.mp4` *(반영 완료)* | 3ds Max 뷰포트 RGBA 마스크 염색 시연 + DirectX 셰이더 UI + 아웃라인/SSS 클로즈업 3-탭 갤러리 완료 |
| ✅ | **3ds Max _YEOMTOOLS MaxScripts (3종)** | ✅ `assets/thumbs/19_yeomtools_pack.jpg` + `_vc_char.jpg` *(반영 완료)* | ✅ `assets/videos/19_yeomtools_vertexcolor.mp4` + `_removekey.mp4` *(반영 완료)* | Vertex Color Pallet · Key Sequence Deleter 시연 영상 2종 + 적용 스샷 3-탭 갤러리 완료 |

---

## 4. 커밋 절차 (가장 간단한 순서)

1. 위 표의 파일명 그대로 `assets/thumbs/` 또는 `assets/videos/` 폴더에 복사합니다.
   - 예: `assets/thumbs/08_shader_dissolve_pack.gif` 또는 `assets/videos/08_shader_dissolve_pack.mp4`
2. 아래 명령어로 커밋 및 푸시합니다.
   ```bash
   git add assets/
   git commit -m "Add portfolio thumbnails/videos"
   git push origin main
   ```
3. GitHub Pages 배포(약 1분) 후 https://ta-yeom.github.io 에서 새로고침하면 자동 반영됩니다.
   - *(브라우저 세션 캐시가 최대 3분 유지되므로 즉시 확인하려면 새 탭 또는 시크릿 창에서 열어 주세요.)*

---

## 5. 권장 파일 규격
- **비율**: `16:9` (권장 해상도 `1280×720` 또는 `1920×1080`)
- **이미지(PNG/JPG/WebP)**: 카드 로딩 속도를 위해 장당 `500KB - 1MB` 이하 권장
- **GIF**: 짧은 루프(`3-6초`), `5-10MB` 이하 권장 *(길어지면 MP4가 훨씬 선명하고 가볍습니다)*
- **영상(MP4)**: **H.264(`avc1`) 코덱**, 파일당 `30MB` 이하 권장 (`50MB` 초과 시 YouTube 업로드 권장)
