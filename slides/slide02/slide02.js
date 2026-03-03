export default {
  id: 'slide-02',
  title: '문제 개요',
  cssPath: './slides/slide02/slide02.css',

  render(el) {
    el.classList.add('slide02');
    el.innerHTML = `
      <div class="s02-header anim-fade-up anim-delay-1">
        <div class="slide-label">Problem</div>
        <h2 class="slide-title">수동 검토에 의존하는 설계 검증의 한계</h2>
        <div class="divider"></div>
        <p class="slide-subtitle">DSP·CPU·FPGA·DDR 등 고속 IC가 혼재하는 현대 PCB는<br>수백 개의 신호 무결성·전원 무결성 규칙을 수동으로 검토하기 불가능합니다.</p>
      </div>

      <div class="s02-flow-diagram anim-fade-up anim-delay-2">
        
        <!-- Left Column: The Process Bottleneck -->
        <div class="s02-flow-col">
          <div class="s02-box-modern">
            <div class="s02-box-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div>
            <div class="s02-box-content">
              <h4>고속·고밀도 PCB 설계</h4>
              <p>DSP·FPGA·DDR, 수천 개의 네트와 고속 신호 혼재</p>
            </div>
          </div>
          
          <div class="s02-arrow-vert">
            <span>기존 수동 검토 방식</span>
            <svg viewBox="0 0 24 40"><path d="M12 0 v35 M6 29 l6 6 l6 -6" fill="none" stroke="#94A3B8" stroke-width="2"/></svg>
          </div>

          <div class="s02-box-bottleneck">
            <h4><span class="warn-icon">⚠️</span> 수동 검증의 치명적 한계 (병목)</h4>
            <ul>
              <li><strong>육안 검토 불가</strong> : 수많은 SI/PI/DRC 규칙 누락 발생</li>
              <li><strong>EDA 툴 장벽</strong> : 높은 난이도로 설계자 직접 검증 한계</li>
              <li><strong>시간 소요 급증</strong> : 검토에만 수 주일 소요</li>
            </ul>
          </div>
        </div>

        <!-- Middle Arrow -->
        <div class="s02-arrow-horiz">
          <svg viewBox="0 0 60 24"><path d="M0 12 h55 M45 6 l6 6 l-6 6" fill="none" stroke="#EF4444" stroke-width="3"/></svg>
        </div>

        <!-- Right Column: The Consequence -->
        <div class="s02-flow-col">
          <div class="s02-box-issue">
            <div class="s02-box-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
            <div class="s02-box-content">
              <h4>물리적 결함 발생 및 인증 실패</h4>
              <p>IR Drop, Crosstalk, EMI 규격 위반 등으로 오동작 발생</p>
            </div>
          </div>

          <div class="s02-arrow-vert red">
            <svg viewBox="0 0 24 20"><path d="M12 0 v15 M6 9 l6 6 l6 -6" fill="none" stroke="#EF4444" stroke-width="2"/></svg>
          </div>

          <div class="s02-box-impact">
            <h4>수동 검토가 야기하는 주요 비즈니스 리스크</h4>
            <div class="s02-impact-row">
              <div class="s02-impact-item">
                <div class="val">68%</div>
                <div class="lbl">재작업 발생 비율</div>
                <div class="sub">(SI/PI 오류 원인)</div>
              </div>
              <div class="sep"></div>
              <div class="s02-impact-item">
                <div class="val">3~6개월</div>
                <div class="lbl">출시 일정 지연</div>
                <div class="sub">(반복된 설계 수정)</div>
              </div>
              <div class="sep"></div>
              <div class="s02-impact-item">
                <div class="val">10배</div>
                <div class="lbl">후반부 수정 비용</div>
                <div class="sub">(오류 조기 대비)</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    `;
  },

  destroy(_el) { },
};
