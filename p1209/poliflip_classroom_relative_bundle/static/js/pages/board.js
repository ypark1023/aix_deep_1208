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

    const STORAGE_KEY_POSTS = 'gongyak_town_board_posts_v1';
    const STORAGE_KEY_VOTES = 'gongyak_town_board_votes_v1';

    function safeLoad(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
      catch (e) { return fallback; }
    }
    function safeSave(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    const SEED_POSTS = [
      {
        id: 'seed-a1', role: 'assembly', region: '경기', district: '경기 솔빛을',
        polId: 'asm-d1', polName: '가상 의원 김가온', party: 'dpk', partyName: '더불어민주당',
        stepStage: '공식 수정 · 말바꿈 확정', stepDate: '2026.09.18',
        title: '청년 주거비 전원 월 15만 원 공약이 중위소득 80% 이하 월 10만 원으로 축소된 이유를 밝혀주세요',
        body: '선거공보 4페이지에는 소득 기준 없이 지역 청년 전원 월 15만 원 지원을 약속하셨습니다. 축소된 예산 추계 근거와 향후 원안 복구 계획이 있는지 공식 답변을 요청합니다.',
        votes: 112, status: 'reached', createdAt: '2시간 전'
      },
      {
        id: 'seed-a2', role: 'assembly', region: '서울', district: '서울 마포갑',
        polId: 'asm-p1', polName: '가상 의원 한준서', party: 'ppp', partyName: '국민의힘',
        stepStage: '입장 변화 · 조건 추가', stepDate: '2025.04.14',
        title: '역세권 용적률 500% 일괄 상향 공약에 공공기여 25% 조건이 새로 붙은 경위가 궁금합니다',
        body: '재건축 조합원 부담이 크게 늘어나는 조건이 추가되었는데, 선거 당시 토론회 발언과 달라진 이유를 지역 주민 설명회에서 투명하게 공개해 주세요.',
        votes: 86, status: 'open', createdAt: '5시간 전'
      },
      {
        id: 'seed-a3', role: 'assembly', region: '부산', district: '부산 해운대병',
        polId: 'asm-p2', polName: '가상 의원 강시우', party: 'ppp', partyName: '국민의힘',
        stepStage: '공식 수정 · 말바꿈 확정', stepDate: '2026.09.18',
        title: '특구 법인세 5년 전액 면제 법안 수정 발의 후 계류 상태, 올해 본회의 처리 계획은?',
        body: '임기 첫해 통과를 약속했던 법안이 3년 100%, 2년 50% 감면으로 수정된 뒤 소위에 머물러 있습니다. 지역 기업들을 위한 구체적 통과 일정을 답변해 주세요.',
        votes: 134, status: 'answered', createdAt: '1일 전',
        answerText: '[의원실 답변 샘플] 기재부 세수 추계 협의 과정에서 감면 구간을 단계 조정하였으며, 이번 정기국회 조세소위 재상정을 추진 중입니다.'
      },
      {
        id: 'seed-a4', role: 'assembly', region: '인천', district: '인천 연수갑',
        polId: 'asm-d3', polName: '가상 의원 박도윤', party: 'dpk', partyName: '더불어민주당',
        stepStage: '공식 수정 · 말바꿈 확정', stepDate: '2026.09.18',
        title: '공공산후조리원 2개소 무상 이용 공약이 1개소 민간 위탁으로 바뀐 배경을 설명해 주세요',
        body: '신혼부부 유권자들이 가장 기대했던 공약입니다. 2호점 부지 확보 여부와 소득 기준 완화 계획을 공개해 주세요.',
        votes: 64, status: 'open', createdAt: '2일 전'
      },
      {
        id: 'seed-g1', role: 'governor', region: '경기', district: '경기도지사',
        polId: 'gov-d1', polName: '가상 단체장 서민호', party: 'dpk', partyName: '더불어민주당',
        stepStage: '공식 수정 · 말바꿈 확정', stepDate: '2026.09.18',
        title: '시내버스 전 도민 무료화 공약을 교통비 환급 패스로 전환한 재정 근거 공개 요청',
        body: '환급 패스 전환으로 제외되는 일반 직장인 통근자 지원 방안과 단계적 무료화 로드맵이 여전히 유효한지 답변을 부탁드립니다.',
        votes: 108, status: 'reached', createdAt: '3시간 전'
      },
      {
        id: 'seed-g2', role: 'governor', region: '서울', district: '서울특별시장',
        polId: 'gov-p1', polName: '가상 단체장 권도현', party: 'ppp', partyName: '국민의힘',
        stepStage: '입장 변화 · 조건 추가', stepDate: '2024.06.11',
        title: '간선도로 혼잡통행료 확대 보류 결정, 도심 교통 혼잡 대안은 무엇인가요?',
        body: '물가 부담을 이유로 현행 유지로 선회한 만큼, 출퇴근 시간대 버스 전용차로 및 지하철 증차 대책을 구체적으로 알려주세요.',
        votes: 73, status: 'open', createdAt: '1일 전'
      },
      {
        id: 'seed-g3', role: 'governor', region: '부산', district: '부산광역시장',
        polId: 'gov-p2', polName: '가상 단체장 신예린', party: 'ppp', partyName: '국민의힘',
        stepStage: '공식 수정 · 말바꿈 확정', stepDate: '2026.09.18',
        title: '북항 트램 2단계 개통이 2027년에서 2029년으로 2년 순연된 세부 공정표 공개 청원',
        body: '지하 매설물 이설 지연 외에 추가 예산 확보에 차질이 없는지, 1단계 구간 개통 일정은 지켜지는지 공식 답변을 요청합니다.',
        votes: 121, status: 'answered', createdAt: '2일 전',
        answerText: '[시청 교통국 답변 샘플] 1단계 구간은 2027년 하반기 시운전을 목표로 공정을 유지 중이며, 2단계 상세 공정표는 시 누리집에 월별 공개하겠습니다.'
      }
    ];

    const params = new URLSearchParams(window.location.search);
    const state = {
      role: params.get('role') === 'governor' ? 'governor' : 'assembly',
      region: params.get('region') || 'all',
      status: 'all',
      sort: 'votes',
      votedMap: safeLoad(STORAGE_KEY_VOTES, {}),
      customPosts: safeLoad(STORAGE_KEY_POSTS, [])
    };

    function getMergedPosts() {
      const all = [...state.customPosts, ...SEED_POSTS].filter(p => p.role === state.role);
      return all.map(p => {
        const toggled = Boolean(state.votedMap[p.id]);
        const baseVoted = Boolean(p.voted);
        const isVoted = baseVoted ? !toggled : toggled;
        const delta = baseVoted ? (toggled ? -1 : 0) : (toggled ? 1 : 0);
        const votes = Math.max(0, p.votes + delta);
        const computedStatus = p.status === 'answered' ? 'answered' : (votes >= 100 ? 'reached' : 'open');
        return { ...p, votes, isVoted, computedStatus };
      });
    }

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('boardRoleLabel').textContent = state.role === 'assembly' ? '국회의원' : '광역시도단체장';

      document.querySelectorAll('.region-btn').forEach(btn => {
        const active = btn.dataset.region === state.region;
        btn.className = active
          ? 'region-btn px-3 py-1 rounded-xl text-xs font-black bg-cls-yellow text-cls-ink shadow-xs transition-colors'
          : 'region-btn px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 text-cls-sub hover:bg-slate-200/70 transition-colors';
      });

      const allRolePosts = getMergedPosts();
      document.getElementById('kpiTotalPosts').textContent = `${allRolePosts.length}건`;
      document.getElementById('kpiReachedPosts').textContent = `${allRolePosts.filter(p => p.computedStatus === 'reached').length}건`;
      document.getElementById('kpiAnsweredPosts').textContent = `${allRolePosts.filter(p => p.computedStatus === 'answered').length}건`;

      let filtered = allRolePosts.filter(p => {
        const matchReg = state.region === 'all' || p.region === state.region;
        const matchSt = state.status === 'all' || p.computedStatus === state.status;
        return matchReg && matchSt;
      });
      if (state.sort === 'votes') {
        filtered.sort((a, b) => b.votes - a.votes);
      }

      document.getElementById('petitionList').innerHTML = filtered.length ? filtered.map(p => {
        const isDpk = p.party === 'dpk';
        const partyPill = isDpk ? 'bg-cls-dpkSoft text-cls-dpk' : 'bg-cls-pppSoft text-cls-ppp';
        const pinColor = isDpk ? 'bg-cls-dpk' : 'bg-cls-ppp';
        const thumbBg = isDpk ? 'from-blue-50 to-slate-50 border-blue-100' : 'from-rose-50 to-slate-50 border-rose-100';
        const accentHex = isDpk ? '#1D4ED8' : '#DC2626';
        const statusMeta = p.computedStatus === 'answered'
          ? { cls: 'bg-cls-mintSoft text-cls-mint', label: '✅ 답변 완료' }
          : p.computedStatus === 'reached'
            ? { cls: 'bg-cls-coralSoft text-cls-coral', label: '🔥 100명 달성' }
            : { cls: 'bg-cls-skySoft text-cls-sky', label: '🗣️ 모집 중' };
        const pct = Math.min(100, Math.round((p.votes / 100) * 100));
        const barColor = p.computedStatus === 'answered' ? 'bg-cls-mint' : p.computedStatus === 'reached' ? 'bg-cls-coral' : 'bg-cls-sky';
        const voteBtnCls = p.isVoted
          ? 'soft-btn bg-cls-yellow text-cls-ink px-3.5 py-2 rounded-2xl text-xs font-black inline-flex items-center justify-center gap-1.5 pop-bump flex-1'
          : 'soft-btn bg-white text-cls-ink hover:bg-cls-yellowSoft px-3.5 py-2 rounded-2xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 flex-1';

        return `
          <article class="board-card petition-card p-5 flex flex-col justify-between gap-4 overflow-visible">
            <div class="pin-dot ${pinColor}"></div>

            <div class="space-y-3.5">
              <!-- 상단: 의원 얼굴 썸네일 자리 + 기본 정보 -->
              <div class="flex items-start gap-3.5">
                <!-- Django: <img src="{{ post.politician.photo.url }}" alt="{{ post.politician.name }}" class="w-full h-full object-cover" /> -->
                <a href="politicians_detail.html?id=${p.polId}&role=${p.role}&from=board"
                   class="relative w-20 h-20 rounded-2xl bg-gradient-to-br ${thumbBg} border overflow-hidden flex flex-col items-center justify-center shrink-0 shadow-inner group"
                   aria-label="${p.polName} 상세 보기">
                  <svg viewBox="0 0 80 80" class="w-14 h-14 -mb-1 group-hover:scale-105 transition-transform" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="29" r="14" fill="${accentHex}" fill-opacity="0.30"/>
                    <path d="M16 68C16 54.745 26.745 44 40 44C53.255 44 64 54.745 64 68" stroke="${accentHex}" stroke-opacity="0.42" stroke-width="6.5" stroke-linecap="round"/>
                  </svg>
                  <span class="text-[9px] font-extrabold text-cls-sub bg-white/90 px-1.5 py-0.5 rounded-full shadow-xs mb-1">의원 사진</span>
                </a>

                <div class="min-w-0 flex-1 space-y-1.5">
                  <div class="flex items-center justify-between gap-1.5 flex-wrap">
                    <span class="text-[11px] font-black px-2 py-0.5 rounded-full bg-cls-yellowSoft text-cls-ink border border-amber-200/70">📍 ${p.district}</span>
                    <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${statusMeta.cls}">${statusMeta.label}</span>
                  </div>
                  <div>
                    <a href="politicians_detail.html?id=${p.polId}&role=${p.role}&from=board" class="text-sm font-black text-cls-ink hover:text-cls-sky transition-colors inline-flex items-center gap-1">
                      <span>${p.polName}</span>
                      <span class="text-[11px] font-extrabold px-1.5 py-0.5 rounded-md ${partyPill}">${p.partyName}</span>
                    </a>
                  </div>
                  <div class="text-[11px] font-bold text-cls-muted truncate">🔗 ${p.stepStage} · ${p.createdAt}</div>
                </div>
              </div>

              <!-- 질문 제목 & 내용 -->
              <div class="space-y-1.5 pt-2 border-t border-slate-100">
                <h2 class="text-[15px] font-black text-cls-ink leading-snug line-clamp-2">${p.title}</h2>
                <p class="text-xs text-cls-sub font-medium leading-relaxed line-clamp-3">${p.body}</p>
              </div>

              ${p.answerText ? `
                <div class="p-3 rounded-2xl bg-cls-mintSoft/70 border border-emerald-200/70 text-[11px] text-emerald-950 font-semibold leading-relaxed">
                  ${p.answerText}
                </div>
              ` : ''}
            </div>

            <!-- 하단: 청원 진행 바 + 버튼 -->
            <div class="pt-3 border-t border-slate-100 space-y-3">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-[11px] font-bold">
                  <span class="text-cls-muted">청원 진행도</span>
                  <span class="font-mono font-black text-cls-ink">${p.votes} / 100명 (${pct}%)</span>
                </div>
                <div class="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-full ${barColor} transition-all duration-300" style="width: ${pct}%"></div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <a href="politicians_detail.html?id=${p.polId}&role=${p.role}&from=board" class="soft-btn bg-slate-50 text-cls-sub px-3 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap">
                  타임라인
                </a>
                <button type="button" data-vote-post="${p.id}" class="${voteBtnCls}">
                  <span>${p.isVoted ? '🙌' : '🙋'}</span>
                  <span>나도 질문하기</span>
                  <span class="font-mono px-1.5 py-0.5 rounded-md ${p.isVoted ? 'bg-white/85 text-cls-ink' : 'bg-slate-100 text-cls-coral'}">${p.votes}</span>
                </button>
              </div>
            </div>
          </article>`;
      }).join('') : `
        <div class="col-span-full board-card p-10 text-center space-y-2">
          <div class="text-2xl">📭</div>
          <div class="text-sm font-black text-cls-ink">선택한 조건의 질문 청원이 아직 없습니다.</div>
          <p class="text-xs text-cls-muted font-medium">상단의 [✍️ 새 질문 청원 올리기] 버튼으로 첫 질문을 등록해 보세요.</p>
        </div>`;
    }

    function openNewPostModal() {
      const sel = document.getElementById('postPolSelect');
      sel.innerHTML = POLITICIANS[state.role].map(p => `<option value="${p.id}">[${p.district}] ${p.partyName} · ${p.name}</option>`).join('');
      const modal = document.getElementById('newPostModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    function closeNewPostModal() {
      const modal = document.getElementById('newPostModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; render(); return; }
      const regBtn = e.target.closest('[data-region]');
      if (regBtn) { state.region = regBtn.dataset.region; render(); return; }
      const voteBtn = e.target.closest('[data-vote-post]');
      if (voteBtn) {
        const id = voteBtn.dataset.votePost;
        state.votedMap[id] = !state.votedMap[id];
        safeSave(STORAGE_KEY_VOTES, state.votedMap);
        render();
      }
    });

    document.getElementById('statusFilterSelect').addEventListener('change', (e) => { state.status = e.target.value; render(); });
    document.getElementById('sortSelect').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
    document.getElementById('openNewPostBtn').addEventListener('click', openNewPostModal);
    document.getElementById('closeNewPostBtn').addEventListener('click', closeNewPostModal);
    document.getElementById('cancelNewPostBtn').addEventListener('click', closeNewPostModal);
    document.getElementById('newPostModal').addEventListener('click', (e) => { if (e.target.id === 'newPostModal') closeNewPostModal(); });

    document.getElementById('newPostForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const polId = document.getElementById('postPolSelect').value;
      const pol = POLITICIANS[state.role].find(x => x.id === polId);
      const title = document.getElementById('postTitleInput').value.trim();
      const body = document.getElementById('postBodyInput').value.trim();
      if (!pol || !title || !body) return;

      state.customPosts.unshift({
        id: 'custom-' + Date.now(),
        role: pol.role, region: pol.region, district: pol.district,
        polId: pol.id, polName: pol.name, party: pol.party, partyName: pol.partyName,
        stepStage: '유권자 직접 질의', stepDate: '2026.12.08',
        title, body, votes: 1, voted: true, status: 'open', createdAt: '방금 전'
      });
      safeSave(STORAGE_KEY_POSTS, state.customPosts);
      document.getElementById('postTitleInput').value = '';
      document.getElementById('postBodyInput').value = '';
      state.region = 'all';
      state.status = 'all';
      document.getElementById('statusFilterSelect').value = 'all';
      closeNewPostModal();
      render();
    });

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNewPostModal(); });
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
