// Django 연동 시 view context(JSON 또는 template loop)로 교체할 시연용 샘플 데이터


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
  document.getElementById('fullRankingDesc').textContent = isFlip ? '더불어민주당 · 국민의힘 통합 또는 정당별로 전체 순위를 확인할 수 있습니다.' : '판정 가능 10건 이상 · 추적 공약의 60% 이상 판정한 인물을 이행률 오름차순으로 표시합니다.';

  document.querySelectorAll('.full-party-btn').forEach(btn => {
    const active = btn.dataset.fullParty === state.party;
    btn.className = active ? 'full-party-btn px-3 py-1.5 rounded-lg text-xs font-black bg-white text-cls-ink shadow-xs transition-colors' : 'full-party-btn px-3 py-1.5 rounded-lg text-xs font-bold text-cls-muted hover:text-cls-ink transition-colors';
  });

  const q = state.query.trim().toLowerCase();
  let list = POLITICIANS[state.role].filter(p => (state.party === 'all' || p.party === state.party) && (!q || p.name.toLowerCase().includes(q) || p.district.toLowerCase().includes(q) || p.partyName.includes(q)));
  list = isFlip
    ? [...list].sort((a, b) => (b.flipCount - a.flipCount) || (b.flipRate - a.flipRate))
    : list.filter(p => p.qualifies).sort((a, b) => (a.fulfillRate - b.fulfillRate) || (a.doneCount - b.doneCount));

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
            <p class="text-xs text-cls-sub font-medium mt-1 truncate">${isFlip ? p.after : `${completionSummary(p)} · ${p.source}`}</p>
          </div>
        </div>
        <div class="sm:text-right shrink-0 pl-10 sm:pl-0">
          ${isFlip ? `
            <div class="text-base font-black text-cls-coral font-mono">말바꿈 ${p.flipCount}건 <span class="text-xs text-cls-muted font-bold">(${p.flipRate}%)</span></div>
            <div class="text-[11px] font-semibold text-cls-muted">비교 ${p.comparedCount}건 · 이행률 ${(p.fulfillRate?.toFixed(1) ?? '산출 대기')}%</div>
          ` : `
            <div class="flex sm:justify-end items-baseline gap-2">
              <span class="text-base font-black font-mono ${p.fulfillRate < 25 ? 'text-cls-coral' : 'text-amber-700'}">${(p.fulfillRate?.toFixed(1) ?? '산출 대기')}%</span>
              <span class="text-[11px] font-bold text-cls-muted">(${p.doneCount}/${p.assessedCount})</span>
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
