export default {
  id: 'slide-08',
  title: '인터랙티브 데모',
  cssPath: './slides/slide08/slide08.css',

  _timer: null,
  _logTimers: [],

  render(el) {
    el.classList.add('slide08', 's08-header');

    el.innerHTML = `
      <div class="s08-header anim-fade-up anim-delay-1" style="margin-bottom:1rem;">
        <div class="slide-label">Live Demo</div>
        <h2 class="slide-title">웹 기반 검증 플랫폼</h2>
        <div class="divider"></div>
      </div>

      <div class="s08-layout anim-fade-up anim-delay-2">
        <!-- Sidebar -->
        <div class="s08-sidebar">
          <div class="s08-sidebar-title">📁 분석 제어판</div>

          <!-- Upload zone -->
          <div class="s08-upload-zone" id="s08-dropzone">
            <div class="s08-upload-icon">📄</div>
            <div class="s08-upload-text"><strong>PCB 파일 업로드</strong><br>Gerber · ODB++ · PCB</div>
          </div>

          <button class="s08-upload-btn" id="s08-run-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            분석 시작
          </button>

          <!-- Stage indicators -->
          <div class="s08-stages" id="s08-stages">
            <div class="s08-stage pending" data-stage="0">
              <div class="s08-stage-dot"></div>
              <span class="s08-stage-name">DRC 자동 검사</span>
              <span class="s08-stage-status">대기</span>
            </div>
            <div class="s08-stage pending" data-stage="1">
              <div class="s08-stage-dot"></div>
              <span class="s08-stage-name">SI 시뮬레이션</span>
              <span class="s08-stage-status">대기</span>
            </div>
            <div class="s08-stage pending" data-stage="2">
              <div class="s08-stage-dot"></div>
              <span class="s08-stage-name">PI 분석</span>
              <span class="s08-stage-status">대기</span>
            </div>
            <div class="s08-stage pending" data-stage="3">
              <div class="s08-stage-dot"></div>
              <span class="s08-stage-name">리포트 생성</span>
              <span class="s08-stage-status">대기</span>
            </div>
          </div>

          <!-- Progress -->
          <div class="s08-progress-wrap">
            <div class="s08-progress-label">
              <span id="s08-prog-label">준비</span>
              <span id="s08-prog-pct">0%</span>
            </div>
            <div class="s08-progress-track">
              <div class="s08-progress-fill" id="s08-progress"></div>
            </div>
          </div>
        </div>

        <!-- Realtime console log card -->
        <div class="s08-console-card">
          <div class="s08-sidebar-title">🖥 실시간 분석 로그</div>
          <div class="s08-console" id="s08-console">
            <div class="s08-log-line">▶ 분석 시작 버튼을 클릭하면 로그가 표시됩니다.</div>
          </div>
        </div>

        <!-- Result panel -->
        <div class="s08-result">
          <div class="s08-result-tabs">
            <div class="s08-tab active" data-tab="drc">DRC 결과</div>
            <div class="s08-tab" data-tab="si">SI/PI 분석</div>
            <div class="s08-tab" data-tab="report">리포트</div>
          </div>

          <!-- DRC Tab -->
          <div class="s08-tab-content active" id="tab-drc">
            <div class="s08-placeholder-msg" id="s08-drc-placeholder">▶ 분석 시작 버튼을 클릭하면 결과가 표시됩니다.</div>
            <div id="s08-drc-result" style="display:none;">

              <!-- Summary donut + bar chart -->
              <div class="s08-chart-row">
                <div class="s08-donut-wrap">
                  <svg viewBox="0 0 160 160" class="s08-donut-svg">
                    <circle cx="80" cy="80" r="56" fill="none" stroke="#1E293B" stroke-width="16"/>
                    <circle id="s08-donut-pass" cx="80" cy="80" r="56" fill="none" stroke="#10B981"
                      stroke-width="16" stroke-dasharray="0 351.9" transform="rotate(-90 80 80)"/>
                    <circle id="s08-donut-warn" cx="80" cy="80" r="56" fill="none" stroke="#F59E0B"
                      stroke-width="16" stroke-dasharray="0 351.9" transform="rotate(-90 80 80)"/>
                    <circle id="s08-donut-err" cx="80" cy="80" r="56" fill="none" stroke="#EF4444"
                      stroke-width="16" stroke-dasharray="0 351.9" transform="rotate(-90 80 80)"/>
                    <text x="80" y="73" text-anchor="middle" fill="#034048ff" font-size="20" font-family="Inter" font-weight="800">1,247</text>
                    <text x="80" y="93" text-anchor="middle" fill="#64748B" font-size="10" font-family="Inter">규칙 검사</text>
                  </svg>
                  <div class="s08-donut-legend">
                    <div class="s08-legend-item"><span class="s08-legend-dot" style="background:#10B981"></span>통과 1,232 (98.8%)</div>
                    <div class="s08-legend-item"><span class="s08-legend-dot" style="background:#F59E0B"></span>경고 12 (1.0%)</div>
                    <div class="s08-legend-item"><span class="s08-legend-dot" style="background:#EF4444"></span>오류 3 (0.2%)</div>
                  </div>
                </div>
                <div class="s08-bar-chart">
                  <div class="s08-bar-section-title">카테고리별 현황</div>
                  <div class="s08-bar-row">
                    <span class="s08-bar-label">통과</span>
                    <div class="s08-bar-track"><div class="s08-bar-fill s08-bar-pass" id="bar-pass"></div></div>
                    <span class="s08-bar-val">1,232 <small>(98.8%)</small></span>
                  </div>
                  <div class="s08-bar-row">
                    <span class="s08-bar-label">경고</span>
                    <div class="s08-bar-track"><div class="s08-bar-fill s08-bar-warn" id="bar-warn"></div></div>
                    <span class="s08-bar-val">12 <small>(1.0%)</small></span>
                  </div>
                  <div class="s08-bar-row">
                    <span class="s08-bar-label">오류</span>
                    <div class="s08-bar-track"><div class="s08-bar-fill s08-bar-err" id="bar-err"></div></div>
                    <span class="s08-bar-val">3 <small>(0.2%)</small></span>
                  </div>
                </div>
              </div>

              <table class="s08-drc-table">
                <thead>
                  <tr><th>심각도</th><th>규칙</th><th>위치</th><th>설명</th></tr>
                </thead>
                <tbody id="s08-drc-rows"></tbody>
              </table>
            </div>
          </div>

          <!-- SI/PI Tab -->
          <div class="s08-tab-content" id="tab-si">
            <div class="s08-placeholder-msg" id="s08-si-placeholder">▶ 분석 시작 버튼을 클릭하면 결과가 표시됩니다.</div>
            <div id="s08-si-result" style="display:none;" class="s08-si-grid">
              <!-- Eye Diagram -->
              <div class="s08-si-chart">
                <div class="s08-si-chart-title">📈 DDR4 Eye Diagram (CH0)</div>
                <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                  <!-- Grid -->
                  <line x1="0"   y1="110" x2="400" y2="110" stroke="#334155" stroke-width="1"/>
                  <line x1="200" y1="0"   x2="200" y2="220" stroke="#1E3A5F" stroke-width="0.6"/>
                  <line x1="0"  y1="55"  x2="400" y2="55"  stroke="#1E3A5F" stroke-width="0.5"/>
                  <line x1="0"  y1="165" x2="400" y2="165" stroke="#1E3A5F" stroke-width="0.5"/>
                  <!-- Outer eye (full oval — upper + lower arc meeting at left/right) -->
                  <path d="M 15,110
                           Q 100,18  200,14
                           Q 300,18  385,110
                           Q 300,202 200,206
                           Q 100,202 15,110 Z"
                    fill="rgba(16,185,129,0.07)" stroke="#10B981" stroke-width="1.5"/>
                  <!-- Inner eye opening -->
                  <path d="M 60,110
                           Q 130,46  200,42
                           Q 270,46  340,110
                           Q 270,174 200,178
                           Q 130,174 60,110 Z"
                    fill="rgba(16,185,129,0.16)" stroke="#10B981" stroke-width="2.2"/>
                  <!-- Mask rectangle (eye specification) -->
                  <rect x="145" y="82" width="110" height="56"
                    fill="none" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="6,3"/>
                  <text x="200" y="112" text-anchor="middle"
                    fill="#EF4444" font-size="13" font-family="Inter" font-weight="700">PASS</text>
                  <!-- Axis labels -->
                  <text x="6"   y="18"  fill="#64748B" font-size="12" font-family="Inter">+Vh</text>
                  <text x="6"   y="108" fill="#94A3B8" font-size="12" font-family="Inter">0V</text>
                  <text x="6"   y="215" fill="#64748B" font-size="12" font-family="Inter">-Vh</text>
                  <!-- Eye height annotation arrow -->
                  <line x1="390" y1="42"  x2="390" y2="178" stroke="#64748B" stroke-width="0.8"/>
                  <line x1="385" y1="42"  x2="395" y2="42"  stroke="#64748B" stroke-width="0.8"/>
                  <line x1="385" y1="178" x2="395" y2="178" stroke="#64748B" stroke-width="0.8"/>
                  <text x="398" y="114" fill="#0EA5E9" font-size="11" font-family="Inter" font-weight="600">285mV</text>
                  <!-- Time axis label -->
                  <text x="195" y="214" fill="#94A3B8" font-size="11" font-family="Inter">0</text>
                  <text x="360" y="214" fill="#64748B" font-size="11" font-family="Inter">+0.5UI</text>
                  <text x="10"  y="214" fill="#64748B" font-size="11" font-family="Inter">-0.5UI</text>
                </svg>
              </div>
              <!-- PI PDN -->
              <div class="s08-si-chart">
                <div class="s08-si-chart-title">⚡ PDN 임피던스 프로파일</div>
                <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="pdnGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stop-color="#0EA5E9" stop-opacity="0.35"/>
                      <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
                    </linearGradient>
                  </defs>
                  <!-- Axes -->
                  <line x1="48" y1="10"  x2="48"  y2="185" stroke="#334155" stroke-width="1.2"/>
                  <line x1="48" y1="185" x2="395" y2="185" stroke="#334155" stroke-width="1.2"/>
                  <!-- Horizontal grid -->
                  <line x1="48" y1="55"  x2="395" y2="55"  stroke="#1E3A5F" stroke-width="0.5"/>
                  <line x1="48" y1="100" x2="395" y2="100" stroke="#1E3A5F" stroke-width="0.5"/>
                  <line x1="48" y1="145" x2="395" y2="145" stroke="#1E3A5F" stroke-width="0.5"/>
                  <!-- Vertical grid -->
                  <line x1="155" y1="10" x2="155" y2="185" stroke="#1E3A5F" stroke-width="0.5"/>
                  <line x1="265" y1="10" x2="265" y2="185" stroke="#1E3A5F" stroke-width="0.5"/>
                  <!-- Target impedance line -->
                  <line x1="48" y1="100" x2="395" y2="100"
                    stroke="#EF4444" stroke-width="1.8" stroke-dasharray="8,4"/>
                  <text x="310" y="93" fill="#EF4444" font-size="12" font-family="Inter" font-weight="700">Ztarget</text>
                  <!-- PDN curve gradient fill -->
                  <path d="M48,175 Q90,172 155,128 Q200,90 230,75 Q265,68 310,105 Q350,130 395,148 L395,185 L48,185 Z"
                    fill="url(#pdnGrad)"/>
                  <!-- PDN curve -->
                  <path d="M48,175 Q90,172 155,128 Q200,90 230,75 Q265,68 310,105 Q350,130 395,148"
                    fill="none" stroke="#0EA5E9" stroke-width="2.8" stroke-linejoin="round"/>
                  <!-- Y axis labels -->
                  <text x="2"  y="14"  fill="#94A3B8" font-size="12" font-family="Inter">mΩ</text>
                  <text x="2"  y="59"  fill="#64748B" font-size="12" font-family="Inter">30</text>
                  <text x="2"  y="104" fill="#94A3B8" font-size="12" font-family="Inter" font-weight="600">20</text>
                  <text x="2"  y="149" fill="#64748B" font-size="12" font-family="Inter">10</text>
                  <text x="2"  y="189" fill="#64748B" font-size="12" font-family="Inter">0</text>
                  <!-- X axis labels -->
                  <text x="100" y="203" text-anchor="middle" fill="#64748B" font-size="12" font-family="Inter">1MHz</text>
                  <text x="210" y="203" text-anchor="middle" fill="#64748B" font-size="12" font-family="Inter">100MHz</text>
                  <text x="340" y="203" text-anchor="middle" fill="#64748B" font-size="12" font-family="Inter">1GHz</text>
                </svg>
              </div>
            </div>
          </div>

          <!-- Report Tab -->
          <div class="s08-tab-content" id="tab-report">
            <div class="s08-placeholder-msg" id="s08-rpt-placeholder">▶ 분석 완료 후 리포트를 다운로드할 수 있습니다.</div>
            <div id="s08-rpt-result" style="display:none; padding:0.5rem;">
              <div style="background:#0F172A; border-radius:0.6rem; padding:1rem; font-family:'Inter',monospace; font-size:0.8rem; color:#94A3B8; line-height:1.8;">
                <div style="color:#10B981; margin-bottom:0.5rem;">✓ BoardSafeX Analysis Report — Generated 2026-03-03</div>
                <div>├─ <span style="color:#67E8F9;">Project:</span> Sample_DDR4_Board_v2.pcb</div>
                <div>├─ <span style="color:#67E8F9;">DRC Rules Checked:</span> 1,247</div>
                <div>│&nbsp;&nbsp; ├─ <span style="color:#EF4444;">Errors:</span> 3 &nbsp;&nbsp;│&nbsp;&nbsp; <span style="color:#F59E0B;">Warnings:</span> 12 &nbsp;&nbsp;│&nbsp;&nbsp; <span style="color:#10B981;">Pass:</span> 1,232</div>
                <div>├─ <span style="color:#67E8F9;">SI Analysis:</span> DDR4 x64 Interface</div>
                <div>│&nbsp;&nbsp; ├─ Eye Height: 285mV (Min: 200mV) ✓</div>
                <div>│&nbsp;&nbsp; └─ Eye Width: 85ps (Min: 60ps) ✓</div>
                <div>├─ <span style="color:#67E8F9;">PI Analysis:</span> Core VDD 1.2V</div>
                <div>│&nbsp;&nbsp; ├─ Max IR Drop: 12mV (Limit: 50mV) ✓</div>
                <div>│&nbsp;&nbsp; └─ PDN Impedance: Within target ✓</div>
                <div style="color:#F59E0B; margin-top:0.5rem;">⚠ 권고: U12 근방 디커플링 커패시터 2개 추가 권장</div>
                <div style="color:#F59E0B;">⚠ 권고: CLK 라인 종단 저항 검토 필요 (Net: DDR_CLK_P)</div>
              </div>
            </div>
          </div>

          <!-- Download bar -->
          <div class="s08-dl-bar">
            <button class="s08-dl-btn pdf" id="s08-dl-pdf" disabled>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              PDF 다운로드
            </button>
            <button class="s08-dl-btn html" id="s08-dl-html" disabled>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              HTML 리포트
            </button>
          </div>
        </div>
      </div>
    `;

    this._bindEvents(el);
  },

  _bindEvents(el) {
    // Tab switching
    el.querySelectorAll('.s08-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        el.querySelectorAll('.s08-tab').forEach(t => t.classList.remove('active'));
        el.querySelectorAll('.s08-tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        el.querySelector(`#tab-${tab.dataset.tab}`).classList.add('active');
      });
    });

    // Drag-over highlight
    const dropzone = el.querySelector('#s08-dropzone');
    dropzone.addEventListener('dragover', e => { e.preventDefault(); dropzone.classList.add('dragover'); });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', e => { e.preventDefault(); dropzone.classList.remove('dragover'); this._runDemo(el); });

    // Run button
    el.querySelector('#s08-run-btn').addEventListener('click', () => this._runDemo(el));
  },

  _runDemo(el) {
    const btn = el.querySelector('#s08-run-btn');
    if (btn.disabled) return;
    btn.disabled = true;

    const stages = el.querySelectorAll('.s08-stage');
    const progress = el.querySelector('#s08-progress');
    const progLabel = el.querySelector('#s08-prog-label');
    const progPct = el.querySelector('#s08-prog-pct');

    const stageMeta = [
      { label: 'DRC 검사 중…', pct: 25, status: '실행 중' },
      { label: 'SI 시뮬레이션 중…', pct: 55, status: '실행 중' },
      { label: 'PI 분석 중…', pct: 80, status: '실행 중' },
      { label: '리포트 생성 중…', pct: 100, status: '완료' },
    ];

    // Reset
    stages.forEach(s => { s.className = 's08-stage pending'; s.querySelector('.s08-stage-status').textContent = '대기'; });
    progress.style.width = '0%';
    progLabel.textContent = '분석 준비 중…';
    progPct.textContent = '0%';

    // Clear console & reset timers
    const con = el.querySelector('#s08-console');
    if (con) con.innerHTML = '';
    this._logTimers.forEach(t => clearTimeout(t));
    this._logTimers = [];

    // Schedule realtime console log messages
    const logDef = [
      { d: 80, msg: '[BoardSafeX] v1.0  Initializing analysis engine…', t: 'info' },
      { d: 260, msg: '[LOAD] PCB: Sample_DDR4_Board_v2.pcb', t: '' },
      { d: 440, msg: '[LOAD] Netlist: 2,847 nets · 1,124 components', t: '' },
      { d: 680, msg: '[DRC]  Starting design rule check…', t: 'info' },
      { d: 900, msg: '[DRC]  Ruleset: IPC-2221B + Custom (1,247 rules)', t: '' },
      { d: 1150, msg: '[DRC]  ERR: Min Clearance @ U12  (3.2mil < 4.0mil)', t: 'err' },
      { d: 1360, msg: '[DRC]  Complete — Errors:3  Warnings:12  Pass:1,232', t: 'ok' },
      { d: 1550, msg: '[SI]   Starting signal integrity simulation…', t: 'info' },
      { d: 1750, msg: '[SI]   DDR4 x64 — 128 signal channels', t: '' },
      { d: 2050, msg: '[SI]   CH0 Eye: H=285mV ✓  W=85ps ✓', t: 'ok' },
      { d: 2300, msg: '[SI]   Crosstalk: -42dB ✓ (limit -30dB)', t: 'ok' },
      { d: 2650, msg: '[SI]   128 channels — All PASS', t: 'ok' },
      { d: 2900, msg: '[PI]   Starting power integrity analysis…', t: 'info' },
      { d: 3100, msg: '[PI]   VDD_CORE 1.2V  PDN impedance analysis', t: '' },
      { d: 3300, msg: '[PI]   Max IR Drop: 12mV ✓ (limit 50mV)', t: 'ok' },
      { d: 3550, msg: '[PI]   WARN: U12 area — add decoupling cap', t: 'warn' },
      { d: 3800, msg: '[PI]   PDN within target impedance ✓', t: 'ok' },
      { d: 4100, msg: '[RPT]  Generating analysis report…', t: 'info' },
      { d: 4450, msg: '[RPT]  Compiling 1,247 DRC + 128 SI + PDN results', t: '' },
      { d: 4850, msg: '[RPT]  BoardSafeX_Report_20260303.html  [SAVED]', t: 'ok' },
      { d: 5350, msg: '[BoardSafeX] ✓ Analysis complete  (elapsed: 5.3s)', t: 'ok' },
    ];
    logDef.forEach(({ d, msg, t }) => {
      this._logTimers.push(setTimeout(() => {
        const c = el.querySelector('#s08-console');
        if (!c) return;
        const ln = document.createElement('div');
        ln.className = 's08-log-line' + (t ? ' ' + t : '');
        ln.textContent = msg;
        c.appendChild(ln);
        c.scrollTop = c.scrollHeight;
      }, d));
    });

    // Hide results
    el.querySelector('#s08-drc-placeholder').style.display = '';
    el.querySelector('#s08-drc-result').style.display = 'none';
    el.querySelector('#s08-si-placeholder').style.display = '';
    el.querySelector('#s08-si-result').style.display = 'none';
    el.querySelector('#s08-rpt-placeholder').style.display = '';
    el.querySelector('#s08-rpt-result').style.display = 'none';

    let step = 0;
    const advance = () => {
      if (step > 0) {
        stages[step - 1].className = 's08-stage done';
        stages[step - 1].querySelector('.s08-stage-status').textContent = '완료 ✓';
      }
      if (step >= stages.length) {
        this._showResults(el);
        return;
      }
      stages[step].className = 's08-stage active';
      stages[step].querySelector('.s08-stage-status').textContent = stageMeta[step].status;
      progress.style.width = stageMeta[step].pct + '%';
      progLabel.textContent = stageMeta[step].label;
      progPct.textContent = stageMeta[step].pct + '%';
      step++;
      this._timer = setTimeout(advance, 1400);
    };
    advance();
  },

  _showResults(el) {
    // DRC results
    el.querySelector('#s08-drc-placeholder').style.display = 'none';
    el.querySelector('#s08-drc-result').style.display = '';

    const drcData = [
      { sev: 'err', rule: 'Min Clearance', loc: 'U12, Net: VDD_CORE', desc: '최소 간격 위반 (3.2mil < 4mil)' },
      { sev: 'err', rule: 'Return Path', loc: 'L3↔L4, Via: VIA_012', desc: '고속 신호 리턴 경로 불연속' },
      { sev: 'err', rule: 'Differential Spacing', loc: 'Net: DDR_CLK_P/N', desc: '차동 쌍 간격 초과 (12mil > 8mil)' },
      { sev: 'warn', rule: 'Stub Length', loc: 'Net: DDR_DQ[15]', desc: 'DDR stub 길이 권고치 초과' },
      { sev: 'warn', rule: 'Via Stub', loc: 'Via: VIA_089', desc: '백드릴 미적용 3.1GHz+ 신호' },
      { sev: 'info', rule: 'Reference Plane', loc: 'L2', desc: '권고: 분리된 GND 사용 권장' },
    ];


    const tbody = el.querySelector('#s08-drc-rows');
    tbody.innerHTML = drcData.map(r => `
      <tr>
        <td><span class="s08-sev ${r.sev}">${r.sev === 'err' ? '오류' : r.sev === 'warn' ? '경고' : '정보'}</span></td>
        <td style="font-weight:600; color:#1E293B;">${r.rule}</td>
        <td style="font-family:'Inter',monospace; font-size:0.78rem; color:#475569;">${r.loc}</td>
        <td style="color:#64748B;">${r.desc}</td>
      </tr>
    `).join('');

    // SI/PI
    el.querySelector('#s08-si-placeholder').style.display = 'none';
    el.querySelector('#s08-si-result').style.display = '';

    // Report
    el.querySelector('#s08-rpt-placeholder').style.display = 'none';
    el.querySelector('#s08-rpt-result').style.display = '';

    // Enable download buttons
    el.querySelector('#s08-dl-pdf').disabled = false;
    el.querySelector('#s08-dl-html').disabled = false;

    // Animate donut chart
    setTimeout(() => {
      const C = 351.86; // 2π×56
      const total = 1247, pass = 1232, warn = 12, err = 3;
      const pLen = (pass / total) * C;
      const wLen = (warn / total) * C;
      const eLen = (err / total) * C;
      const applyDonut = (id, len, offset) => {
        const el2 = el.querySelector(id);
        if (!el2) return;
        el2.style.transition = 'stroke-dasharray 1.2s ease, stroke-dashoffset 1.2s ease';
        el2.setAttribute('stroke-dasharray', `${len.toFixed(2)} ${(C - len).toFixed(2)}`);
        el2.setAttribute('stroke-dashoffset', offset.toFixed(2));
      };
      applyDonut('#s08-donut-pass', pLen, 0);
      setTimeout(() => applyDonut('#s08-donut-warn', wLen, -pLen), 200);
      setTimeout(() => applyDonut('#s08-donut-err', eLen, -(pLen + wLen)), 400);
      // Animate bars (visual scale: pass=100%, warn=35%, err=15%)
      setTimeout(() => {
        const bp = el.querySelector('#bar-pass');
        const bw = el.querySelector('#bar-warn');
        const be = el.querySelector('#bar-err');
        if (bp) bp.style.width = '100%';
        if (bw) bw.style.width = '35%';
        if (be) be.style.width = '15%';
      }, 100);
    }, 150);
  },

  destroy(_el) {
    if (this._timer) { clearTimeout(this._timer); this._timer = null; }
    this._logTimers.forEach(t => clearTimeout(t));
    this._logTimers = [];
  },
};
