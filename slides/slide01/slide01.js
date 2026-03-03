export default {
  id: 'slide-01',
  title: 'Hero',
  cssPath: './slides/slide01/slide01.css',

  render(el) {
    el.classList.add('slide01');
    el.innerHTML = `
      <!-- Background circuit SVG -->
      <div class="s01-bg-pattern" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" stroke-width="0.6"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
          <!-- PCB trace lines -->
          <g stroke="white" stroke-width="1.2" fill="none">
            <polyline points="80,0 80,120 200,120 200,220 350,220"/>
            <circle cx="200" cy="120" r="5" fill="white" opacity="0.6"/>
            <polyline points="350,80 350,350 500,350 500,200"/>
            <circle cx="350" cy="350" r="5" fill="white" opacity="0.6"/>
            <polyline points="600,0 600,180 750,180 750,300 900,300"/>
            <circle cx="750" cy="180" r="5" fill="white" opacity="0.6"/>
            <polyline points="0,280 150,280 150,440 300,440"/>
            <circle cx="150" cy="280" r="5" fill="white" opacity="0.6"/>
          </g>
        </svg>
      </div>

      <!-- Decorative circles -->
      <div class="s01-deco-circle" aria-hidden="true"></div>
      <div class="s01-deco-ring" aria-hidden="true"></div>

      <!-- Content -->
      <div class="s01-badge anim-fade-up anim-delay-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        EDA 보드 설계·검증 자동화 솔루션
      </div>

      <h1 class="s01-brand anim-fade-up anim-delay-2">Board<span>Safe</span>X</h1>

      <p class="s01-tagline-kr anim-fade-up anim-delay-2">복잡한 IC 보드, 자동화로 안전하게.</p>
      <p class="s01-tagline-en anim-fade-up anim-delay-2">Automated PCB Design Verification &amp; Analysis Platform</p>

      <div class="s01-pills anim-fade-up anim-delay-3">
        <div class="s01-pill">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          검증 시간 대폭 단축
        </div>
        <div class="s01-pill">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          설계 오류 조기 검출
        </div>
        <div class="s01-pill">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          웹 기반 원클릭 자동 검증
        </div>
        <div class="s01-pill">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>
          Siemens EDA 공인 파트너
        </div>
      </div>
      <div class="s01-powered anim-fade-up anim-delay-5">
        Powered by <strong>Siemens EDA</strong> — HyperLynx &amp; Xpedition
      </div>
    `;
  },

  destroy(_el) { },
};
