const STORAGE_REBUTTALS = 'gongyak_official_rebuttals_v1';
    function safeLoad(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
    function safeSave(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

    const SEED_REBUTTALS = [
      {
        id: 'reb-a1', role: 'assembly', party: 'dpk', partyName: '더불어민주당',
        polId: 'asm-d1', polName: '가상 의원 김가온', district: '경기 솔빛을', date: '2026.12.02',
        recordedChange: '청년 주거비 전원 월 15만 원 직접 지원 → 중위소득 80% 이하 월 10만 원 바우처로 수정',
        statement: '기재부 및 지자체 재정 추계 협의 과정에서 보편 지급 시 연간 420억 원이 소요되어 1단계로 중위소득 80% 이하 청년 대상 바우처로 우선 도입했습니다. 2027년 추경에서 지원 단가 인상과 대상 확대를 단계적으로 추진할 계획입니다.',
        docLabel: '의원실 공식 설명자료 (샘플)', docUrl: 'https://open.assembly.go.kr/'
      },
      {
        id: 'reb-a2', role: 'assembly', party: 'ppp', partyName: '국민의힘',
        polId: 'asm-p1', polName: '가상 의원 한준서', district: '서울 마포갑', date: '2026.11.27',
        recordedChange: '역세권 용적률 500% 일괄 상향 → 공공기여 25% 충족 단지 조건부 적용',
        statement: '국토교통부 도시정비 기본지침과 서울시 조례상 기반시설 확충 없이는 일괄 상향이 불가능하다는 검토 의견을 반영했습니다. 대신 공공기여 비율 내 임대주택·생활SOC 선택권을 조합에 부여해 실질 사업성을 보전했습니다.',
        docLabel: '국토위 질의 보충자료 (샘플)', docUrl: 'https://record.assembly.go.kr/'
      },
      {
        id: 'reb-g1', role: 'governor', party: 'dpk', partyName: '더불어민주당',
        polId: 'gov-d1', polName: '가상 단체장 서민호', district: '경기도지사', date: '2026.12.01',
        recordedChange: '시내버스 전 도민 무료화 → 청년·어르신 교통비 환급 패스 전환',
        statement: '시내버스 전면 무료화 시 운송업계 손실보전금 급증 우려가 제기되어, 도민 체감 혜택을 유지하면서도 재정 건전성을 지키는 환급 패스 모델로 개편했습니다. 환급 상한은 내년도 예산에서 추가 상향할 예정입니다.',
        docLabel: '경기도 교통국 공식 브리핑 (샘플)', docUrl: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2'
      },
      {
        id: 'reb-g2', role: 'governor', party: 'ppp', partyName: '국민의힘',
        polId: 'gov-p2', polName: '가상 단체장 신예린', district: '부산광역시장', date: '2026.11.20',
        recordedChange: '북항 트램 2027년 전 구간 동시 개통 → 2단계 2029년 순연',
        statement: '지하 전력구 및 상수도관 이설 공사 안전성 검증 기간이 14개월 추가 소요되면서 불가피하게 1·2단계 분리 개통을 결정했습니다. 핵심 환승 구간인 1단계는 원래 약속대로 2027년 시운전을 완료합니다.',
        docLabel: '부산시 공정 조정 공고 (샘플)', docUrl: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2'
      }
    ];

    const state = { role: 'assembly', party: 'all', query: '', custom: safeLoad(STORAGE_REBUTTALS, []) };

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('rebuttalRoleLabel').textContent = state.role === 'assembly' ? '국회의원' : '광역시도단체장';

      document.querySelectorAll('.reb-party-btn').forEach(btn => {
        const active = btn.dataset.rebParty === state.party;
        btn.className = active ? 'reb-party-btn px-3 py-1 rounded-lg text-xs font-black bg-white text-cls-ink shadow-xs transition-colors' : 'reb-party-btn px-3 py-1 rounded-lg text-xs font-bold text-cls-muted hover:text-cls-ink transition-colors';
      });

      const q = state.query.trim().toLowerCase();
      const list = [...state.custom, ...SEED_REBUTTALS].filter(x =>
        x.role === state.role &&
        (state.party === 'all' || x.party === state.party) &&
        (!q || `${x.polName} ${x.district} ${x.recordedChange} ${x.statement}`.toLowerCase().includes(q))
      );

      document.getElementById('rebuttalList').innerHTML = list.length ? list.map(item => {
        const isDpk = item.party === 'dpk';
        const partyPill = isDpk ? 'bg-cls-dpkSoft text-cls-dpk' : 'bg-cls-pppSoft text-cls-ppp';
        const pinCls = isDpk ? 'bg-cls-dpk' : 'bg-cls-ppp';
        return `
          <article class="board-card p-5 sm:p-6 space-y-4 overflow-visible">
            <div class="pin-dot ${pinCls}"></div>
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${partyPill}">${item.partyName}</span>
                <span class="text-base font-black text-cls-ink">${item.polName}</span>
                <span class="text-xs font-bold text-cls-muted">${item.district}</span>
              </div>
              <div class="flex items-center gap-2 text-[11px] font-bold text-cls-muted">
                <span>접수일 ${item.date}</span>
                ${item.polId ? `<a href="politicians_detail.html?id=${item.polId}&role=${item.role}" class="text-cls-sky font-extrabold hover:underline">타임라인 보기 →</a>` : ''}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 rounded-2xl bg-cls-coralSoft/45 border border-rose-100 space-y-1.5">
                <span class="inline-flex text-[11px] font-black text-cls-coral">📌 기록된 공약 변경 내용</span>
                <p class="text-xs sm:text-sm font-bold text-cls-ink leading-relaxed">${item.recordedChange}</p>
              </div>
              <div class="p-4 rounded-2xl bg-cls-skySoft/55 border border-blue-100 space-y-1.5">
                <span class="inline-flex text-[11px] font-black text-cls-sky">⚖️ 의원실 · 지자체 공식 반론 원문</span>
                <p class="text-xs sm:text-sm font-semibold text-cls-sub leading-relaxed">${item.statement}</p>
              </div>
            </div>

            <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span class="text-cls-muted font-semibold">📎 ${item.docLabel}</span>
              ${item.docUrl ? `<a href="${item.docUrl}" target="_blank" rel="noopener noreferrer" class="soft-btn bg-white px-3 py-1 rounded-xl font-extrabold text-cls-sky">근거 원문 ↗</a>` : ''}
            </div>
          </article>
        `;
      }).join('') : '<div class="board-card p-10 text-center text-xs font-bold text-cls-muted">검색 조건에 맞는 공식 반론 기록이 없습니다.</div>';
    }

    const openM = () => { const m = document.getElementById('rebuttalModal'); m.classList.remove('hidden'); m.classList.add('flex'); };
    const closeM = () => { const m = document.getElementById('rebuttalModal'); m.classList.add('hidden'); m.classList.remove('flex'); };

    document.addEventListener('click', (e) => {
      const rBtn = e.target.closest('[data-set-role]');
      if (rBtn) { state.role = rBtn.dataset.setRole; render(); return; }
      const pBtn = e.target.closest('[data-reb-party]');
      if (pBtn) { state.party = pBtn.dataset.rebParty; render(); }
    });
    document.getElementById('rebuttalSearchInput').addEventListener('input', (e) => { state.query = e.target.value; render(); });
    document.getElementById('openRebuttalModalBtn').addEventListener('click', openM);
    document.getElementById('closeRebModalBtn').addEventListener('click', closeM);
    document.getElementById('cancelRebBtn').addEventListener('click', closeM);
    document.getElementById('rebuttalModal').addEventListener('click', (e) => { if (e.target.id === 'rebuttalModal') closeM(); });
    document.getElementById('rebuttalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const party = document.getElementById('rebPartySelect').value;
      state.custom.unshift({
        id: 'reb-custom-' + Date.now(), role: state.role, party,
        partyName: party === 'dpk' ? '더불어민주당' : '국민의힘',
        polName: document.getElementById('rebPolName').value.trim(),
        district: '공식 접수 샘플', date: '2026.12.08',
        recordedChange: document.getElementById('rebRecordInput').value.trim(),
        statement: document.getElementById('rebStatementInput').value.trim(),
        docLabel: '제출된 공식 반론 자료',
        docUrl: document.getElementById('rebDocUrlInput').value.trim()
      });
      safeSave(STORAGE_REBUTTALS, state.custom);
      e.target.reset();
      closeM();
      render();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeM(); });
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
