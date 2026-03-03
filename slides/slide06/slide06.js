export default {
  id: 'slide-06',
  title: 'HyperLynx SI/PI + FWS',
  cssPath: './slides/slide06/slide06.css',

  render(el) {
    el.classList.add('slide06');
    el.innerHTML = `
      <div class="anim-fade-up anim-delay-1">
        <div class="slide-label">Solution Detail 2</div>
        <h2 class="slide-title">HyperLynx SI/PI 분석 · FWS 자동화</h2>
        <div class="divider"></div>
      </div>

      <div class="s06-grid anim-fade-up anim-delay-2">
        <!-- SI/PI Panel -->
        <div class="s06-panel">
          <div class="s06-panel-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            HyperLynx SI / PI 시뮬레이션
          </div>
          <!-- Simulated waveform display -->
          <div class="s06-waveform">
            <svg viewBox="0 0 400 72" xmlns="http://www.w3.org/2000/svg">
              <!-- Grid lines -->
              <line x1="0" y1="18" x2="400" y2="18" stroke="#1E3A5F" stroke-width="0.5"/>
              <line x1="0" y1="36" x2="400" y2="36" stroke="#1E3A5F" stroke-width="0.5"/>
              <line x1="0" y1="54" x2="400" y2="54" stroke="#1E3A5F" stroke-width="0.5"/>
              <!-- SI waveform (green - good) -->
              <polyline points="0,54 30,54 32,12 60,12 62,54 90,54 92,12 120,12 122,54 150,54 152,12 180,12 182,54 210,54 212,12 240,12 242,54 270,54 272,12 300,12 302,54 330,54 332,12 360,12 362,54 400,54"
                fill="none" stroke="#10B981" stroke-width="1.8"/>
              <!-- PI ripple (yellow) -->
              <path d="M0,36 Q20,24 40,36 Q60,48 80,36 Q100,24 120,36 Q140,48 160,36 Q180,24 200,36 Q220,48 240,36 Q260,24 280,36 Q300,48 320,36 Q340,24 360,36 Q380,48 400,36"
                fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="4,2"/>
              <!-- Labels -->
              <text x="6" y="30" fill="#10B981" font-size="9" font-family="Inter">SI Signal</text>
              <text x="6" y="50" fill="#F59E0B" font-size="9" font-family="Inter">PI Ripple</text>
            </svg>
          </div>
          <!-- Metrics -->
          <div class="s06-metric-row">
            <div class="s06-metric">
              <div class="s06-metric-val">85ps</div>
              <div class="s06-metric-label">Eye Opening</div>
            </div>
            <div class="s06-metric">
              <div class="s06-metric-val">12mV</div>
              <div class="s06-metric-label">IR Drop</div>
            </div>
            <div class="s06-metric">
              <div class="s06-metric-val">-42dB</div>
              <div class="s06-metric-label">Crosstalk</div>
            </div>
          </div>
          <div class="s06-feats">
            <div class="s06-feat-item"><div class="s06-feat-dot"></div>DDR4/5·LPDDR 인터페이스 Eye diagram 분석</div>
            <div class="s06-feat-item"><div class="s06-feat-dot"></div>전원망 임피던스 프로파일·PDN 최적화</div>
            <div class="s06-feat-item"><div class="s06-feat-dot"></div>SerDes 채널 Margin 분석 (Pre/De-emphasis)</div>
          </div>
        </div>

        <!-- FWS Panel -->
        <div class="s06-panel">
          <div class="s06-panel-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            FWS (Full-Wave Solver) 자동화
          </div>
          <div class="s06-fws-steps">
            <div class="s06-step">
              <div class="s06-step-num">1</div>
              <div>
                <div class="s06-step-title">설계 데이터 입력</div>
                <div class="s06-step-desc">Xpedition 레이아웃 → FWS 자동 Import. Stack-up·재료 Parameter 자동 적용</div>
              </div>
            </div>
            <div class="s06-step">
              <div class="s06-step-num">2</div>
              <div>
                <div class="s06-step-title">Full-Wave EM 해석 실행</div>
                <div class="s06-step-desc">3D 전자기장 시뮬레이션 자동 실행. 복잡한 Via·Pad 구조 정밀 모델링</div>
              </div>
            </div>
            <div class="s06-step">
              <div class="s06-step-num">3</div>
              <div>
                <div class="s06-step-title">S-파라미터 추출</div>
                <div class="s06-step-desc">채널별 S-parameter 자동 추출 → HyperLynx SI 채널 Margin 분석과 자동 연동</div>
              </div>
            </div>
            <div class="s06-step">
              <div class="s06-step-num">4</div>
              <div>
                <div class="s06-step-title">결과 리포트 자동 생성</div>
                <div class="s06-step-desc">불량 채널 하이라이트·개선 권고사항 포함 HTML/PDF 보고서 즉시 산출</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="s06-result-banner anim-fade-up anim-delay-3">
        <div class="s06-result-item">
          <div class="s06-result-num">90%↓</div>
          <div class="s06-result-label">SI/PI 검증 시간 단축</div>
        </div>
        <div class="s06-result-item">
          <div class="s06-result-num">100%</div>
          <div class="s06-result-label">자동 리포트 생성률</div>
        </div>
        <div class="s06-result-item">
          <div class="s06-result-num">조기 발견</div>
          <div class="s06-result-label">설계 초기 문제 검출</div>
        </div>
        <div class="s06-result-item">
          <div class="s06-result-num">Zero</div>
          <div class="s06-result-label">수동 분석 작업</div>
        </div>
      </div>
    `;
  },

  destroy(_el) { },
};
