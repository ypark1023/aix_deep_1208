

const STORAGE_KEY_LIKES = 'gongyak_pol_question_checks_v1';


function buildTimelineAndEvidence(p) {
  const isAsm = p.role === 'assembly';
  const pledgeSite = `sample_sources.html#${p.id}-before`;
  const recordSite = `sample_sources.html#${p.id}-after`;
  const newsQuery = encodeURIComponent(`${p.district} 공약 이행`);
  const newsUrl1 = `https://search.naver.com/search.naver?where=news&query=${newsQuery}`;
  const newsUrl2 = `https://www.yna.co.kr/search/index?query=${newsQuery}`;

  return {
    baseQuestions: 60 + p.flipCount * 4,
    timeline: [
      { date: isAsm ? '2024.03.28' : '2022.05.20', stage: '최초 공약 발표', stageType: 'initial', headline: `${p.district} 공식 선거공보 공약 등재`, quote: `"${p.before}"`, note: '가상 자료의 최초 약속입니다.', refLabel: '최초 예시 대목', refUrl: pledgeSite },
      { date: '2026.09.18', stage: '후속 문구 · 판정 보류', stageType: 'changed', headline: isAsm ? '후속 입장 예시' : '후속 계획 예시', quote: `"${p.after}"`, note: `실제 발언의 날짜·문맥·원문 위치 확인 전에는 변경을 확정할 수 없습니다.`, refLabel: '후속 예시 대목', refUrl: recordSite }
    ],
    evidences: [
      { type: 'pledge', badge: '📘 선거공보 · 공약집', pageTag: p.source.split('·')[0].trim(), title: `${p.name} (${p.district}) 공식 공약집 원문`, source: '중앙선거관리위원회 정책·공약마당', date: isAsm ? '2024.03.28' : '2022.05.20', excerpt: p.before, url: pledgeSite },
      { type: 'pledge', badge: isAsm ? '📑 국회 회의록' : '📑 공약이행계획서', pageTag: isAsm ? '원문 미등록' : '지자체 공고', title: `${p.district} 핵심 공약 추진 경과 및 발언 원문`, source: isAsm ? '국회회의록 빅데이터 · 열린국회정보' : '지자체 공약이행평가 공시', date: '2026.09.18', excerpt: p.after, url: recordSite },
      { type: 'news', badge: '📰 언론기사', outlet: '팩트체크 리포트 (샘플)', title: `[공약점검] ${p.district} 핵심 공약, 발표 당시와 무엇이 달라졌나`, source: '네이버 뉴스 아카이브 검색 연결', date: '2026.09.19', excerpt: `"${p.before}" 공약이 최근 "${p.after}" 방향으로 선회하면서 지역 유권자 사이에서 이행률 논란이 이어지고 있다.`, url: newsUrl1 },
      { type: 'news', badge: '📰 언론기사', outlet: '정책 브리핑 보도 (샘플)', title: `${p.partyName} ${p.name}, 공약 이행률 ${(p.fulfillRate?.toFixed(1) ?? '산출 대기')}%… 남은 임기 과제는`, source: '연합뉴스 기사 검색 연결', date: '2026.11.04', excerpt: `전체 ${p.totalPledges}건 중 완료 ${p.doneCount}건으로 집계됐으며, 말바꿈 지적 사례 ${p.flipCount}건에 대한 해명과 후속 입법이 주목된다.`, url: newsUrl2 }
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
  document.getElementById('detailFulfillStat').textContent = `${(p.fulfillRate?.toFixed(1) ?? '산출 대기')}%`;
  document.getElementById('detailFulfillSub').textContent = completionSummary(p) + (p.qualifies ? '' : ' · 순위 기준 미달');
  document.getElementById('detailBeforeText').textContent = p.before;
  document.getElementById('detailAfterText').textContent = p.after;

  const { baseQuestions, timeline, evidences } = buildTimelineAndEvidence(p);
  for (const [index, side] of ['Before', 'After'].entries()) {
    const step = timeline[index];
    const label = document.getElementById('detail' + side + 'Source');
    const link = document.createElement('a');
    link.href = step.refUrl;
    link.textContent = '예시 대목 열기 ↗';
    link.className = 'font-bold text-cls-sky underline';
    const location = index === 0 ? p.source.split('·')[0].trim() : '실제 원문 위치 미등록';
    label.replaceChildren('시연 날짜 ' + step.date + ' · ' + location + ' · ', link);
  }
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
        <div class="flex items-center justify-between"><span class="text-[10px] font-black px-2 py-0.5 rounded-md bg-cls-ink text-white">시연 문서</span><span class="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-cls-yellow text-cls-ink">${ev.pageTag}</span></div>
        <div class="space-y-1.5 my-1"><div class="h-2 w-4/5 rounded-full bg-slate-200"></div><div class="h-2 w-3/5 rounded-full bg-slate-200/80"></div><div class="h-2 w-2/3 rounded-full bg-blue-200/90"></div></div>
        <div class="flex items-center justify-between text-[10px] font-bold text-cls-sub"><span>${ev.date}</span><span class="text-cls-sky font-black">예시 대목 열기 ↗</span></div>
      </div>` : `
      <div class="relative h-32 rounded-xl overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 p-3.5 flex flex-col justify-between text-white">
        <div class="flex items-center justify-between"><span class="text-[10px] font-black px-2 py-0.5 rounded-md bg-cls-coral text-white">NEWS</span><span class="text-[10px] font-bold text-slate-300">${ev.outlet}</span></div>
        <div class="text-xs font-black leading-snug line-clamp-2 text-white/95">${ev.title}</div>
        <div class="flex items-center justify-between text-[10px] font-bold text-slate-300"><span>${ev.date}</span><span class="text-cls-yellow font-black">관련 기사 검색 ↗</span></div>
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
