// Django 연동 시 view context(JSON 또는 template loop)로 교체할 시연용 샘플 데이터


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
            <div class="text-[11px] font-semibold text-cls-muted">${completionSummary(p)}</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <span class="text-sm font-black font-mono ${p.fulfillRate < 25 ? 'text-cls-coral' : 'text-amber-700'}">${(p.fulfillRate?.toFixed(1) ?? '산출 대기')}%</span>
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

  const fulfillDpk = dpkList.filter(p => p.qualifies).sort((a, b) => (a.fulfillRate - b.fulfillRate) || (a.doneCount - b.doneCount));
  const fulfillPpp = pppList.filter(p => p.qualifies).sort((a, b) => (a.fulfillRate - b.fulfillRate) || (a.doneCount - b.doneCount));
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
