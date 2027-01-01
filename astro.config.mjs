import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
//
// site는 소개 페이지의 원본 주소다. 같은 빌드가 GitHub Pages(https://wlswo.me/modapi/)에도 올라가고,
// 그쪽 페이지는 canonical로 이 주소를 가리킨다. 약관과 처리방침의 원본은 계속 wlswo.me다(Layout.astro).
export default defineConfig({
  site: 'https://wlswo.cloud',
  base: '/modapi',
  trailingSlash: 'ignore',
  // lastmod = 빌드(배포) 시각. push 때마다 갱신돼 크롤러에 변경 신호를 준다.
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !/\/(privacy|terms)\/?$/.test(page) })],
});