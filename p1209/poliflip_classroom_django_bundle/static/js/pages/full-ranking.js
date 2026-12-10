// Django 연동 시 view context(JSON 또는 template loop)로 교체할 시연용 샘플 데이터
    const POLITICIANS = {
      assembly: [
        { id: 'asm-d1', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 김가온', district: '경기 솔빛을', flipCount: 6, comparedCount: 20, flipRate: 30, fulfillRate: 22.0, doneCount: 4, totalPledges: 18, before: '청년 주거비 전원 월 15만 원 직접 지원 약속', after: '중위소득 80% 이하 월 10만 원 바우처로 축소 수정', source: '선거공보 p.4 · 상임위 회의록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-d2', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 이서연', district: '서울 은평병', flipCount: 5, comparedCount: 19, flipRate: 26, fulfillRate: 31.5, doneCount: 6, totalPledges: 19, before: '광역철도 신설역 2026년 착공 100% 국비 반영 공약', after: '지자체 50% 분담 조건으로 변경 및 예타 재검토', source: '선거공보 p.6 · 국토위 질의록', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-d3', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 박도윤', district: '인천 연수갑', flipCount: 4, comparedCount: 18, flipRate: 22, fulfillRate: 18.8, doneCount: 3, totalPledges: 16, before: '임기 내 공공산후조리원 2개소 무상 이용 도입', after: '1개소 민간 위탁 전환 및 소득 기준 차등 감면', source: '선거공보 p.9 · 예결위 심사자료', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-d4', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 정하늘', district: '광주 서구을', flipCount: 3, comparedCount: 16, flipRate: 19, fulfillRate: 26.7, doneCount: 4, totalPledges: 15, before: '지역 AI 창업펀드 500억 원 전액 국비 조성 약속', after: '민간 매칭 포함 200억 원 규모로 조정 발의', source: '선거공보 p.5 · 산자위 회의록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-d5', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 최민재', district: '대전 유성갑', flipCount: 2, comparedCount: 17, flipRate: 12, fulfillRate: 35.3, doneCount: 6, totalPledges: 17, before: '연구개발 특구 세액공제 10년 일괄 연장', after: '핵심 전략기술 분야 한정 5년 연장으로 선회', source: '선거공보 p.3 · 기재위 의안 원문', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-d6', role: 'assembly', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 윤지우', district: '전북 전주을', flipCount: 1, comparedCount: 15, flipRate: 7, fulfillRate: 46.7, doneCount: 7, totalPledges: 15, before: '농촌 기본소득 시범마을 5곳 지정 추진', after: '2곳 시범 운영 후 단계적 확대 검토로 조정', source: '선거공보 p.8 · 농해수위 회의록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-p1', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 한준서', district: '서울 마포갑', flipCount: 5, comparedCount: 18, flipRate: 28, fulfillRate: 20.0, doneCount: 3, totalPledges: 15, before: '역세권 용적률 500% 일괄 상향 및 규제 전면 폐지', after: '공공기여 25% 충족 단지에 한해 조건부 적용', source: '선거공보 p.7 · 정책 토론회 속기록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-p2', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 강시우', district: '부산 해운대병', flipCount: 5, comparedCount: 21, flipRate: 24, fulfillRate: 28.6, doneCount: 6, totalPledges: 21, before: '특구 법인세 5년 전액 면제 법안 임기 첫해 통과', after: '3년 100%, 2년 50% 감면으로 수정 발의 후 계류', source: '선거공보 p.3 · 의안 원문', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-p3', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 송유진', district: '대구 수성갑', flipCount: 4, comparedCount: 19, flipRate: 21, fulfillRate: 16.7, doneCount: 3, totalPledges: 18, before: '도심 군부대 이전 부지 전 구역 공원화 약속', after: '상업·주거 복합개발 40% 포함 계획으로 선회', source: '선거공보 p.5 · 국방위 회의록', url: 'https://record.assembly.go.kr/' },
        { id: 'asm-p4', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 오태양', district: '경남 창원성산', flipCount: 3, comparedCount: 17, flipRate: 18, fulfillRate: 23.5, doneCount: 4, totalPledges: 17, before: '국가산단 노후 설비 교체 보조금 100% 국비 지원', after: '저리 융자 이차보전 방식으로 전환 추진', source: '선거공보 p.6 · 산자위 예산안', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-p5', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 임채원', district: '충북 청주상당', flipCount: 2, comparedCount: 16, flipRate: 13, fulfillRate: 37.5, doneCount: 6, totalPledges: 16, before: '공항 복합터미널 2027년 완공 조기 추진', after: '민자 적격성 조사 지연으로 2029년 순연', source: '선거공보 p.4 · 국토위 보고서', url: 'https://open.assembly.go.kr/' },
        { id: 'asm-p6', role: 'assembly', party: 'ppp', partyName: '국민의힘', name: '가상 의원 배현우', district: '강원 춘천갑', flipCount: 1, comparedCount: 14, flipRate: 7, fulfillRate: 42.9, doneCount: 6, totalPledges: 14, before: '호수권 친환경 트램 전 구간 국비 건설', after: 'BRT 우선 도입 후 단계적 트램 전환 검토', source: '선거공보 p.8 · 지자체 협의록', url: 'https://record.assembly.go.kr/' }
      ],
      governor: [
        { id: 'gov-d1', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 서민호', district: '경기도지사', flipCount: 4, comparedCount: 18, flipRate: 22, fulfillRate: 27.8, doneCount: 5, totalPledges: 18, before: '시내버스 전 도민 단계적 무료화 추진 공약', after: '청년·어르신 교통비 환급 패스 모델로 전환', source: '도정 공약집 · 교통국 브리핑', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-d2', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 문지혜', district: '광주광역시장', flipCount: 3, comparedCount: 16, flipRate: 19, fulfillRate: 25.0, doneCount: 4, totalPledges: 16, before: '도시철도 2호선 전 구간 2026년 동시 개통', after: '지반 보강 공사로 2단계 구간 2028년 순연', source: '시정 공약이행계획서 · 시의회 보고', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-d3', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 유성훈', district: '전라남도지사', flipCount: 3, comparedCount: 19, flipRate: 16, fulfillRate: 31.6, doneCount: 6, totalPledges: 19, before: '해상풍력 이익공유 연금 전 군민 월 10만 원 지급', after: '발전소 인접 3개 시군 우선 시범 지급으로 축소', source: '도정 공약집 · 에너지국 공고', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-d4', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 장수빈', district: '전북특별자치도지사', flipCount: 2, comparedCount: 15, flipRate: 13, fulfillRate: 33.3, doneCount: 5, totalPledges: 15, before: '새만금 스마트팜 단지 임기 내 300ha 조성', after: '기반 시설 예산 조정으로 150ha 1차 조성 변경', source: '공약이행평가 보고서', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-d5', role: 'governor', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 백현진', district: '제주특별자치도지사', flipCount: 1, comparedCount: 14, flipRate: 7, fulfillRate: 42.9, doneCount: 6, totalPledges: 14, before: '도심 트램 도입 및 대중교통 전용지구 전면 확대', after: '관광 혼잡 구간 한정 시범지구 운영으로 조정', source: '도정 교통정책 브리핑', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p1', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 권도현', district: '서울특별시장', flipCount: 4, comparedCount: 22, flipRate: 18, fulfillRate: 27.3, doneCount: 6, totalPledges: 22, before: '간선도로 혼잡통행료 단계적 확대 도입 약속', after: '물가 부담 고려해 현행 구간 유지로 입장 선회', source: '선거 토론회 · 시정 발표문', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p2', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 신예린', district: '부산광역시장', flipCount: 3, comparedCount: 15, flipRate: 20, fulfillRate: 20.0, doneCount: 3, totalPledges: 15, before: '북항 트램 2027년 상반기 전 구간 동시 개통', after: '매설물 이설 지연으로 2단계 2029년으로 순연', source: '부산시 공약이행계획서', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p3', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 조재민', district: '인천광역시장', flipCount: 3, comparedCount: 17, flipRate: 18, fulfillRate: 29.4, doneCount: 5, totalPledges: 17, before: '제물포 르네상스 원도심 전 구역 공공개발 추진', after: '민간 복합개발 비중 60%로 계획 변경', source: '시정 공약 점검 자료', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p4', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 남궁윤', district: '대전광역시장', flipCount: 2, comparedCount: 16, flipRate: 13, fulfillRate: 31.3, doneCount: 5, totalPledges: 16, before: '나노·반도체 국가산단 2026년 조기 착공 공약', after: '토지 보상 절차 연장으로 2028년 착공 조정', source: '시의회 시정질문 회의록', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' },
        { id: 'gov-p5', role: 'governor', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 황세준', district: '경상남도지사', flipCount: 1, comparedCount: 15, flipRate: 7, fulfillRate: 40.0, doneCount: 6, totalPledges: 15, before: '우주항공 복합도시 특별법 연내 원안 통과', after: '부처 협의 반영해 단계적 지원안으로 수정', source: '도정 브리핑 · 공약집', url: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2' }
      ]
    };

    const params = new URLSearchParams(window.location.search);
    const state = {
      role: params.get('role') === 'governor' ? 'governor' : 'assembly',
      metric: params.get('metric') === 'fulfillment' ? 'fulfillment' : 'flipflop',
      party: 'all',
      query: params.get('q') || ''
    };

    function rankBadgeHtml(idx) {
      if (idx === 0) return '<span class="w-7 h-7 rounded-xl bg-cls-yellow text-cls-ink font-black text-xs flex items-center justify-center shrink-0 shadow-xs">1</span>';
      if (idx === 1) return '<span class="w-7 h-7 rounded-xl bg-slate-200 text-cls-ink font-black text-xs flex items-center justify-center shrink-0">2</span>';
      if (idx === 2) return '<span class="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-black text-xs flex items-center justify-center shrink-0">3</span>';
      return `<span class="w-7 h-7 rounded-xl bg-slate-100 text-cls-muted font-extrabold text-xs flex items-center justify-center shrink-0">${idx + 1}</span>`;
    }

    function render() {
      const isFlip = state.metric === 'flipflop';
      const roleLabel = state.role === 'assembly' ? '국회의원' : '광역시도단체장';
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('backToRankingLink').href = `politicians_ranking.html?role=${state.role}`;

      document.getElementById('fullTabFlip').className = isFlip ? 'px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black bg-cls-yellow text-cls-ink shadow-xs transition-colors' : 'px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-cls-sub hover:text-cls-ink transition-colors';
      document.getElementById('fullTabFulfill').className = !isFlip ? 'px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black bg-cls-yellow text-cls-ink shadow-xs transition-colors' : 'px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-cls-sub hover:text-cls-ink transition-colors';

      document.getElementById('fullRankingPin').className = `pin-dot ${isFlip ? 'bg-cls-coral' : 'bg-cls-sky'}`;
      const badge = document.getElementById('fullRankingBadge');
      badge.className = isFlip ? 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-cls-coralSoft text-cls-coral' : 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-cls-skySoft text-cls-sky';
      badge.textContent = isFlip ? `🔄 ${roleLabel} 전체 순위 · 말바꿈 빈도` : `📉 ${roleLabel} 전체 순위 · 공약이행률`;

      document.getElementById('fullRankingTitle').textContent = isFlip ? `${roleLabel} [ 말바꿈 빈번한 순 ] 전체 순위` : `${roleLabel} [ 공약이행률 낮은 순 ] 전체 순위`;
      document.getElementById('fullRankingDesc').textContent = isFlip ? '더불어민주당 · 국민의힘 통합 또는 정당별로 전체 순위를 확인할 수 있습니다.' : '검증 보류 대상을 제외하고 공약이행률이 낮은 순서대로 정렬했습니다.';

      document.querySelectorAll('.full-party-btn').forEach(btn => {
        const active = btn.dataset.fullParty === state.party;
        btn.className = active ? 'full-party-btn px-3 py-1.5 rounded-lg text-xs font-black bg-white text-cls-ink shadow-xs transition-colors' : 'full-party-btn px-3 py-1.5 rounded-lg text-xs font-bold text-cls-muted hover:text-cls-ink transition-colors';
      });

      const q = state.query.trim().toLowerCase();
      let list = POLITICIANS[state.role].filter(p => (state.party === 'all' || p.party === state.party) && (!q || p.name.toLowerCase().includes(q) || p.district.toLowerCase().includes(q) || p.partyName.includes(q)));
      list = isFlip
        ? [...list].sort((a, b) => (b.flipCount - a.flipCount) || (b.flipRate - a.flipRate))
        : [...list].sort((a, b) => (a.fulfillRate - b.fulfillRate) || (a.doneCount - b.doneCount));

      document.getElementById('fullResultCount').textContent = `총 ${list.length}명 표시 중`;
      document.getElementById('fullRankingList').innerHTML = list.length ? list.map((p, idx) => {
        const partyPill = p.party === 'dpk' ? 'bg-cls-dpkSoft text-cls-dpk' : 'bg-cls-pppSoft text-cls-ppp';
        const barColor = p.fulfillRate < 25 ? 'bg-cls-coral' : p.fulfillRate < 35 ? 'bg-cls-amber' : 'bg-cls-mint';
        return `
          <a href="politicians_detail.html?id=${p.id}&role=${p.role}&from=full&metric=${state.metric}" class="rank-row w-full text-left bg-slate-50/70 hover:bg-white rounded-2xl p-4 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-start sm:items-center gap-3 min-w-0">
              ${rankBadgeHtml(idx)}
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md ${partyPill}">${p.partyName}</span>
                  <span class="text-sm sm:text-base font-black text-cls-ink">${p.name}</span>
                  <span class="text-xs font-bold text-cls-muted">${p.district}</span>
                </div>
                <p class="text-xs text-cls-sub font-medium mt-1 truncate">${isFlip ? p.after : `완료 ${p.doneCount}건 / 전체 ${p.totalPledges}건 · ${p.source}`}</p>
              </div>
            </div>
            <div class="sm:text-right shrink-0 pl-10 sm:pl-0">
              ${isFlip ? `
                <div class="text-base font-black text-cls-coral font-mono">말바꿈 ${p.flipCount}건 <span class="text-xs text-cls-muted font-bold">(${p.flipRate}%)</span></div>
                <div class="text-[11px] font-semibold text-cls-muted">비교 ${p.comparedCount}건 · 이행률 ${p.fulfillRate.toFixed(1)}%</div>
              ` : `
                <div class="flex sm:justify-end items-baseline gap-2">
                  <span class="text-base font-black font-mono ${p.fulfillRate < 25 ? 'text-cls-coral' : 'text-amber-700'}">${p.fulfillRate.toFixed(1)}%</span>
                  <span class="text-[11px] font-bold text-cls-muted">(${p.doneCount}/${p.totalPledges})</span>
                </div>
                <div class="h-2 w-36 rounded-full bg-slate-200/80 overflow-hidden mt-1.5"><div class="h-full rounded-full ${barColor}" style="width: ${Math.min(100, Math.max(4, p.fulfillRate))}%"></div></div>
              `}
            </div>
          </a>`;
      }).join('') : `<div class="text-center py-10 text-xs font-bold text-cls-muted bg-slate-50 rounded-2xl">검색 조건에 맞는 정치인이 없습니다.</div>`;
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; render(); return; }
      const metricBtn = e.target.closest('[data-set-full-metric]');
      if (metricBtn) { state.metric = metricBtn.dataset.setFullMetric; render(); return; }
      const partyBtn = e.target.closest('[data-full-party]');
      if (partyBtn) { state.party = partyBtn.dataset.fullParty; render(); }
    });
    document.getElementById('fullSearchInput').addEventListener('input', (e) => { state.query = e.target.value; render(); });
    if (state.query) document.getElementById('fullSearchInput').value = state.query;
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
