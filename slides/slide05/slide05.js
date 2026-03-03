export default {
    id: 'slide-05',
    title: 'HyperLynx DRC/AMS + Xpedition',
    cssPath: './slides/slide05/slide05.css',

    render(el) {
        el.classList.add('slide05');
        el.innerHTML = `
      <div class="anim-fade-up anim-delay-1">
        <div class="slide-label">Solution Detail 1</div>
        <h2 class="slide-title">HyperLynx DRC/AMS · Xpedition Designer/EDM</h2>
        <div class="divider"></div>
      </div>

      <div class="s05-split anim-fade-up anim-delay-2">
        <div class="s05-panel">
          <div class="s05-panel-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>
            HyperLynx DRC / AMS
          </div>
          <div class="s05-feature-list">
            <div class="s05-feature">
              <div class="s05-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div><div class="s05-feat-title">EMC·레이아웃 규칙 자동 검사</div><div class="s05-feat-desc">IPC·업계 표준 1,000+ 규칙 일괄 적용, 수작업 수주~수일 → 수분으로 단축</div></div>
            </div>
            <div class="s05-feature">
              <div class="s05-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div><div class="s05-feat-title">AMS 혼성 신호 시뮬레이션</div><div class="s05-feat-desc">아날로그·디지털 혼성 신호 동작 검증. 노이즈·간섭 예측</div></div>
            </div>
            <div class="s05-feature">
              <div class="s05-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div><div class="s05-feat-title">자동 리포트 생성</div><div class="s05-feat-desc">위반 항목 위치·심각도·권고 조치 포함 HTML/PDF 보고서 자동 산출</div></div>
            </div>
          </div>
        </div>

        <div class="s05-panel">
          <div class="s05-panel-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Xpedition Designer / EDM
          </div>
          <div class="s05-feature-list">
            <div class="s05-feature">
              <div class="s05-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div><div class="s05-feat-title">스케매틱↔레이아웃 완전 연동</div><div class="s05-feat-desc">네트리스트 불일치 자동 감지, 단방향 ECO 싱크로나이즈</div></div>
            </div>
            <div class="s05-feature">
              <div class="s05-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div><div class="s05-feat-title">협력사 데이터 무결성 검증</div><div class="s05-feat-desc">EDM 기반 납품 데이터 자동 비교·검증으로 협력사 오류 조기 차단</div></div>
            </div>
            <div class="s05-feature">
              <div class="s05-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div><div class="s05-feat-title">버전 관리·변경 이력 추적</div><div class="s05-feat-desc">설계 변경 이력 전체 어딧, 감사·인증 대응 용이</div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="s05-compare anim-fade-up anim-delay-3">
        <div class="s05-before">
          <div class="s05-ba-label">⚠ Before (수동 검토)</div>
          <div class="s05-ba-title">기존 방식의 한계</div>
          <div class="s05-ba-items">
            • DRC 수동 확인: 수일~수주<br>
            • 협력사 데이터 수동 비교<br>
            • 리포트 수동 작성<br>
            • 오류 누락 위험 상존
          </div>
        </div>
        <div class="s05-arrow-mid">→</div>
        <div class="s05-after">
          <div class="s05-ba-label">✅ After (BoardSafeX 자동화)</div>
          <div class="s05-ba-title">자동화 이후 변화</div>
          <div class="s05-ba-items">
            • DRC 전체 검사: 수분 이내<br>
            • 데이터 차이 자동 감지·리포트<br>
            • HTML/PDF 리포트 자동 생성<br>
            • 규칙 기반 Zero-miss 검출
          </div>
        </div>
      </div>
    `;
    },

    destroy(_el) { },
};
