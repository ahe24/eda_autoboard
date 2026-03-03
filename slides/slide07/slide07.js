export default {
  id: 'slide-07',
  title: '자동화 솔루션 개요',
  cssPath: './slides/slide07/slide07.css',

  render(el) {
    el.classList.add('slide07');
    el.innerHTML = `
      <div class="anim-fade-up anim-delay-1">
        <div class="slide-label">Automation Solution</div>
        <h2 class="slide-title">BoardSafeX — 원클릭 검증 자동화 플랫폼</h2>
        <div class="divider"></div>
        <p class="slide-subtitle">보드 설계 파일 업로드 한 번으로 DRC·SI·PI까지 전 과정을 자동 검증하고 결과를 웹에서 바로 확인</p>
      </div>

      <!-- Pipeline -->
      <div class="s07-pipeline anim-fade-up anim-delay-2">
        <div class="s07-step">
          <div class="s07-step-num">1</div>
          <div class="s07-step-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </div>
          <div class="s07-step-title">설계 파일 업로드</div>
          <div class="s07-step-desc">Gerber·ODB++·PCB 포맷 지원</div>
        </div>
        <div class="s07-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></div>
        <div class="s07-step">
          <div class="s07-step-num">2</div>
          <div class="s07-step-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>
          </div>
          <div class="s07-step-title">DRC 자동 실행</div>
          <div class="s07-step-desc">1,000+ 규칙 일괄 검사</div>
        </div>
        <div class="s07-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></div>
        <div class="s07-step">
          <div class="s07-step-num">3</div>
          <div class="s07-step-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </div>
          <div class="s07-step-title">SI/PI 시뮬레이션</div>
          <div class="s07-step-desc">신호·전원 무결성 자동 분석</div>
        </div>
        <div class="s07-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></div>
        <div class="s07-step">
          <div class="s07-step-num">4</div>
          <div class="s07-step-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          </div>
          <div class="s07-step-title">리포트 자동 생성</div>
          <div class="s07-step-desc">HTML/PDF 보고서 즉시 산출</div>
        </div>
        <div class="s07-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></div>
        <div class="s07-step">
          <div class="s07-step-num">5</div>
          <div class="s07-step-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          </div>
          <div class="s07-step-title">웹 대시보드 확인</div>
          <div class="s07-step-desc">브라우저에서 즉시 결과 열람</div>
        </div>
      </div>

      <!-- Architecture -->
      <div class="s07-arch-container anim-fade-up anim-delay-3">
        <svg viewBox="0 0 800 220" width="100%" height="100%">
          <defs>
            <linearGradient id="serverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F8FAFC" />
              <stop offset="100%" stop-color="#F1F5F9" />
            </linearGradient>
            <linearGradient id="engineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.08" />
              <stop offset="100%" stop-color="#1B4FD8" stop-opacity="0.12" />
            </linearGradient>
            <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" flood-opacity="0.06"/>
            </filter>
            <marker id="arrowHead" markerWidth="9" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0, 9 3, 0 6" fill="#0EA5E9" />
            </marker>
            <marker id="arrowHeadGray" markerWidth="9" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0, 9 3, 0 6" fill="#64748B" />
            </marker>
          </defs>

          <!-- Client Node -->
          <g transform="translate(40, 40)" filter="url(#shadow)">
            <rect width="180" height="100" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <!-- Monitor/Browser Icon -->
            <rect x="70" y="15" width="40" height="26" rx="4" fill="#F1F5F9" stroke="#0EA5E9" stroke-width="2"/>
            <line x1="70" y1="23" x2="110" y2="23" stroke="#0EA5E9" stroke-width="2"/>
            <circle cx="76" cy="19" r="1.5" fill="#0EA5E9"/>
            <circle cx="82" cy="19" r="1.5" fill="#0EA5E9"/>
            <circle cx="88" cy="19" r="1.5" fill="#0EA5E9"/>
            <path d="M 80 41 v 8 M 90 41 v 8 M 75 49 h 30" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round"/>
            <text x="90" y="74" text-anchor="middle" font-weight="bold" fill="#0F2167" font-size="12">클라이언트 (Web)</text>
          </g>
          <text x="130" y="165" text-anchor="middle" fill="#64748B" font-size="10">설계 파일 업로드</text>
          <text x="130" y="180" text-anchor="middle" fill="#64748B" font-size="10">결과 대시보드 열람</text>

          <!-- Connection Arrows -->
          <!-- Forward -->
          <path d="M 230 75 L 315 75" stroke="#0EA5E9" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arrowHead)"/>
          <text x="275" y="68" text-anchor="middle" fill="#0EA5E9" font-size="9.5" font-weight="bold">API Request</text>
          <!-- Backward -->
          <path d="M 320 105 L 235 105" stroke="#0EA5E9" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arrowHead)"/>
          <text x="275" y="122" text-anchor="middle" fill="#0EA5E9" font-size="9.5" font-weight="bold">JSON / Report</text>

          <!-- System Node -->
          <g transform="translate(330, 10)" filter="url(#shadow)">
            <rect width="430" height="200" rx="10" fill="url(#serverGrad)" stroke="#CBD5E1" stroke-width="1.5"/>
            
            <!-- Platform Label inside box -->
            <rect x="15" y="12" width="105" height="22" rx="4" fill="#0F2167"/>
            <text x="67.5" y="27" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="bold">통합 검증 플랫폼</text>
            <path d="M 0 46 L 430 46" stroke="#CBD5E1" stroke-width="1" />
            
            <!-- BoardSafeX Service -->
            <rect x="25" y="60" width="150" height="125" rx="8" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="1.5"/>
            <!-- Database/Rack Icon -->
            <rect x="85" y="70" width="30" height="30" rx="4" fill="#EFF6FF" stroke="#0EA5E9" stroke-width="2"/>
            <line x1="92" y1="78" x2="108" y2="78" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round"/>
            <line x1="92" y1="85" x2="108" y2="85" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round"/>
            <line x1="92" y1="92" x2="102" y2="92" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round"/>
            
            <text x="100" y="125" text-anchor="middle" font-weight="bold" fill="#0F2167" font-size="11.5">BoardSafeX 서버</text>
            <text x="100" y="145" text-anchor="middle" fill="#475569" font-size="9.5">작업 큐·DB 데이터 관리</text>
            <text x="100" y="162" text-anchor="middle" fill="#475569" font-size="9.5">EDA 툴 자동 스케줄링</text>
            
            <!-- Bridge inside System -->
            <path d="M 185 95 L 235 95" stroke="#64748B" stroke-width="2" marker-end="url(#arrowHeadGray)"/>
            <path d="M 245 145 L 185 145" stroke="#64748B" stroke-width="2" marker-end="url(#arrowHeadGray)"/>
            <text x="215" y="88" text-anchor="middle" fill="#64748B" font-size="8.5">CLI 명령</text>
            <text x="215" y="160" text-anchor="middle" fill="#64748B" font-size="8.5">결과(XML/Log)</text>
            
            <!-- EDA Engine -->
            <rect x="255" y="60" width="150" height="125" rx="8" fill="url(#engineGrad)" stroke="#1B4FD8" stroke-width="1.5"/>
            <!-- Lightning / Processor Icon -->
            <circle cx="330" cy="85" r="15" fill="#FFFFFF" stroke="#1B4FD8" stroke-width="1.5"/>
            <path d="M 326 89 l 5 -9 h 3 l -3 5 h 4 l -5 8 z" fill="#1B4FD8" />
            
            <text x="330" y="125" text-anchor="middle" font-weight="bold" fill="#0F2167" font-size="11.5">Siemens EDA</text>
            <text x="330" y="145" text-anchor="middle" fill="#1E293B" font-size="9.5" font-weight="bold">HyperLynx DRC/SI/PI</text>
            <text x="330" y="162" text-anchor="middle" fill="#1E293B" font-size="9.5" font-weight="bold">Xpedition / FWS</text>
          </g>
        </svg>
      </div>

      <!-- Benefits -->
      <div class="s07-benefits anim-fade-up anim-delay-4">
        <div class="s07-benefit-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          검증 시간 90% 단축
        </div>
        <div class="s07-benefit-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          EDA 전문 지식 불필요
        </div>
        <div class="s07-benefit-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          완전 폐쇄망(Air-Gap) 운영 가능
        </div>
        <div class="s07-benefit-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/></svg>
          웹 브라우저만으로 접근
        </div>
      </div>
    `;
  },

  destroy(_el) { },
};
