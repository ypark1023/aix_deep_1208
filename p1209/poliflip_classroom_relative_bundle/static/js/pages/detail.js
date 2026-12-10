const POLITICIANS = {
      assembly: [
        { id: 'asm-d1', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 김가온', region: '경기', district: '경기 솔빛을', flipCount: 6, comparedCount: 20, flipRate: 30, fulfillRate: 22.0, doneCount: 4, totalPledges: 18, before: '청년 주거비 전원 월 15만 원 직접 지원 약속', after: '중위소득 80% 이하 월 10만 원 바우처로 축소 수정', source: '선거공보 p.4 · 상임위 회의록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-d2', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 이서연', region: '서울', district: '서울 은평병', flipCount: 5, comparedCount: 19, flipRate: 26, fulfillRate: 31.5, doneCount: 6, totalPledges: 19, before: '광역철도 신설역 2026년 착공 100% 국비 반영 공약', after: '지자체 50% 분담 조건으로 변경 및 예타 재검토', source: '선거공보 p.6 · 국토위 질의록', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-d3', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 박도윤', region: '인천', district: '인천 연수갑', flipCount: 4, comparedCount: 18, flipRate: 22, fulfillRate: 18.8, doneCount: 3, totalPledges: 16, before: '임기 내 공공산후조리원 2개소 무상 이용 도입', after: '1개소 민간 위탁 전환 및 소득 기준 차등 감면', source: '선거공보 p.9 · 예결위 심사자료', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-d4', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 정하늘', region: '광주', district: '광주 서구을', flipCount: 3, comparedCount: 16, flipRate: 19, fulfillRate: 26.7, doneCount: 4, totalPledges: 15, before: '지역 AI 창업펀드 500억 원 전액 국비 조성 약속', after: '민간 매칭 포함 200억 원 규모로 조정 발의', source: '선거공보 p.5 · 산자위 회의록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-p1', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 한준서', region: '서울', district: '서울 마포갑', flipCount: 5, comparedCount: 18, flipRate: 28, fulfillRate: 20.0, doneCount: 3, totalPledges: 15, before: '역세권 용적률 500% 일괄 상향 및 규제 전면 폐지', after: '공공기여 25% 충족 단지에 한해 조건부 적용', source: '선거공보 p.7 · 정책 토론회 속기록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-p2', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 강시우', region: '부산', district: '부산 해운대병', flipCount: 5, comparedCount: 21, flipRate: 24, fulfillRate: 28.6, doneCount: 6, totalPledges: 21, before: '특구 법인세 5년 전액 면제 법안 임기 첫해 통과', after: '3년 100%, 2년 50% 감면으로 수정 발의 후 계류', source: '선거공보 p.3 · 의안 원문', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-p3', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 송유진', region: '대구', district: '대구 수성갑', flipCount: 4, comparedCount: 19, flipRate: 21, fulfillRate: 16.7, doneCount: 3, totalPledges: 18, before: '도심 군부대 이전 부지 전 구역 공원화 약속', after: '상업·주거 복합개발 40% 포함 계획으로 선회', source: '선거공보 p.5 · 국방위 회의록', url: 'https://record.assembly.go.kr/' }
      ],
      governor: [
        { id: 'gov-d1', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 서민호', region: '경기', district: '경기도지사', flipCount: 4, comparedCount: 18, flipRate: 22, fulfillRate: 27.8, doneCount: 5, totalPledges: 18, before: '시내버스 전 도민 단계적 무료화 추진 공약', after: '청년·어르신 교통비 환급 패스 모델로 전환', source: '도정 공약집 · 교통국 브리핑', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-d2', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 문지혜', region: '광주', district: '광주광역시장', flipCount: 3, comparedCount: 16, flipRate: 19, fulfillRate: 25.0, doneCount: 4, totalPledges: 16, before: '도시철도 2호선 전 구간 2026년 동시 개통', after: '지반 보강 공사로 2단계 구간 2028년 순연', source: '시정 공약이행계획서 · 시의회 보고', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p1', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 권도현', region: '서울', district: '서울특별시장', flipCount: 4, comparedCount: 22, flipRate: 18, fulfillRate: 27.3, doneCount: 6, totalPledges: 22, before: '간선도로 혼잡통행료 단계적 확대 도입 약속', after: '물가 부담 고려해 현행 구간 유지로 입장 선회', source: '선거 토론회 · 시정 발표문', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p2', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 신예린', region: '부산', district: '부산광역시장', flipCount: 3, comparedCount: 15, flipRate: 20, fulfillRate: 20.0, doneCount: 3, totalPledges: 15, before: '북항 트램 2027년 상반기 전 구간 동시 개통', after: '매설물 이설 지연으로 2단계 2029년으로 순연', source: '부산시 공약이행계획서', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' }
      ]
    };

    const STORAGE_KEY_LIKES = 'gongyak_pol_question_checks_v1';

    function safeLoad(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
      catch (e) { return fallback; }
    }
    function safeSave(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function buildTimelineAndEvidence(p) {
      const isAsm = p.role === 'assembly';
      const pledgeSite = isAsm
        ? 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR10'
        : 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2';
      const recordSite = isAsm ? 'https://record.assembly.go.kr/' : 'https://open.assembly.go.kr/';
      const newsQuery = encodeURIComponent(`${p.district} 공약 이행`);
      const newsUrl1 = `https://search.naver.com/search.naver?where=news&query=${newsQuery}`;
      const newsUrl2 = `https://www.yna.co.kr/search/index?query=${newsQuery}`;

      return {
        baseQuestions: 60 + p.flipCount * 4,
        timeline: [
          { date: isAsm ? '2024.03.28' : '2022.05.20', stage: '최초 공약 발표', stageType: 'initial', headline: `${p.district} 공식 선거공보 공약 등재`, quote: `"${p.before}"`, note: '선관위 제출 공식 선거공보 및 정책 공약집에 핵심 대표 공약으로 명시됨.', refLabel: isAsm ? '선거공보 원문' : '공식 공약집 원문', refUrl: pledgeSite },
          { date: isAsm ? '2025.04.14' : '2024.06.11', stage: '입장 변화 · 조건 추가', stageType: 'shift', headline: isAsm ? '상임위 질의 및 정책 토론회 발언 변화' : '지자체 예산 추계 반영 후 추진 방식 조정', quote: '재정 여건 및 관계 부처 협의를 이유로 전면 시행 대신 단계적·선별적 적용 필요성 언급', note: '기존 공약의 대상 범위와 지원 규모가 축소되기 시작한 시점.', refLabel: isAsm ? '국회 회의록' : '지자체 브리핑 자료', refUrl: recordSite },
          { date: '2026.09.18', stage: '공식 수정 · 말바꿈 확정', stageType: 'changed', headline: isAsm ? '수정 법안 발의 및 공식 입장 발표' : '공약이행계획서 변경 공고 확정', quote: `"${p.after}"`, note: `최초 공약 대비 핵심 조건이 변경되어 말바꿈 기록(${p.flipCount}건 중 대표 사례)으로 등재됨.`, refLabel: '언론 보도 확인', refUrl: newsUrl1 }
        ],
        evidences: [
          { type: 'pledge', badge: '📘 선거공보 · 공약집', pageTag: p.source.split('·')[0].trim(), title: `${p.name} (${p.district}) 공식 공약집 원문`, source: '중앙선거관리위원회 정책·공약마당', date: isAsm ? '2024.03.28' : '2022.05.20', excerpt: p.before, url: pledgeSite },
          { type: 'pledge', badge: isAsm ? '📑 국회 회의록' : '📑 공약이행계획서', pageTag: isAsm ? '속기록 대조' : '지자체 공고', title: `${p.district} 핵심 공약 추진 경과 및 발언 원문`, source: isAsm ? '국회회의록 빅데이터 · 열린국회정보' : '지자체 공약이행평가 공시', date: isAsm ? '2025.04.14' : '2024.06.11', excerpt: p.after, url: recordSite },
          { type: 'news', badge: '📰 언론기사', outlet: '팩트체크 리포트 (샘플)', title: `[공약점검] ${p.district} 핵심 공약, 발표 당시와 무엇이 달라졌나`, source: '네이버 뉴스 아카이브 검색 연결', date: '2026.09.19', excerpt: `"${p.before}" 공약이 최근 "${p.after}" 방향으로 선회하면서 지역 유권자 사이에서 이행률 논란이 이어지고 있다.`, url: newsUrl1 },
          { type: 'news', badge: '📰 언론기사', outlet: '정책 브리핑 보도 (샘플)', title: `${p.partyName} ${p.name}, 공약 이행률 ${p.fulfillRate.toFixed(1)}%… 남은 임기 과제는`, source: '연합뉴스 기사 검색 연결', date: '2026.11.04', excerpt: `전체 ${p.totalPledges}건 중 완료 ${p.doneCount}건으로 집계됐으며, 말바꿈 지적 사례 ${p.flipCount}건에 대한 해명과 후속 입법이 주목된다.`, url: newsUrl2 }
        ]
      };
    }

    const params = new URLSearchParams(window.location.search);
    const fromPage = params.get('from') || 'ranking';
    const metricParam = params.get('metric') || 'flipflop';
    const allPols = [...POLITICIANS.assembly, ...POLITICIANS.governor];
    const initialPol = allPols.find(x => x.id === params.get('id')) || POLITICIANS[params.get('role') === 'governor' ? 'governor' : 'assembly'][0];
    const state = {
      role: initialPol.role,
      selectedId: initialPol.id,
      evFilter: 'all',
      questionChecks: safeLoad(STORAGE_KEY_LIKES, {})
    };

    function getCurrentPol() {
      const roleList = POLITICIANS[state.role];
      let p = roleList.find(x => x.id === state.selectedId);
      if (!p) { p = roleList[0]; state.selectedId = p.id; }
      return p;
    }

    function syncPopupCheckUI(checked) {
      const card = document.getElementById('qCheckCard');
      const prompt = document.getElementById('qBoardPrompt');
      const goBtn = document.getElementById('qGoBoardBtn');
      if (checked) {
        card.className = 'flex items-start gap-3 p-4 rounded-2xl border-2 border-cls-yellow bg-cls-yellowSoft/70 cursor-pointer transition-all select-none';
        prompt.classList.remove('hidden');
        goBtn.className = 'soft-btn bg-cls-yellow text-cls-ink px-4 py-2.5 rounded-xl text-xs font-black inline-flex items-center gap-1.5 transition-colors';
      } else {
        card.className = 'flex items-start gap-3 p-4 rounded-2xl border-2 border-slate-200 bg-white cursor-pointer transition-all select-none hover:border-cls-yellow';
        prompt.classList.add('hidden');
        goBtn.className = 'soft-btn bg-slate-200 text-slate-400 pointer-events-none px-4 py-2.5 rounded-xl text-xs font-black inline-flex items-center gap-1.5 transition-colors';
      }
    }

    function openQuestionPopup() {
      const p = getCurrentPol();
      const boardUrl = `politicians_board.html?role=${p.role}&region=${encodeURIComponent(p.region)}&pol=${p.id}`;
      document.getElementById('qPopupPolMeta').textContent = `${p.partyName} · ${p.name} (${p.district})`;
      document.getElementById('qPopupSummary').textContent = `${p.before} → ${p.after}`;
      document.getElementById('qGoBoardBtn').href = boardUrl;

      const isChecked = Boolean(state.questionChecks[p.id]);
      const checkbox = document.getElementById('qConfirmCheck');
      checkbox.checked = isChecked;
      syncPopupCheckUI(isChecked);

      const modal = document.getElementById('questionPopupModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeQuestionPopup() {
      const modal = document.getElementById('questionPopupModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';

      const p = getCurrentPol();

      const backLink = document.getElementById('detailBackLink');
      const backLabel = document.getElementById('detailBackLabel');
      if (fromPage === 'full') { backLink.href = `politicians_full_ranking.html?role=${state.role}&metric=${metricParam}`; backLabel.textContent = '전체 순위로 돌아가기'; }
      else if (fromPage === 'board') { backLink.href = `politicians_board.html?role=${state.role}&region=${encodeURIComponent(p.region)}`; backLabel.textContent = '우리 동네 게시판으로 돌아가기'; }
      else if (fromPage === 'main') { backLink.href = `politicians_main.html?role=${state.role}`; backLabel.textContent = '메인으로 돌아가기'; }
      else { backLink.href = `politicians_ranking.html?role=${state.role}`; backLabel.textContent = '순위 보드로 돌아가기'; }

      const boardUrl = `politicians_board.html?role=${p.role}&region=${encodeURIComponent(p.region)}&pol=${p.id}`;
      document.getElementById('goBoardTopLink').href = boardUrl;

      const isDpk = p.party === 'dpk';
      const accent = isDpk ? '#1D4ED8' : '#DC2626';
      document.getElementById('detailPin').className = `pin-dot ${isDpk ? 'bg-cls-dpk' : 'bg-cls-ppp'}`;
      const avatar = document.getElementById('detailAvatar');
      avatar.className = `w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${isDpk ? 'bg-cls-dpkSoft' : 'bg-cls-pppSoft'}`;
      avatar.innerHTML = `<svg viewBox="0 0 80 80" class="w-14 h-14" fill="none"><circle cx="40" cy="29" r="14" fill="${accent}" fill-opacity="0.32"/><path d="M16 68C16 54.745 26.745 44 40 44C53.255 44 64 54.745 64 68" stroke="${accent}" stroke-opacity="0.45" stroke-width="6.5" stroke-linecap="round"/></svg>`;

      document.getElementById('detailBadges').innerHTML =
        (isDpk ? '<span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-cls-dpkSoft text-cls-dpk">더불어민주당</span>' : '<span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-cls-pppSoft text-cls-ppp">국민의힘</span>') +
        `<span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 text-cls-sub">${state.role === 'assembly' ? '국회의원' : '광역시도단체장'}</span>`;

      document.getElementById('detailName').textContent = p.name;
      document.getElementById('detailDistrict').textContent = `${p.district} · 시연용 가상 샘플`;
      document.getElementById('detailFlipStat').textContent = `${p.flipCount}건 (${p.flipRate}%)`;
      document.getElementById('detailFlipSub').textContent = `비교 대상 ${p.comparedCount}건 기준`;
      document.getElementById('detailFulfillStat').textContent = `${p.fulfillRate.toFixed(1)}%`;
      document.getElementById('detailFulfillSub').textContent = `완료 ${p.doneCount}건 / 전체 ${p.totalPledges}건`;
      document.getElementById('detailBeforeText').textContent = p.before;
      document.getElementById('detailAfterText').textContent = p.after;

      const { baseQuestions, timeline, evidences } = buildTimelineAndEvidence(p);
      document.getElementById('timelineCountBadge').textContent = `총 ${timeline.length}단계 변화 기록`;

      document.getElementById('detailTimelineList').innerHTML = timeline.map((step, idx) => {
        const dotStyle = step.stageType === 'initial' ? 'bg-cls-sky ring-4 ring-blue-100' : step.stageType === 'shift' ? 'bg-cls-amber ring-4 ring-amber-100' : 'bg-cls-coral ring-4 ring-rose-100';
        const badgeStyle = step.stageType === 'initial' ? 'bg-cls-skySoft text-cls-sky' : step.stageType === 'shift' ? 'bg-cls-amberSoft text-amber-800' : 'bg-cls-coralSoft text-cls-coral';
        const cardBorder = step.stageType === 'changed' ? 'bg-cls-coralSoft/40 border-rose-200/80' : 'bg-slate-50/80 border-slate-100';
        return `
          <div class="relative">
            <span class="absolute -left-[37px] top-4 w-4 h-4 rounded-full ${dotStyle}" aria-hidden="true"></span>
            <div class="p-4 sm:p-5 rounded-2xl border ${cardBorder} space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-mono text-xs font-black text-cls-ink bg-white px-2.5 py-0.5 rounded-lg shadow-xs">${step.date}</span>
                  <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${badgeStyle}">STEP ${idx + 1} · ${step.stage}</span>
                </div>
                <a href="${step.refUrl}" target="_blank" rel="noopener noreferrer" class="soft-btn bg-white px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-cls-sky">${step.refLabel} ↗</a>
              </div>
              <h3 class="text-sm sm:text-base font-black text-cls-ink">${step.headline}</h3>
              <p class="text-xs sm:text-sm font-bold text-cls-ink bg-white/90 px-3.5 py-2.5 rounded-xl border border-slate-100 leading-relaxed">${step.quote}</p>
              <p class="text-xs text-cls-sub font-medium">${step.note}</p>
            </div>
          </div>`;
      }).join('');

      const isChecked = Boolean(state.questionChecks[p.id]);
      const qCount = baseQuestions + (isChecked ? 1 : 0);
      const pct = Math.min(100, Math.round((qCount / 100) * 100));
      document.getElementById('polQuestionTotal').textContent = qCount;
      document.getElementById('timelineProgressText').textContent = `${qCount} / 100명 (${pct}%)`;
      document.getElementById('timelineProgressBar').style.width = `${pct}%`;
      document.getElementById('timelineQuestionStatus').textContent = isChecked ? '✅ 질문 동참 완료' : '100명 달성 시 공식 질의';
      document.getElementById('questionBtnIcon').textContent = isChecked ? '🙌' : '🙋';
      document.getElementById('questionBtnLabel').textContent = isChecked ? '질문 동참 완료' : '질문하기';

      document.querySelectorAll('.ev-filter-btn').forEach(btn => {
        const active = btn.dataset.evFilter === state.evFilter;
        btn.className = active ? 'ev-filter-btn px-3 py-1 rounded-lg text-xs font-black bg-white text-cls-ink shadow-xs transition-colors' : 'ev-filter-btn px-3 py-1 rounded-lg text-xs font-bold text-cls-muted hover:text-cls-ink transition-colors';
      });

      const filteredEv = evidences.filter(ev => state.evFilter === 'all' ? true : ev.type === state.evFilter);
      document.getElementById('detailEvidenceGrid').innerHTML = filteredEv.map(ev => {
        const isPledge = ev.type === 'pledge';
        const thumbVisual = isPledge ? `
          <div class="relative h-32 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 via-white to-amber-50 border border-slate-200/80 p-3.5 flex flex-col justify-between">
            <div class="flex items-center justify-between"><span class="text-[10px] font-black px-2 py-0.5 rounded-md bg-cls-ink text-white">OFFICIAL DOC</span><span class="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-cls-yellow text-cls-ink">${ev.pageTag}</span></div>
            <div class="space-y-1.5 my-1"><div class="h-2 w-4/5 rounded-full bg-slate-200"></div><div class="h-2 w-3/5 rounded-full bg-slate-200/80"></div><div class="h-2 w-2/3 rounded-full bg-blue-200/90"></div></div>
            <div class="flex items-center justify-between text-[10px] font-bold text-cls-sub"><span>${ev.date}</span><span class="text-cls-sky font-black">원문 열기 ↗</span></div>
          </div>` : `
          <div class="relative h-32 rounded-xl overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 p-3.5 flex flex-col justify-between text-white">
            <div class="flex items-center justify-between"><span class="text-[10px] font-black px-2 py-0.5 rounded-md bg-cls-coral text-white">NEWS</span><span class="text-[10px] font-bold text-slate-300">${ev.outlet}</span></div>
            <div class="text-xs font-black leading-snug line-clamp-2 text-white/95">${ev.title}</div>
            <div class="flex items-center justify-between text-[10px] font-bold text-slate-300"><span>${ev.date}</span><span class="text-cls-yellow font-black">기사 보기 ↗</span></div>
          </div>`;
        return `
          <a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="thumb-card block rounded-2xl bg-white border border-slate-100 p-3.5 shadow-[0_3px_12px_rgba(15,23,42,0.05)] space-y-3">
            ${thumbVisual}
            <div class="space-y-1.5">
              <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-extrabold ${isPledge ? 'text-cls-sky' : 'text-cls-coral'}">${ev.badge}</span><span class="text-[10px] font-bold text-cls-muted">${ev.date}</span></div>
              <h3 class="text-sm font-black text-cls-ink leading-snug">${ev.title}</h3>
              <p class="text-xs text-cls-sub font-medium leading-relaxed line-clamp-2">${ev.excerpt}</p>
              <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-cls-muted"><span class="truncate">${ev.source}</span><span class="text-cls-sky font-extrabold shrink-0 ml-2">링크 ↗</span></div>
            </div>
          </a>`;
      }).join('');
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; state.selectedId = POLITICIANS[state.role][0].id; state.evFilter = 'all'; render(); return; }
      const stepBtn = e.target.closest('[data-step-pol]');
      if (stepBtn) {
        const list = POLITICIANS[state.role];
        const curIdx = list.findIndex(x => x.id === state.selectedId);
        state.selectedId = list[(curIdx + Number(stepBtn.dataset.stepPol) + list.length) % list.length].id;
        state.evFilter = 'all';
        render();
        return;
      }
      const evBtn = e.target.closest('[data-ev-filter]');
      if (evBtn) { state.evFilter = evBtn.dataset.evFilter; render(); }
    });

    document.getElementById('openQuestionPopupBtn').addEventListener('click', openQuestionPopup);
    document.getElementById('closeQPopupBtn').addEventListener('click', closeQuestionPopup);
    document.getElementById('qStayBtn').addEventListener('click', closeQuestionPopup);
    document.getElementById('questionPopupModal').addEventListener('click', (e) => { if (e.target.id === 'questionPopupModal') closeQuestionPopup(); });
    document.getElementById('qConfirmCheck').addEventListener('change', (e) => {
      const p = getCurrentPol();
      const checked = e.target.checked;
      state.questionChecks[p.id] = checked;
      safeSave(STORAGE_KEY_LIKES, state.questionChecks);
      syncPopupCheckUI(checked);
      render();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeQuestionPopup(); });
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
