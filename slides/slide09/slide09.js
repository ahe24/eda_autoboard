export default {
  id: 'slide-09',
  title: '성공사례',
  cssPath: './slides/slide09/slide09.css',

  render(el) {
    el.classList.add('slide09');
    el.innerHTML = `
      <div class="anim-fade-up anim-delay-1">
        <div class="slide-label">Success Story</div>
        <h2 class="slide-title">실제 도입 성과 — 웹 기반 검증 플랫폼 구축</h2>
        <div class="divider"></div>
      </div>

      <div class="s09-layout anim-fade-up anim-delay-2">
        <!-- Left: text -->
        <div>
          <div class="s09-client-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            현대자동차 
          </div>

          <div class="s09-project-title">차량용 전장 보드 설계·검증 자동화 플랫폼</div>
          <div class="s09-project-sub">
            차량용 고속 통신 보드(CAN FD·Ethernet·DDR) 설계 검증에 웹 플랫폼을 구축하여
            기존 수작업 검증 프로세스를 전면 자동화. 
          </div>

          <div class="s09-kpis">
            <div class="s09-kpi">
              <div class="s09-kpi-val">92%</div>
              <div class="s09-kpi-label">검증 시간 단축</div>
            </div>
            <div class="s09-kpi">
              <div class="s09-kpi-val">Zero</div>
              <div class="s09-kpi-label">양산 후 SI/PI 불량</div>
            </div>
            <div class="s09-kpi">
              <div class="s09-kpi-val">3개월</div>
              <div class="s09-kpi-label">구축~운영 기간</div>
            </div>
            <div class="s09-kpi">
              <div class="s09-kpi-val">24개</div>
              <div class="s09-kpi-label">월간 보드 검증 처리</div>
            </div>
          </div>
        </div>

        <!-- Right: image placeholder -->
        <div class="s09-img-panel anim-fade-up anim-delay-3">
          <div class="s09-img-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <div class="s09-img-placeholder-title">📸 납품 현장 사진</div>
            <div class="s09-img-placeholder-desc">
              실제 현대자동차 제공 사진을<br>이 위치에 삽입.<br><br>
              권장 비율: 4:3 또는 16:9<br>
              권장 크기: 1200 × 900px 이상
            </div>
          </div>

          <div class="s09-tags">
            <span class="s09-tag">차량용 전장</span>
            <span class="s09-tag">CAN FD</span>
            <span class="s09-tag">Automotive Ethernet</span>
            <span class="s09-tag">DDR4</span>
            <span class="s09-tag">HyperLynx DRC</span>
            <span class="s09-tag">SI/PI 자동화</span>
            <span class="s09-tag">현대자동차</span>
          </div>
        </div>
      </div>
    `;
  },

  destroy(_el) { },
};
