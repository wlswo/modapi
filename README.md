# modapi-page

모다피 공식 사이트 — 랜딩 페이지 + 법적 고지(이용약관, 개인정보 처리방침).
앱 이름은 2026년 12월에 퍼필에서 모다피로, 사이트 주소는 2027년 1월에 `/perfil` 에서 `/modapi` 로 바뀌었다. 옛 주소는 블로그 레포(wlswo.github.io)의 `perfil/` 이 새 주소로 넘긴다.

[Astro](https://astro.build) + [GitHub Pages](https://pages.github.com).

소개 페이지의 원본은 https://wlswo.cloud/modapi/ 다. main에 push하면 GitHub Pages(https://wlswo.me/modapi/)에는 자동으로 올라가고, wlswo.cloud에는 marketing/tools-site에서 `deploy/apps.sh modapi`를 돌려야 반영된다. 약관과 처리방침은 스토어와 앱에 적힌 wlswo.me 주소가 원본이다.

## 페이지 구조

```
/                  # 랜딩
/terms             # 서비스 이용약관
/privacy           # 개인정보 처리방침
```

## 로컬 개발

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # ./dist/ 에 정적 빌드
npm run preview      # 빌드 결과 로컬 미리보기
```

## 배포 (GitHub Pages)

자동 배포: `main` 브랜치에 push 하면 GitHub Actions(`.github/workflows/deploy.yml`)가
빌드 후 GitHub Pages에 자동 배포합니다.

### 최초 1회 셋업

1. GitHub 에서 이 레포 생성 후 push
2. **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 변경
3. `astro.config.mjs` 의 `site` 와 `base` 값을 본인 계정/레포에 맞게 수정
   - `site`: `https://<username>.github.io`
   - `base`: `/<repo-name>` (이 레포라면 `/modapi`)
4. push → Actions 탭에서 빌드 진행 확인 → 끝나면 Pages URL 활성화

### 커스텀 도메인 연결 시

`astro.config.mjs` 에서:

```js
site: 'https://your-domain.com',
base: '/',
```

그리고 `public/CNAME` 파일에 도메인을 한 줄로 적어두세요.

## 콘텐츠 수정

- 랜딩: `src/pages/index.astro`
- 약관: `src/pages/terms.md`
- 처방침: `src/pages/privacy.md`
- 공통 레이아웃 / 스타일: `src/layouts/Layout.astro`

마크다운 파일을 수정해서 push 하면 자동 배포됩니다.

## 디자인과 그림

앱(modapi-front)의 손그림 디자인을 따른다: 연회색 종이, 먹색 얇은 선, 납작한 색. 그림자와 유리 효과는 쓰지 않는다.

- `public/characters/<char_key>.png` 는 서버의 글 공유 페이지(wlswo.cloud/p/…)가 이웃 프로필 사진으로 직접 불러 쓰므로 지우거나 이름을 바꾸지 말 것
- 앱 화면: `public/screens/` 에 webp 792x1631 과 png 1170x2408. 어떤 화면을 쓰는지는 `src/pages/index.astro` 의 `showcases`, 구조화 데이터는 `Layout.astro` 의 `screenshot`
- 캐릭터와 손글씨 로고: `src/components/Mascot.astro`, `Wordmark.astro` (앱 `src/ui/Mascot.tsx` 와 같은 경로)
- 글꼴: `public/fonts/` 는 KS X 1001 한글과 라틴, 기호만 남긴 파일이라 드문 글자는 기본 글꼴로 보인다

## 향후 추가 가능

- `/blog` — 릴리스 노트, 업데이트 소식
- `/support` — 자주 묻는 질문
- 이미지/스크린샷은 `public/` 폴더에 두고 `<img src={`${base}/screenshot.png`} />` 로 참조
