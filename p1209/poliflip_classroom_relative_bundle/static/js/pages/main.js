const params = new URLSearchParams(window.location.search);
    const TOP3_DATA = {
      assembly: [
        { id: 'asm-d1', rank: 1, name: '가상 의원 김가온', district: '경기 솔빛을', party: '더불어민주당', changeSummary: '비교 20건 중 6건 입장 변경', keyDiff: '청년 주거비 전원 월 15만 원 → 중위소득 80% 이하 월 10만 원', source: '선거공보 p.4 · 상임위 회의록', tone: { bg: '#FFF1F2', accent: '#E11D48', pin: '#FF5A5F' } },
        { id: 'asm-p1', rank: 2, name: '가상 의원 한준서', district: '서울 마포갑', party: '국민의힘', changeSummary: '비교 18건 중 5건 입장 변경', keyDiff: '역세권 용적률 500% 일괄 상향 → 공공기여 25% 조건부 적용', source: '선거공보 p.7 · 정책 토론회', tone: { bg: '#EFF6FF', accent: '#2563EB', pin: '#3B82F6' } },
        { id: 'asm-p2', rank: 3, name: '가상 의원 강시우', district: '부산 해운대병', party: '국민의힘', changeSummary: '비교 21건 중 5건 입장 변경', keyDiff: '특구 법인세 5년 전액 면제 → 3년 100%, 2년 50% 수정 발의', source: '선거공보 p.3 · 의안 원문', tone: { bg: '#ECFDF5', accent: '#059669', pin: '#10B981' } }
      ],
      governor: [
        { id: 'gov-d1', rank: 1, name: '가상 단체장 서민호', district: '경기도지사', party: '더불어민주당', changeSummary: '비교 18건 중 4건 계획 변경', keyDiff: '시내버스 전 도민 무료화 → 청년·어르신 교통비 환급 전환', source: '도정 공약집 · 교통국 브리핑', tone: { bg: '#FFF1F2', accent: '#E11D48', pin: '#FF5A5F' } },
        { id: 'gov-p1', rank: 2, name: '가상 단체장 권도현', district: '서울특별시장', party: '국민의힘', changeSummary: '비교 22건 중 4건 계획 변경', keyDiff: '간선도로 혼잡통행료 확대 → 물가 부담으로 현행 구간 유지', source: '선거 토론회 · 시정 발표', tone: { bg: '#EFF6FF', accent: '#2563EB', pin: '#3B82F6' } },
        { id: 'gov-p2', rank: 3, name: '가상 단체장 신예린', district: '부산광역시장', party: '국민의힘', changeSummary: '비교 15건 중 3건 일정 변경', keyDiff: '북항 트램 2027년 전 구간 개통 → 2단계 2029년으로 순연', source: '공약이행계획서 · 시의회 보고', tone: { bg: '#ECFDF5', accent: '#059669', pin: '#10B981' } }
      ]
    };

    const NATIONAL_ISSUES = {
      assembly: [
        { title: '권력구조 · 지방분권 개헌', status: '논의 지연 · 입장 분화', statusType: 'changed', progress: 40, before: '22대 전반기 4년 중임제·지방분권 전면 개헌 발의 약속', after: '특위 구성 지연 중 · 일부 의원은 지방분권 원포인트 개헌 우선 주장', source: '중앙당 공약집 p.12 · 본회의 회의록', url: 'https://record.assembly.go.kr/' },
        { title: '국회 세종의사당 · 행정수도 이전', status: '특별법 통과 · 설계 진행', statusType: 'progress', progress: 65, before: '국회 본원 및 대통령 제2집무실 세종 단계 이전 공약', after: '세종의사당 기본설계 착수 · 이전 상임위 범위는 추가 협의 중', source: '열린국회정보 의안 원문', url: 'https://open.assembly.go.kr/' }
      ],
      governor: [
        { title: '권력구조 · 지방분권 개헌', status: '등록된 시·도지사 기록 없음', statusType: 'empty', progress: 0, before: '국회 의제 중심 사안으로 확인된 시·도지사 공식 집행 기록 없음', after: '미확인 기록은 0점으로 집계하지 않으며, 공식 입장 확인 시 반영합니다.', source: '시·도지사협의회 자료 확인 대기', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { title: '국회 세종의사당 · 행정수도 이전', status: '지자체 공간 용역 착수', statusType: 'progress', progress: 55, before: '여의도·세종 연계 공간 재구조화 계획 수립 약속', after: '기초 타당성 용역비 12억 집행 · 국회 최종 이전 범위 확정 대기', source: '지자체 도시공간 계획 공고', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' }
      ]
    };

    const LOCAL_ISSUES = {
      '경기': {
        assembly: [{ title: '우리 동네 막차 연장 (심야 광역버스)', status: '부분 연장 · 조건 변경', statusType: 'changed', progress: 70, before: '수도권 광역버스 막차 새벽 1시(01:00)까지 연장 약속', after: '평일 00:20까지 시범 연장 · 주말 노선 제외 및 국비 분담 협의 중', source: '선거공보 p.6 · 국토위 회의록', url: 'https://open.assembly.go.kr/' }],
        governor: [{ title: '우리 동네 막차 연장 (심야 광역버스)', status: '평일 시범 운행 집행 완료', statusType: 'done', progress: 90, before: '수도권 출퇴근 심야 광역버스 12개 노선 확대 공약', after: '도비 48억 추경 편성 후 평일 00:20 운행 개시 (월 1.4만 명 이용)', source: '경기도 노선조정 공고', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' }]
      },
      '서울': {
        assembly: [{ title: '역세권 재건축 용적률 완화', status: '조건부 적용으로 변경', statusType: 'changed', progress: 50, before: '역세권 용적률 500% 일괄 상향 추진 약속', after: '공공기여 비율 25% 충족 단지에 한해 단계적 적용으로 선회', source: '선거공보 · 상임위 발언', url: 'https://record.assembly.go.kr/' }],
        governor: [{ title: '심야 자율주행 버스 노선 확대', status: '2개 노선 시범 운행 중', statusType: 'progress', progress: 75, before: '강남·도심권 심야 자율주행 버스 5개 노선 도입 공약', after: '2개 노선 시범 운행 개시 · 추가 3개 노선 안전성 검증 중', source: '서울시 교통정책 브리핑', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' }]
      },
      '부산': {
        assembly: [{ title: '해안선 침수 방지 차수벽 설치', status: '1차 구간 준공 완료', statusType: 'done', progress: 85, before: '해운대 일대 침수 방지 시설 국비 확보 및 조기 착공', after: '1차 구간 준공 확인 · 2차 구간 잔여 예산 심사 중', source: '국회 예산결산 자료', url: 'https://open.assembly.go.kr/' }],
        governor: [{ title: '북항 재개발 트램 노선 개통', status: '2단계 개통 2029년 순연', statusType: 'changed', progress: 45, before: '2027년 상반기 전 구간 동시 개통 약속', after: '지하 매설물 이설 지연으로 1단계 우선 개통, 2단계 2029년 조정', source: '부산시 공약이행계획서', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' }]
      }
    };

    const state = { role: params.get('role') === 'governor' ? 'governor' : 'assembly', region: '경기', revealed: {} };

    function renderIssueCard(item) {
      const badgeStyles = { changed: 'bg-cls-coralSoft text-cls-coral', progress: 'bg-cls-amberSoft text-amber-700', done: 'bg-cls-mintSoft text-cls-mint', empty: 'bg-slate-100 text-cls-muted' };
      const statusEmoji = item.statusType === 'done' ? '⭐ ' : item.statusType === 'changed' ? '🔄 ' : item.statusType === 'empty' ? '📭 ' : '🏃 ';
      const barColor = item.statusType === 'done' ? 'bg-cls-mint' : item.statusType === 'changed' ? 'bg-cls-coral' : 'bg-cls-amber';
      return `
        <div class="p-4 sm:p-5 rounded-2xl bg-slate-50/75 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)] space-y-3.5">
          <div class="flex items-start justify-between gap-2">
            <h3 class="text-[15px] font-black text-cls-ink leading-snug">${item.title}</h3>
            <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full shrink-0 shadow-xs ${badgeStyles[item.statusType]}">${statusEmoji}${item.status}</span>
          </div>
          ${item.statusType !== 'empty' ? `<div><div class="flex justify-between font-mono text-[10px] font-bold text-cls-muted mb-1"><span>공약 달성도</span><span>${item.progress}%</span></div><div class="h-2.5 w-full rounded-full bg-white shadow-inner overflow-hidden"><div class="h-full rounded-full ${barColor}" style="width: ${item.progress}%"></div></div></div>` : ''}
          <div class="space-y-2 text-xs">
            <div class="flex gap-2.5 items-baseline"><span class="font-extrabold text-cls-muted bg-white px-2 py-0.5 rounded-md shadow-xs shrink-0">처음 약속</span><span class="text-cls-sub font-medium">${item.before}</span></div>
            <div class="flex gap-2.5 items-baseline"><span class="font-extrabold text-cls-ink bg-cls-yellow/60 px-2 py-0.5 rounded-md shadow-xs shrink-0">현재 변화</span><span class="font-bold text-cls-ink">${item.after}</span></div>
          </div>
          <div class="pt-2.5 border-t border-slate-200/70 flex items-center justify-between gap-2 text-[11px]">
            <span class="text-cls-muted font-semibold truncate">📎 ${item.source}</span>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="soft-btn bg-white px-2.5 py-1 rounded-lg font-extrabold text-cls-sky shrink-0">원문 ↗</a>
          </div>
        </div>`;
    }

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleSubtitle').textContent = state.role === 'assembly' ? '국회의원' : '광역시도단체장';
      document.getElementById('goRankingLink').href = `politicians_ranking.html?role=${state.role}`;
      document.getElementById('mainSearchRoleInput').value = state.role;

      const list = TOP3_DATA[state.role];
      const allRevealed = list.every(x => state.revealed[x.id]);
      document.getElementById('toggleRevealAllBtn').textContent = allRevealed ? '🙈 다시 블러 처리하기' : '👀 블러 전체 해제하기';
      const medals = ['🥇 TOP 1', '🥈 TOP 2', '🥉 TOP 3'];

      document.getElementById('top3Grid').innerHTML = list.map((p, idx) => {
        const isOpen = Boolean(state.revealed[p.id]);
        return `
          <div class="board-card p-5 flex flex-col justify-between gap-4 overflow-visible">
            <div class="pin-dot" style="background: ${p.tone.pin};"></div>
            <button type="button" data-toggle-card="${p.id}" class="text-left focus:outline-none">
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-black px-2.5 py-1 rounded-full shadow-xs ${idx === 0 ? 'bg-cls-yellow text-cls-ink' : 'bg-slate-100 text-cls-ink'}">${medals[idx]}</span>
                <span class="text-[11px] font-bold text-cls-muted">${isOpen ? '확인됨 · 다시 가리기' : '눌러서 블러 해제'}</span>
              </div>
              <div class="relative w-full h-36 rounded-2xl overflow-hidden mb-3.5 flex items-center justify-center shadow-inner" style="background: linear-gradient(160deg, ${p.tone.bg} 0%, #F8FAFC 100%);">
                <div class="${isOpen ? 'portrait-clear' : 'portrait-blurred'} flex flex-col items-center justify-center w-full h-full">
                  <svg viewBox="0 0 80 80" class="w-20 h-20" fill="none"><circle cx="40" cy="29" r="14" fill="${p.tone.accent}" fill-opacity="0.32"/><path d="M16 68C16 54.745 26.745 44 40 44C53.255 44 64 54.745 64 68" stroke="${p.tone.accent}" stroke-opacity="0.38" stroke-width="6.5" stroke-linecap="round"/></svg>
                  <span class="text-[10px] font-extrabold text-cls-sub bg-white/90 px-2.5 py-0.5 rounded-full shadow-xs -mt-1">후보 얼굴 사진 영역</span>
                </div>
                ${!isOpen ? `<div class="absolute inset-0 bg-white/35 backdrop-blur-md flex flex-col items-center justify-center gap-2"><span class="w-9 h-9 rounded-2xl bg-cls-yellow text-cls-ink flex items-center justify-center shadow-md text-base font-black -rotate-3">?</span><span class="text-xs font-black text-cls-ink bg-white/95 px-3 py-1 rounded-full shadow-sm">누구일까요? 클릭!</span></div>` : ''}
              </div>
              <div class="${isOpen ? '' : 'blur-[5px] select-none'} transition-all duration-300">
                <div class="flex items-baseline gap-1.5"><span class="text-base font-black text-cls-ink">${p.name}</span><span class="text-xs font-bold text-cls-muted">${p.district}</span></div>
                <div class="text-xs font-black text-cls-coral mt-1">${p.changeSummary}</div>
                <p class="text-xs text-cls-sub font-medium mt-1.5 leading-relaxed">${p.keyDiff}</p>
              </div>
            </button>
            <div class="pt-3 border-t border-slate-100 text-[11px] font-bold text-cls-muted flex items-center justify-between gap-2">
              <span class="px-2 py-0.5 rounded-md bg-slate-100 text-cls-sub">${p.party}</span>
              ${isOpen ? `<a href="politicians_detail.html?id=${p.id}&role=${state.role}&from=main" class="font-extrabold text-cls-sky hover:underline">타임라인 보기 →</a>` : `<span class="truncate ml-2">${p.source}</span>`}
            </div>
          </div>`;
      }).join('');

      document.getElementById('nationalIssueList').innerHTML = (NATIONAL_ISSUES[state.role] || []).map(renderIssueCard).join('');
      const locByRegion = LOCAL_ISSUES[state.region] || LOCAL_ISSUES['경기'];
      document.getElementById('localIssueList').innerHTML = (locByRegion[state.role] || []).map(renderIssueCard).join('');
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; render(); return; }
      const cardBtn = e.target.closest('[data-toggle-card]');
      if (cardBtn) { const id = cardBtn.dataset.toggleCard; state.revealed[id] = !state.revealed[id]; render(); }
    });
    document.getElementById('toggleRevealAllBtn').addEventListener('click', () => {
      const list = TOP3_DATA[state.role];
      const allOpen = list.every(x => state.revealed[x.id]);
      list.forEach(x => { state.revealed[x.id] = !allOpen; });
      render();
    });
    document.getElementById('regionSelect').addEventListener('change', (e) => { state.region = e.target.value; render(); });
    function updateMainSearchPreview(raw) {
      const q = (raw || '').trim().toLowerCase();
      const box = document.getElementById('mainSearchPreview');
      if (!q) { box.classList.add('hidden'); box.innerHTML = ''; return; }
      const allTop = [...TOP3_DATA.assembly.map(x => ({...x, role: 'assembly'})), ...TOP3_DATA.governor.map(x => ({...x, role: 'governor'}))];
      const matches = allTop.filter(x => `${x.name} ${x.district} ${x.party} ${x.keyDiff}`.toLowerCase().includes(q));
      box.classList.remove('hidden');
      box.innerHTML = matches.length
        ? matches.map(m => `
            <a href="politicians_detail.html?id=${m.id}&role=${m.role}&from=main" class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 hover:bg-cls-yellowSoft/70 text-xs transition-colors">
              <div class="min-w-0">
                <span class="font-black text-cls-ink">${m.name}</span>
                <span class="text-cls-muted font-bold ml-1">${m.district} · ${m.party}</span>
                <div class="text-[11px] text-cls-sub truncate">${m.keyDiff}</div>
              </div>
              <span class="text-cls-sky font-extrabold shrink-0">타임라인 →</span>
            </a>`).join('')
        : `<div class="text-xs font-bold text-cls-muted py-1">메인 TOP 3 외 전체 인물 검색은 [검색] 버튼을 눌러 확인하세요.</div>`;
    }
    document.getElementById('mainSearchInput').addEventListener('input', (e) => updateMainSearchPreview(e.target.value));
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-main-chip]');
      if (chip) {
        const input = document.getElementById('mainSearchInput');
        input.value = chip.dataset.mainChip;
        updateMainSearchPreview(input.value);
      }
    });
    document.getElementById('alertSubscribeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const reg = document.getElementById('alertRegionSel').value;
      const em = document.getElementById('alertEmailInput').value.trim();
      const msg = document.getElementById('alertSubscribeMsg');
      msg.textContent = `✅ [${reg}] 지역 공약 변동 알림이 ${em}으로 등록되었습니다 (시연용).`;
      msg.classList.remove('hidden');
      e.target.reset();
    });
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
