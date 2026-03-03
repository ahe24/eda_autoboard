export default {
  id: 'slide-04',
  title: 'Siemens EDA 솔루션 개요',
  cssPath: './slides/slide04/slide04.css',

  render(el) {
    el.classList.add('slide04');
    el.innerHTML = `
      <div class="anim-fade-up anim-delay-1">
        <div class="slide-label">Solution Overview</div>
        <h2 class="slide-title">해결책: Siemens EDA 툴 생태계</h2>
        <div class="divider"></div>
        <p class="slide-subtitle">HyperLynx와 Xpedition 계열 툴을 통합 연동하여<br>설계 초기부터 검증·협업까지 전 주기를 커버합니다.</p>
      </div>

      <div class="s04-flow anim-fade-up anim-delay-2">
        <div class="s04-tool">
          <div class="s04-tool-header">
            <div class="s04-tool-icon blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>
            </div>
            <div>
              <div class="s04-tool-name">HyperLynx DRC</div>
              <div class="s04-tool-full">Design Rule Check</div>
            </div>
          </div>
          <a href="assets/images/HyperLynx-DRC_01.png" target="_blank" class="s04-tool-image-wrap">
            <img src="assets/images/HyperLynx-DRC_01.png" alt="HyperLynx DRC Demo" class="s04-tool-image">
          </a>
          <div class="s04-tool-desc">수천 개의 설계 규칙을 자동 검사. EMC·신호·전원 레이아웃 규칙을 한번에 검증.</div>
          <div class="s04-tag-list">
            <span class="s04-tag">EMC DRC</span>
            <span class="s04-tag">자동 검사</span>
            <span class="s04-tag">보고서</span>
          </div>
        </div>

        <div class="s04-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </div>

        <div class="s04-tool">
          <div class="s04-tool-header">
            <div class="s04-tool-icon teal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            </div>
            <div>
              <div class="s04-tool-name">HyperLynx AMS/SI/PI</div>
              <div class="s04-tool-full">Signal &amp; Power Integrity</div>
            </div>
          </div>
          <a href="assets/images/HyperLynx-SI_01-1024x560.png" target="_blank" class="s04-tool-image-wrap">
            <img src="assets/images/HyperLynx-SI_01-1024x560.png" alt="HyperLynx SI/PI Summary" class="s04-tool-image">
          </a>
          <div class="s04-tool-desc">DDR·SerDes·전원망의 신호 및 전원 무결성 시뮬레이션. 파형·Eye Diagram·임피던스 분석.</div>
          <div class="s04-tag-list">
            <span class="s04-tag">SI 시뮬레이션</span>
            <span class="s04-tag">PI 분석</span>
            <span class="s04-tag">FWS</span>
          </div>
        </div>

        <div class="s04-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </div>

        <div class="s04-tool">
          <div class="s04-tool-header">
            <div class="s04-tool-icon violet">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </div>
            <div>
              <div class="s04-tool-name">Xpedition Designer</div>
              <div class="s04-tool-full">Schematic &amp; Design Entry</div>
            </div>
          </div>
          <a href="assets/images/xpedition-standard-promo-1280x720.avif" target="_blank" class="s04-tool-image-wrap">
            <img src="assets/images/xpedition-standard-promo-1280x720.avif" alt="Xpedition Standard" class="s04-tool-image">
          </a>
          <div class="s04-tool-desc">스케매틱~레이아웃 통합 설계 환경. 멀티보드·협업 설계 지원.</div>
          <div class="s04-tag-list">
            <span class="s04-tag">스케매틱</span>
            <span class="s04-tag">레이아웃</span>
            <span class="s04-tag">협업</span>
          </div>
        </div>

        <div class="s04-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </div>

        <div class="s04-tool">
          <div class="s04-tool-header">
            <div class="s04-tool-icon green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <div>
              <div class="s04-tool-name">Xpedition EDM</div>
              <div class="s04-tool-full">Engineering Data Mgmt</div>
            </div>
          </div>
          <a href="assets/images/Library PCB data management 1080p V2.avif" target="_blank" class="s04-tool-image-wrap">
            <img src="assets/images/Library PCB data management 1080p V2.avif" alt="Xpedition EDM" class="s04-tool-image">
          </a>
          <div class="s04-tool-desc">설계 데이터·버전·변경 이력 통합 관리. 협력사 납품 데이터 검증까지 지원.</div>
          <div class="s04-tag-list">
            <span class="s04-tag">데이터관리</span>
            <span class="s04-tag">버전관리</span>
            <span class="s04-tag">협력사</span>
          </div>
        </div>
      </div>

      <div class="s04-integration anim-fade-up anim-delay-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        BoardSafeX는 위 4개 툴을 자동화 파이프라인으로 통합 — 전문 지식 없이도 원클릭 검증 가능
      </div>
      
      <!-- Image Modal -->
      <div id="s04-image-modal" class="s04-modal">
        <div class="s04-modal-close">&times;</div>
        <img id="s04-modal-img" class="s04-modal-img" src="" alt="Full View">
      </div>
    `;

    // Modal logic
    const modal = el.querySelector('#s04-image-modal');
    const modalImg = el.querySelector('#s04-modal-img');
    const closeBtn = el.querySelector('.s04-modal-close');

    const links = el.querySelectorAll('.s04-tool-image-wrap');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent opening in new tab
        modalImg.src = link.getAttribute('href');
        modal.classList.add('show');
      });
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('show');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('show');
      }
    });
  },

  destroy(_el) { },
};
