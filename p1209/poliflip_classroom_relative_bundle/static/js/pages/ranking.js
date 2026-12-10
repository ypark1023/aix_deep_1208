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

    const VERIFICATION_HOLD = {
      assembly: [
        { id: 'hold-a1', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 임도현', district: '경기 안양동안갑', reasonTag: '재보궐 취임 6개월 미만', detail: '최근 보궐선거 당선으로 공약 이행 평가 최소 기간(6개월) 미충족 — 차기 정기 집계 시 반영 예정', expected: '2027년 상반기 편입 예정' },
        { id: 'hold-a2', party: 'ppp', partyName: '국민의힘', name: '가상 의원 최서윤', district: '경북 포항남울릉', reasonTag: '선거공보 원문 대조 중', detail: '선관위 공개 공약집 세부 예산 항목과 상임위 회의록 교차 확인 진행 중 (미확인 항목 0점 처리 안 함)', expected: '원문 확인 완료 즉시 반영' },
        { id: 'hold-a3', party: 'dpk', partyName: '더불어민주당', name: '가상 의원 노태현', district: '서울 노원병', reasonTag: '공약 세부지표 미공개', detail: '정량 달성 기준(목표 연도·예산)이 명시되지 않은 선언형 공약 비중이 60% 초과해 의원실 질의 회신 대기 중', expected: '공식 회신 접수 후 재산정' },
        { id: 'hold-a4', party: 'ppp', partyName: '국민의힘', name: '가상 의원 정유나', district: '울산 남구갑', reasonTag: '법안 계류 · 소관부처 확인 중', detail: '대표 발의 법안과 지역 사업 예산 매칭 여부를 국회사무처·지자체 공고와 대조 검토 중', expected: '12월 말 검증 완료 예정' }
      ],
      governor: [
        { id: 'hold-g1', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 홍지훈', district: '대구광역시장', reasonTag: '직무대행 · 보궐 예정', detail: '단체장 권한대행 체제로 신규 공약 이행률 순위 산정에서 보류 처리', expected: '보궐선거 이후 신규 집계' },
        { id: 'hold-g2', party: 'dpk', partyName: '더불어민주당', name: '가상 단체장 안소희', district: '충청남도지사(샘플)', reasonTag: '연간 이행평가서 미공시', detail: '해당 반기 자체 공약이행평가서 공식 게시 전으로, 확인된 분기 자료만 아카이브 보관 중', expected: '공시 자료 등록 후 반영' },
        { id: 'hold-g3', party: 'ppp', partyName: '국민의힘', name: '가상 단체장 김태우', district: '세종특별자치시장', reasonTag: '중앙부처 협의 사업 보류', detail: '행정수도 특별법 후속 조치와 연동된 핵심 공약 4건의 국비 확정 대기 중으로 순위 집계 유보', expected: '예산 확정 공고 후 반영' }
      ]
    };

    const params = new URLSearchParams(window.location.search);
    const state = { role: params.get('role') === 'governor' ? 'governor' : 'assembly', holdParty: 'all', query: '' };

    function rankBadgeHtml(idx) {
      if (idx === 0) return '<span class="w-7 h-7 rounded-xl bg-cls-yellow text-cls-ink font-black text-xs flex items-center justify-center shrink-0 shadow-xs">1</span>';
      if (idx === 1) return '<span class="w-7 h-7 rounded-xl bg-slate-200 text-cls-ink font-black text-xs flex items-center justify-center shrink-0">2</span>';
      if (idx === 2) return '<span class="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-black text-xs flex items-center justify-center shrink-0">3</span>';
      return `<span class="w-7 h-7 rounded-xl bg-slate-100 text-cls-muted font-extrabold text-xs flex items-center justify-center shrink-0">${idx + 1}</span>`;
    }

    function renderFlipRow(p, idx) {
      return `
        <a href="politicians_detail.html?id=${p.id}&role=${p.role}&from=ranking" class="rank-row w-full text-left bg-white rounded-2xl p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] border border-slate-100/80 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            ${rankBadgeHtml(idx)}
            <div class="min-w-0">
              <div class="flex items-baseline gap-1.5 flex-wrap">
                <span class="text-sm font-black text-cls-ink truncate">${p.name}</span>
                <span class="text-[11px] font-bold text-cls-muted shrink-0">${p.district}</span>
              </div>
              <p class="text-[11px] text-cls-sub font-medium truncate mt-0.5">${p.after}</p>
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-sm font-black text-cls-coral font-mono">${p.flipCount}건</div>
            <div class="text-[10px] font-bold text-cls-muted">${p.comparedCount}건 중 ${p.flipRate}%</div>
          </div>
        </a>`;
    }

    function renderFulfillRow(p, idx) {
      const barColor = p.fulfillRate < 25 ? 'bg-cls-coral' : p.fulfillRate < 35 ? 'bg-cls-amber' : 'bg-cls-mint';
      return `
        <a href="politicians_detail.html?id=${p.id}&role=${p.role}&from=ranking" class="rank-row block w-full text-left bg-white rounded-2xl p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] border border-slate-100/80 space-y-2">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              ${rankBadgeHtml(idx)}
              <div class="min-w-0">
                <div class="flex items-baseline gap-1.5 flex-wrap">
                  <span class="text-sm font-black text-cls-ink truncate">${p.name}</span>
                  <span class="text-[11px] font-bold text-cls-muted shrink-0">${p.district}</span>
                </div>
                <div class="text-[11px] font-semibold text-cls-muted">완료 ${p.doneCount}건 / 전체 ${p.totalPledges}건</div>
              </div>
            </div>
            <div class="text-right shrink-0">
              <span class="text-sm font-black font-mono ${p.fulfillRate < 25 ? 'text-cls-coral' : 'text-amber-700'}">${p.fulfillRate.toFixed(1)}%</span>
            </div>
          </div>
          <div class="h-2 w-full rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full ${barColor}" style="width: ${Math.min(100, Math.max(4, p.fulfillRate))}%"></div></div>
        </a>`;
    }

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('rankingRoleTitle').textContent = state.role === 'assembly' ? '국회의원' : '광역시도단체장';
      document.getElementById('fullFlipLink').href = `politicians_full_ranking.html?metric=flipflop&role=${state.role}`;
      document.getElementById('fullFulfillLink').href = `politicians_full_ranking.html?metric=fulfillment&role=${state.role}`;

      document.getElementById('rankSearchRoleInput').value = state.role;
      const q = state.query.trim().toLowerCase();
      const clearRankBtn = document.getElementById('clearRankingSearchBtn');
      clearRankBtn.classList.toggle('hidden', !q);
      clearRankBtn.classList.toggle('flex', Boolean(q));

      const roleList = POLITICIANS[state.role].filter(p => !q || `${p.name} ${p.district} ${p.partyName} ${p.before} ${p.after}`.toLowerCase().includes(q));
      const statusEl = document.getElementById('rankingSearchStatus');
      if (q) {
        statusEl.classList.remove('hidden');
        statusEl.textContent = `"${state.query}" 검색 결과: 순위 대상 ${roleList.length}명 일치`;
      } else {
        statusEl.classList.add('hidden');
      }

      const dpkList = roleList.filter(p => p.party === 'dpk');
      const pppList = roleList.filter(p => p.party === 'ppp');
      const emptyCard = '<div class="text-center py-6 text-xs font-bold text-cls-muted bg-white/80 rounded-2xl">검색 조건에 맞는 인물이 없습니다.</div>';

      const flipDpk = [...dpkList].sort((a, b) => (b.flipCount - a.flipCount) || (b.flipRate - a.flipRate));
      const flipPpp = [...pppList].sort((a, b) => (b.flipCount - a.flipCount) || (b.flipRate - a.flipRate));
      document.getElementById('flipDpkMeta').textContent = `검증 ${flipDpk.length}명`;
      document.getElementById('flipPppMeta').textContent = `검증 ${flipPpp.length}명`;
      document.getElementById('flipDpkList').innerHTML = flipDpk.length ? flipDpk.slice(0, 4).map(renderFlipRow).join('') : emptyCard;
      document.getElementById('flipPppList').innerHTML = flipPpp.length ? flipPpp.slice(0, 4).map(renderFlipRow).join('') : emptyCard;

      const fulfillDpk = [...dpkList].sort((a, b) => (a.fulfillRate - b.fulfillRate) || (a.doneCount - b.doneCount));
      const fulfillPpp = [...pppList].sort((a, b) => (a.fulfillRate - b.fulfillRate) || (a.doneCount - b.doneCount));
      document.getElementById('fulfillDpkMeta').textContent = fulfillDpk.length ? `평균 ${(fulfillDpk.reduce((s, x) => s + x.fulfillRate, 0) / fulfillDpk.length).toFixed(1)}%` : '0명';
      document.getElementById('fulfillPppMeta').textContent = fulfillPpp.length ? `평균 ${(fulfillPpp.reduce((s, x) => s + x.fulfillRate, 0) / fulfillPpp.length).toFixed(1)}%` : '0명';
      document.getElementById('fulfillDpkList').innerHTML = fulfillDpk.length ? fulfillDpk.slice(0, 4).map(renderFulfillRow).join('') : emptyCard;
      document.getElementById('fulfillPppList').innerHTML = fulfillPpp.length ? fulfillPpp.slice(0, 4).map(renderFulfillRow).join('') : emptyCard;

      document.querySelectorAll('.hold-filter-btn').forEach(btn => {
        const active = btn.dataset.holdParty === state.holdParty;
        btn.className = active ? 'hold-filter-btn px-3 py-1 rounded-lg text-xs font-black bg-white text-cls-ink shadow-xs transition-colors' : 'hold-filter-btn px-3 py-1 rounded-lg text-xs font-bold text-cls-muted hover:text-cls-ink transition-colors';
      });
      const holds = (VERIFICATION_HOLD[state.role] || []).filter(item => (state.holdParty === 'all' || item.party === state.holdParty) && (!q || `${item.name} ${item.district} ${item.partyName} ${item.reasonTag} ${item.detail}`.toLowerCase().includes(q)));
      document.getElementById('holdList').innerHTML = holds.length ? holds.map(item => {
        const partyStyle = item.party === 'dpk' ? 'bg-cls-dpkSoft text-cls-dpk' : 'bg-cls-pppSoft text-cls-ppp';
        return `
          <div class="p-4 rounded-2xl bg-cls-yellowSoft/55 border border-amber-200/70 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md ${partyStyle}">${item.partyName}</span>
                <span class="text-sm font-black text-cls-ink">${item.name}</span>
                <span class="text-[11px] font-bold text-cls-muted">${item.district}</span>
              </div>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cls-amberSoft text-amber-800 shrink-0">${item.reasonTag}</span>
            </div>
            <p class="text-xs text-cls-sub font-medium leading-relaxed">${item.detail}</p>
            <div class="text-[11px] font-bold text-amber-800/90 flex items-center gap-1"><span>🗓️</span><span>${item.expected}</span></div>
          </div>`;
      }).join('') : `<div class="col-span-full text-center py-6 text-xs font-bold text-cls-muted bg-slate-50 rounded-2xl">선택한 정당의 검증 보류 대상이 없습니다.</div>`;
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; render(); return; }
      const holdBtn = e.target.closest('[data-hold-party]');
      if (holdBtn) { state.holdParty = holdBtn.dataset.holdParty; render(); }
    });
    document.getElementById('rankingSearchInput').addEventListener('input', (e) => {
      state.query = e.target.value;
      render();
    });
    document.getElementById('clearRankingSearchBtn').addEventListener('click', () => {
      state.query = '';
      document.getElementById('rankingSearchInput').value = '';
      render();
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
