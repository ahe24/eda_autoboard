export default {
  id: 'slide-03',
  title: '실패 사례',
  cssPath: './slides/slide03/slide03.css',

  render(el) {
    el.classList.add('slide03');
    el.innerHTML = `
      <div class="anim-fade-up anim-delay-1">
        <div class="slide-label">Pain Point</div>
        <h2 class="slide-title">툴 미사용 시 실제 발생한 문제들</h2>
        <div class="divider"></div>
        <p class="slide-subtitle">검증 없이 진행된 보드 설계가 어떤 결과를 낳았는지 — 실제 사례 기반 시나리오</p>
      </div>

      <div class="s03-timeline anim-fade-up anim-delay-2">
        <div class="s03-item">
          <div class="s03-item-header">
            <span class="s03-item-title">⚡ DDR4 메모리 신호 불량 — 양산 직전 발견</span>
            <span class="s03-item-tag">SI 미검증</span>
          </div>
          <div class="s03-item-desc">
            DDR4 64-bit 인터페이스 보드에서 스큐·반사로 인한 데이터 오류. 시뮬레이션 없이 양산 직전 검사에서 발견되어 <strong>보드 전면 재설계 + 6개월 일정 지연</strong> 발생.
          </div>
        </div>

        <div class="s03-item">
          <div class="s03-item-header">
            <span class="s03-item-title">🔥 FPGA 전원 불안정 — 필드 장애</span>
            <span class="s03-item-tag">PI 미검증</span>
          </div>
          <div class="s03-item-desc">
            항공 임베디드 보드의 FPGA 코어 전압 IR 드롭으로 무작위 리셋 현상 발생. EMI 필터·디커플링 재배치로 <strong>3차 PCB 재작업, 추가 비용 발생</strong> 발생.
          </div>
        </div>

        <div class="s03-item">
          <div class="s03-item-header">
            <span class="s03-item-title">📡 EMC 인증 반복 실패</span>
            <span class="s03-item-tag">DRC 미적용</span>
          </div>
          <div class="s03-item-desc">
            방산 시스템 보드에서 DRC 검증 없이 설계 진행 후 EMC 인증 2회 연속 실패. 설계 변경과 재인증으로 <strong>납기 4개월 초과, 계약 페널티</strong> 발생.
          </div>
        </div>

        <div class="s03-item">
          <div class="s03-item-header">
            <span class="s03-item-title">🔄 협력사 설계 데이터 오류 — 뒤늦은 발견</span>
            <span class="s03-item-tag">EDM 미활용</span>
          </div>
          <div class="s03-item-desc">
            협력사로부터 납품받은 보드 설계 데이터의 Netlist 불일치를 수동 검토로 찾지 못해 양산 후 발견. <strong>전량 회수·폐기 및 긴급 재제작</strong> 발생.
          </div>
        </div>
      </div>

      <div class="s03-impact anim-fade-up anim-delay-3">
        <div class="s03-impact-item">
          <div class="s03-impact-num">3~6개월</div>
          <div class="s03-impact-label">평균 일정 지연</div>
        </div>
        <div class="s03-impact-sep"></div>
        <div class="s03-impact-item">
          <div class="s03-impact-num">불필요한</div>
          <div class="s03-impact-label">추가 비용 발생</div>
        </div>
        <div class="s03-impact-sep"></div>
        <div class="s03-impact-item">
          <div class="s03-impact-num">신뢰도 저하</div>
          <div class="s03-impact-label">고객사 평가 하락</div>
        </div>
        <div class="s03-impact-sep"></div>
        <div class="s03-impact-item">
          <div class="s03-impact-num">→ 자동화로 예방</div>
          <div class="s03-impact-label">BoardSafeX 솔루션</div>
        </div>
      </div>
    `;
  },

  destroy(_el) { },
};
