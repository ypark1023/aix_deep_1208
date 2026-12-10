const STORAGE_VERIFY_LIKES = 'gongyak_verify_req_likes_v1';
    const STORAGE_VERIFY_SAVED = 'gongyak_verify_req_saved_v1';
    const STORAGE_VERIFY_POSTS = 'gongyak_verify_req_posts_v1';
    const STORAGE_VERIFY_COMMENTS = 'gongyak_verify_req_comments_v1';

    function safeLoad(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
    function safeSave(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

    const POL_OPTIONS = {
      assembly: [
        { id: 'hold-a2', name: '가상 의원 최서윤', district: '경북 포항남울릉', party: 'ppp', partyName: '국민의힘' },
        { id: 'hold-a3', name: '가상 의원 노태현', district: '서울 노원병', party: 'dpk', partyName: '더불어민주당' },
        { id: 'asm-d1', name: '가상 의원 김가온', district: '경기 솔빛을', party: 'dpk', partyName: '더불어민주당' },
        { id: 'asm-p1', name: '가상 의원 한준서', district: '서울 마포갑', party: 'ppp', partyName: '국민의힘' }
      ],
      governor: [
        { id: 'hold-g2', name: '가상 단체장 안소희', district: '충청남도지사(샘플)', party: 'dpk', partyName: '더불어민주당' },
        { id: 'hold-g3', name: '가상 단체장 김태우', district: '세종특별자치시장', party: 'ppp', partyName: '국민의힘' },
        { id: 'gov-d1', name: '가상 단체장 서민호', district: '경기도지사', party: 'dpk', partyName: '더불어민주당' },
        { id: 'gov-p1', name: '가상 단체장 권도현', district: '서울특별시장', party: 'ppp', partyName: '국민의힘' }
      ]
    };

    const SEED_FEED = [
      {
        id: 'vf-a1', role: 'assembly', type: 'hold', statusLabel: '⏳ 검증 보류 · 원문 대조 대기',
        polId: 'hold-a2', polName: '가상 의원 최서윤', district: '경북 포항남울릉', party: 'ppp', partyName: '국민의힘',
        author: '@포항시민_제보', timeAgo: '1시간 전',
        cardTheme: 'from-amber-50 via-white to-rose-50',
        headline: '선거공보 세부 예산 항목 vs 상임위 회의록 실제 반영 여부 확인 요청',
        slide1Label: '최초 공약 원문', slide1Text: '지역 산업단지 친환경 설비 교체 국비 120억 원 임기 내 전액 확보',
        slide2Label: '현재 보류 사유', slide2Text: '선관위 공약집 세부 예산표와 상임위 회의록 수치가 일치하는지 교차 확인 대기 중',
        caption: '예산 심사 보도자료에서는 반영됐다고 하는데 실제 집행 내역이 안 보여요. 우선 검증 리스트에 올려주세요!',
        tags: ['#검증보류', '#포항남울릉', '#예산원문대조'],
        requests: 128,
        sourceUrl: 'https://open.assembly.go.kr/',
        comments: [
          { user: '@철강단지근무', text: '예결위 소위 회의록 11월자에 관련 질의가 올라와 있었습니다!' },
          { user: '@팩트헌터', text: '저도 확인 눌렀습니다. 원문 비교 빨리 나왔으면 좋겠네요.' }
        ]
      },
      {
        id: 'vf-a2', role: 'assembly', type: 'progress', statusLabel: '🏃 진행 중 · 달성도 55%',
        polId: 'asm-d1', polName: '가상 의원 김가온', district: '경기 솔빛을', party: 'dpk', partyName: '더불어민주당',
        author: '@솔빛맘', timeAgo: '3시간 전',
        cardTheme: 'from-blue-50 via-white to-emerald-50',
        headline: '솔빛구 공공산후조리원 신설, 설계 예산 이후 실제 착공 일정은?',
        slide1Label: '현재 진행 상태', slide1Text: '부지 확정 및 기본설계 예산 반영 완료 (진행률 55%)',
        slide2Label: '검증 요청 포인트', slide2Text: '내년 상반기 착공 공고가 실제로 올라왔는지, 지연 사유는 없는지 확인 필요',
        caption: '부지만 확정되고 현수막만 걸려있는 상태인데 올해 안에 착공 가능한지 팩트체크 부탁드려요.',
        tags: ['#진행중공약', '#공공산후조리원', '#경기솔빛을'],
        requests: 94,
        sourceUrl: 'https://record.assembly.go.kr/',
        comments: [
          { user: '@솔빛주민24', text: '구청 고시공고에 설계 용역 결과는 떴는데 시공사 입찰은 아직이에요.' }
        ]
      },
      {
        id: 'vf-a3', role: 'assembly', type: 'hold', statusLabel: '⏳ 검증 보류 · 세부지표 미공개',
        polId: 'hold-a3', polName: '가상 의원 노태현', district: '서울 노원병', party: 'dpk', partyName: '더불어민주당',
        author: '@노원출퇴근러', timeAgo: '6시간 전',
        cardTheme: 'from-slate-100 via-white to-blue-50',
        headline: '선언형 공약 비중 60% 초과 — 의원실 공식 질의 회신 여부 검증 요청',
        slide1Label: '현재 보류 사유', slide1Text: '목표 연도·예산 기준이 불명확해 의원실 공식 답변 대기 중',
        slide2Label: '검증 요청 포인트', slide2Text: '교통 공약 3건에 대한 구체적 이행 로드맵 공개 여부 확인',
        caption: '기준이 모호해서 보류된 공약들도 유권자들이 계속 지켜보고 있다는 걸 보여주고 싶습니다.',
        tags: ['#검증보류', '#노원병', '#세부지표공개'],
        requests: 76,
        sourceUrl: 'https://open.assembly.go.kr/',
        comments: []
      },
      {
        id: 'vf-g1', role: 'governor', type: 'hold', statusLabel: '⏳ 검증 보류 · 이행평가서 미공시',
        polId: 'hold-g2', polName: '가상 단체장 안소희', district: '충청남도지사(샘플)', party: 'dpk', partyName: '더불어민주당',
        author: '@충남청년', timeAgo: '2시간 전',
        cardTheme: 'from-amber-50 via-white to-blue-50',
        headline: '반기 공약이행평가서 미공시 상태 — 분기별 집행 실적 검증 요청',
        slide1Label: '현재 보류 사유', slide1Text: '해당 반기 자체 공약이행평가서 공식 게시 전으로 순위 집계 보류',
        slide2Label: '검증 요청 포인트', slide2Text: '도청 누리집 공시 지연 사유 및 청년 일자리 예산 실집행률 확인',
        caption: '공시가 늦어져서 보류로 남아있는데, 실제 예산 집행 현황이라도 먼저 검증해 주세요!',
        tags: ['#검증보류', '#공약이행평가', '#충남'],
        requests: 105,
        sourceUrl: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2',
        comments: [
          { user: '@도정모니터', text: '정보공개청구로 분기 자료 요청해 두었습니다.' }
        ]
      },
      {
        id: 'vf-g2', role: 'governor', type: 'progress', statusLabel: '🏃 진행 중 · 2개 노선 시범 운행',
        polId: 'gov-p1', polName: '가상 단체장 권도현', district: '서울특별시장', party: 'ppp', partyName: '국민의힘',
        author: '@야근퇴근러', timeAgo: '5시간 전',
        cardTheme: 'from-rose-50 via-white to-amber-50',
        headline: '심야 자율주행 버스 5개 노선 확대 공약 — 나머지 3개 노선 도입 시기는?',
        slide1Label: '현재 진행 상태', slide1Text: '2개 노선 시범 운행 개시, 추가 3개 노선 안전성 검증 진행 중 (75%)',
        slide2Label: '검증 요청 포인트', slide2Text: '추가 3개 노선의 정확한 개통 예정일 및 예산 배정 여부 확인',
        caption: '2개 노선은 잘 타고 있는데 나머지 3개 노선 확대 일정이 감감무소식이에요. 확인 부탁드립니다.',
        tags: ['#진행중공약', '#심야버스', '#서울시'],
        requests: 88,
        sourceUrl: 'https://policy.nec.go.kr/plc/commiment/initUELCommiment.do?menuId=WINNR2',
        comments: []
      },
      {
        id: 'vf-a4', role: 'assembly', type: 'progress', statusLabel: '🏃 진행 중 · 달성도 62%',
        polId: 'asm-d2', polName: '가상 의원 이다은', district: '인천 연수갑', party: 'dpk', partyName: '더불어민주당',
        author: '@송도출근러', timeAgo: '8시간 전',
        cardTheme: 'from-emerald-50 via-white to-sky-50',
        headline: 'GTX-B 환승센터 지하 직결 통로 — 지상 변경 보도 사실 확인 요청',
        slide1Label: '최초 공약 원문', slide1Text: '지하철 1호선과 GTX-B 역사 지하 직결 보행통로 구축 (환승 3분)',
        slide2Label: '검증 요청 포인트', slide2Text: '공사비 증액으로 지상 캐노피 환승으로 설계가 변경됐는지 확인 필요',
        caption: '설계 변경 공고가 떴다는 이야기가 있는데 실제 도면 변경 여부를 확인해 주세요.',
        tags: ['#진행중공약', '#GTX_B', '#인천연수'],
        requests: 112,
        sourceUrl: 'https://open.assembly.go.kr/',
        comments: [{ user: '@연수주민', text: '시청 도시철도과 고시란에 관련 변경안 올라와 있어요.' }]
      },
      {
        id: 'vf-a5', role: 'assembly', type: 'hold', statusLabel: '⏳ 검증 보류 · 예산 심의 대기',
        polId: 'asm-p2', polName: '가상 의원 정현우', district: '대구 수성갑', party: 'ppp', partyName: '국민의힘',
        author: '@수성학부모', timeAgo: '12시간 전',
        cardTheme: 'from-amber-50 via-white to-slate-50',
        headline: '노후 학교 석면 전면 교체 및 공기질 개선 예산 100% 편성 여부',
        slide1Label: '최초 공약 원문', slide1Text: '지역구 내 초·중·고 석면 교체 2026년 내 100% 완료',
        slide2Label: '현재 보류 사유', slide2Text: '교육청 추경 예산안 반영 비율 확인 대기 중',
        caption: '학교별 완료 일정표가 공개되지 않아 학부모들이 확인을 요청합니다.',
        tags: ['#검증보류', '#교육예산', '#대구수성'],
        requests: 83,
        sourceUrl: 'https://open.assembly.go.kr/',
        comments: []
      },
      {
        id: 'vf-a6', role: 'assembly', type: 'progress', statusLabel: '🏃 진행 중 · 조례 발의 완료',
        polId: 'asm-p3', polName: '가상 의원 한준서', district: '서울 마포갑', party: 'ppp', partyName: '국민의힘',
        author: '@마포청년', timeAgo: '1일 전',
        cardTheme: 'from-rose-50 via-white to-blue-50',
        headline: '청년 1인 가구 월세 지원 소득 기준 완화 — 실제 수혜 인원 검증',
        slide1Label: '현재 진행 상태', slide1Text: '조례 개정안 발의 완료, 본회의 상정 대기 중 (진행률 45%)',
        slide2Label: '검증 요청 포인트', slide2Text: '당초 공약했던 소득 무관 지원에서 중위소득 120% 제한으로 축소됐는지 확인',
        caption: '소득 기준이 신설됐다면 공약 축소인지 확인이 필요합니다.',
        tags: ['#진행중공약', '#청년월세', '#서울마포'],
        requests: 141,
        sourceUrl: 'https://record.assembly.go.kr/',
        comments: []
      },
      {
        id: 'vf-g3', role: 'governor', type: 'progress', statusLabel: '🏃 진행 중 · 1단계 착공',
        polId: 'gov-d1', polName: '가상 단체장 서민호', district: '경기도지사', party: 'dpk', partyName: '더불어민주당',
        author: '@경기북부주민', timeAgo: '4시간 전',
        cardTheme: 'from-blue-50 via-white to-amber-50',
        headline: '경기 청년 기본교통비 연 30만 원 — K-패스 통합 후 실지급액 검증',
        slide1Label: '최초 공약 원문', slide1Text: '만 19~29세 도민 전원 연 30만 원 지역화폐 자동 충전',
        slide2Label: '검증 요청 포인트', slide2Text: '환급형으로 전환되면서 실제 평균 수령액이 줄었는지 자료 확인 필요',
        caption: '정액 지급에서 환급형으로 바뀐 뒤 체감 지원액이 줄었다는 제보가 많아요.',
        tags: ['#진행중공약', '#청년교통비', '#경기도'],
        requests: 134,
        sourceUrl: 'https://policy.nec.go.kr/',
        comments: []
      },
      {
        id: 'vf-g4', role: 'governor', type: 'hold', statusLabel: '⏳ 검증 보류 · 민자 공모 유찰',
        polId: 'hold-g3', polName: '가상 단체장 김태우', district: '세종특별자치시장', party: 'ppp', partyName: '국민의힘',
        author: '@세종시민단', timeAgo: '9시간 전',
        cardTheme: 'from-rose-50 via-white to-emerald-50',
        headline: '스마트 물류 허브 2026 완공 공약 — 2차 민자 공모 유찰 후 대안은?',
        slide1Label: '현재 보류 사유', slide1Text: '민자 사업자 2회 유찰로 재정사업 전환 여부 검토 중',
        slide2Label: '검증 요청 포인트', slide2Text: '사업 규모 축소 없이 정상 추진 가능한지 공식 로드맵 확인',
        caption: '유찰 이후 공식 공고가 안 올라와서 검증 보류 상태 해소가 필요합니다.',
        tags: ['#검증보류', '#물류허브', '#세종시'],
        requests: 97,
        sourceUrl: 'https://policy.nec.go.kr/',
        comments: []
      }
    ];

    const state = {
      role: 'assembly',
      filter: 'all',
      query: '',
      slideMap: {},        // postId -> 0 | 1 (carousel slide toggle)
      openComments: {},    // postId -> boolean
      likes: safeLoad(STORAGE_VERIFY_LIKES, {}),
      saved: safeLoad(STORAGE_VERIFY_SAVED, {}),
      customPosts: safeLoad(STORAGE_VERIFY_POSTS, []),
      extraComments: safeLoad(STORAGE_VERIFY_COMMENTS, {})
    };

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('feedRoleBadge').textContent = state.role === 'assembly' ? '국회의원' : '광역시도단체장';

      document.querySelectorAll('.feed-filter-btn').forEach(btn => {
        const active = btn.dataset.feedFilter === state.filter;
        btn.className = active
          ? 'feed-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap bg-cls-yellow text-cls-ink shadow-xs transition-colors'
          : 'feed-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap text-cls-sub hover:bg-slate-100 transition-colors';
      });

      const q = state.query.trim().toLowerCase();
      const clearBtn = document.getElementById('clearFeedSearchBtn');
      clearBtn.classList.toggle('hidden', !q);
      clearBtn.classList.toggle('flex', Boolean(q));

      const posts = [...state.customPosts, ...SEED_FEED].filter(p => p.role === state.role).filter(p => {
        if (state.filter === 'hold') return p.type === 'hold';
        if (state.filter === 'progress') return p.type === 'progress';
        if (state.filter === 'saved') return Boolean(state.saved[p.id]);
        return true;
      }).filter(p => {
        if (!q) return true;
        const hay = `${p.polName} ${p.district} ${p.partyName} ${p.headline} ${p.caption} ${(p.tags || []).join(' ')}`.toLowerCase();
        return hay.includes(q);
      });

      document.getElementById('verifyFeedList').innerHTML = posts.length ? posts.map(p => {
        const isDpk = p.party === 'dpk';
        const ringCls = isDpk ? 'ring-cls-dpk bg-cls-dpkSoft' : 'ring-cls-ppp bg-cls-pppSoft';
        const accentHex = isDpk ? '#1D4ED8' : '#DC2626';
        const statusCls = p.type === 'hold' ? 'bg-cls-amberSoft text-amber-900' : 'bg-cls-skySoft text-cls-sky';
        const slideIdx = state.slideMap[p.id] || 0;
        const liked = Boolean(state.likes[p.id]);
        const isSaved = Boolean(state.saved[p.id]);
        const reqCount = p.requests + (liked ? 1 : 0);
        const allComments = [...(p.comments || []), ...(state.extraComments[p.id] || [])];
        const showComments = Boolean(state.openComments[p.id]);

        const reqBtnCls = liked
          ? 'soft-btn bg-cls-yellow text-cls-ink px-3.5 py-1.5 rounded-full text-xs font-black inline-flex items-center gap-1.5 pop-bump'
          : 'soft-btn bg-slate-100 hover:bg-cls-yellowSoft text-cls-ink px-3.5 py-1.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1.5';

        return `
          <article class="ig-card border border-slate-100">
            <!-- 1. IG 스타일 프로필 헤더 -->
            <div class="px-4 py-3.5 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-full ring-2 ${ringCls} flex items-center justify-center shrink-0 overflow-hidden">
                  <svg viewBox="0 0 80 80" class="w-8 h-8" fill="none"><circle cx="40" cy="29" r="14" fill="${accentHex}" fill-opacity="0.35"/><path d="M16 68C16 54.745 26.745 44 40 44C53.255 44 64 54.745 64 68" stroke="${accentHex}" stroke-opacity="0.5" stroke-width="7" stroke-linecap="round"/></svg>
                </div>
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-sm font-black text-cls-ink truncate">${p.polName}</span>
                    <span class="text-[11px] font-bold text-cls-muted">${p.district}</span>
                  </div>
                  <div class="text-[11px] font-semibold text-cls-muted">${p.partyName} · ${p.timeAgo}</div>
                </div>
              </div>
              <span class="text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${statusCls}">${p.statusLabel}</span>
            </div>

            <!-- 2. IG 카드뉴스형 비주얼 영역 (2장 슬라이드 전환 가능) -->
            <div class="relative mx-3 rounded-2xl bg-gradient-to-br ${p.cardTheme} border border-slate-200/70 p-5 sm:p-6 min-h-[250px] flex flex-col justify-between gap-4">
              <div class="flex items-center justify-between text-[11px] font-extrabold">
                <span class="px-2.5 py-0.5 rounded-full bg-white/90 text-cls-ink shadow-xs">${slideIdx === 0 ? '1 / 2 · ' + p.slide1Label : '2 / 2 · ' + p.slide2Label}</span>
                <button type="button" data-toggle-slide="${p.id}" class="bg-white/90 hover:bg-white text-cls-sky px-2.5 py-0.5 rounded-full shadow-xs font-black">
                  ${slideIdx === 0 ? '보류·확인 포인트 보기 ›' : '‹ 공약 원문 보기'}
                </button>
              </div>

              <div class="space-y-3 my-auto">
                <h2 class="text-lg sm:text-xl font-black text-cls-ink leading-snug">${p.headline}</h2>
                <div class="p-3.5 rounded-xl bg-white/90 border border-slate-100 shadow-xs text-xs sm:text-sm font-bold text-cls-sub leading-relaxed">
                  ${slideIdx === 0 ? p.slide1Text : p.slide2Text}
                </div>
              </div>

              <!-- IG 캐러셀 도트 -->
              <div class="flex items-center justify-center gap-1.5">
                <span class="h-1.5 rounded-full transition-all ${slideIdx === 0 ? 'w-5 bg-cls-ink' : 'w-1.5 bg-slate-300'}"></span>
                <span class="h-1.5 rounded-full transition-all ${slideIdx === 1 ? 'w-5 bg-cls-ink' : 'w-1.5 bg-slate-300'}"></span>
              </div>
            </div>

            <!-- 3. IG 액션 바 (검증 요청 · 제보 댓글 · 원문 · 저장) -->
            <div class="px-4 pt-3.5 pb-2 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" data-like-feed="${p.id}" class="${reqBtnCls}">
                  <span>${liked ? '✅' : '🔍'}</span>
                  <span>검증 요청</span>
                  <span class="font-mono">${reqCount}</span>
                </button>
                <button type="button" data-toggle-comments="${p.id}" class="px-3 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 text-xs font-bold text-cls-sub inline-flex items-center gap-1">
                  <span>💬</span>
                  <span>제보 ${allComments.length}</span>
                </button>
                ${p.sourceUrl ? `<a href="${p.sourceUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 text-[11px] font-extrabold text-cls-sky">원문 ↗</a>` : ''}
              </div>

              <button type="button" data-save-feed="${p.id}" aria-label="저장하기" class="w-9 h-9 rounded-full flex items-center justify-center text-base transition-colors ${isSaved ? 'bg-cls-yellowSoft text-amber-600' : 'hover:bg-slate-100 text-cls-muted'}">
                ${isSaved ? '🔖' : '📑'}
              </button>
            </div>

            <!-- 4. IG 스타일 캡션 & 해시태그 -->
            <div class="px-4 pb-4 space-y-2">
              <p class="text-xs sm:text-sm text-cls-ink leading-relaxed">
                <span class="font-black mr-1.5">${p.author}</span>
                <span class="text-cls-sub font-medium">${p.caption}</span>
              </p>
              <div class="flex flex-wrap gap-1.5 text-[11px] font-bold text-cls-sky">
                ${(p.tags || []).map(t => `<button type="button" data-search-tag="${t}" class="hover:underline">${t}</button>`).join('')}
              </div>

              <!-- 펼침식 제보 댓글 -->
              ${showComments ? `
                <div class="pt-3 mt-2 border-t border-slate-100 space-y-2.5 fade-in">
                  ${allComments.length ? allComments.map(c => `
                    <div class="text-xs bg-slate-50 px-3 py-2 rounded-xl">
                      <span class="font-black text-cls-ink mr-1.5">${c.user}</span>
                      <span class="text-cls-sub font-medium">${c.text}</span>
                    </div>
                  `).join('') : '<div class="text-[11px] text-cls-muted font-medium">아직 제보 댓글이 없어요. 첫 근거를 남겨보세요!</div>'}

                  <form data-comment-form="${p.id}" class="flex items-center gap-2 pt-1">
                    <input type="text" name="commentText" required maxlength="140" placeholder="현장 상황이나 근거 링크를 제보해 주세요..." class="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-cls-ink focus:outline-none focus:ring-2 focus:ring-cls-sky/40" />
                    <button type="submit" class="soft-btn bg-cls-yellow text-cls-ink px-3.5 py-2 rounded-xl text-xs font-black shrink-0">등록</button>
                  </form>
                </div>
              ` : ''}
            </div>
          </article>
        `;
      }).join('') : `
        <div class="ig-card p-10 text-center space-y-2">
          <div class="text-2xl">🔍</div>
          <div class="text-sm font-black text-cls-ink">표시할 검증 요청 피드가 없습니다.</div>
          <p class="text-xs text-cls-muted font-medium">우측 상단 [+ 검증 제보] 버튼으로 첫 요청을 올려보세요.</p>
        </div>`;
    }

    function openNewVerifyModal() {
      const sel = document.getElementById('vPolSelect');
      sel.innerHTML = POL_OPTIONS[state.role].map(p => `<option value="${p.id}">${p.name} (${p.district})</option>`).join('');
      const modal = document.getElementById('newVerifyModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
    function closeNewVerifyModal() {
      const modal = document.getElementById('newVerifyModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; render(); return; }

      const fBtn = e.target.closest('[data-feed-filter]');
      if (fBtn) { state.filter = fBtn.dataset.feedFilter; render(); return; }

      const slideBtn = e.target.closest('[data-toggle-slide]');
      if (slideBtn) {
        const id = slideBtn.dataset.toggleSlide;
        state.slideMap[id] = state.slideMap[id] === 1 ? 0 : 1;
        render();
        return;
      }

      const likeBtn = e.target.closest('[data-like-feed]');
      if (likeBtn) {
        const id = likeBtn.dataset.likeFeed;
        state.likes[id] = !state.likes[id];
        safeSave(STORAGE_VERIFY_LIKES, state.likes);
        render();
        return;
      }

      const saveBtn = e.target.closest('[data-save-feed]');
      if (saveBtn) {
        const id = saveBtn.dataset.saveFeed;
        state.saved[id] = !state.saved[id];
        safeSave(STORAGE_VERIFY_SAVED, state.saved);
        render();
        return;
      }

      const cmtBtn = e.target.closest('[data-toggle-comments]');
      if (cmtBtn) {
        const id = cmtBtn.dataset.toggleComments;
        state.openComments[id] = !state.openComments[id];
        render();
      }
    });

    document.addEventListener('submit', (e) => {
      const cForm = e.target.closest('[data-comment-form]');
      if (cForm) {
        e.preventDefault();
        const id = cForm.dataset.commentForm;
        const input = cForm.querySelector('input[name="commentText"]');
        const text = input.value.trim();
        if (!text) return;
        if (!state.extraComments[id]) state.extraComments[id] = [];
        state.extraComments[id].push({ user: '@우리동네_제보자', text });
        safeSave(STORAGE_VERIFY_COMMENTS, state.extraComments);
        render();
      }
    });

    document.getElementById('openNewVerifyBtn').addEventListener('click', openNewVerifyModal);
    document.getElementById('closeNewVerifyBtn').addEventListener('click', closeNewVerifyModal);
    document.getElementById('cancelNewVerifyBtn').addEventListener('click', closeNewVerifyModal);
    document.getElementById('newVerifyModal').addEventListener('click', (e) => { if (e.target.id === 'newVerifyModal') closeNewVerifyModal(); });

    document.getElementById('newVerifyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const polId = document.getElementById('vPolSelect').value;
      const pol = POL_OPTIONS[state.role].find(x => x.id === polId);
      const type = document.getElementById('vTypeSelect').value;
      const headline = document.getElementById('vHeadlineInput').value.trim();
      const caption = document.getElementById('vCaptionInput').value.trim();
      const sourceUrl = document.getElementById('vLinkInput').value.trim();
      if (!pol || !headline || !caption) return;

      state.customPosts.unshift({
        id: 'vf-custom-' + Date.now(),
        role: state.role,
        type,
        statusLabel: type === 'hold' ? '⏳ 검증 보류 · 시민 신규 제보' : '🏃 진행 중 · 시민 확인 요청',
        polId: pol.id, polName: pol.name, district: pol.district, party: pol.party, partyName: pol.partyName,
        author: '@시민제보자', timeAgo: '방금 전',
        cardTheme: type === 'hold' ? 'from-amber-50 via-white to-rose-50' : 'from-sky-50 via-white to-emerald-50',
        headline,
        slide1Label: '제보된 확인 요청', slide1Text: caption,
        slide2Label: '검증 대기 상태', slide2Text: '시민 검증 요청이 누적되면 우선적으로 선관위·회의록 원문을 대조합니다.',
        caption,
        tags: [type === 'hold' ? '#검증보류' : '#진행중공약', '#' + pol.district.replace(/\s+/g, '')],
        requests: 1,
        sourceUrl,
        comments: []
      });
      safeSave(STORAGE_VERIFY_POSTS, state.customPosts);
      document.getElementById('vHeadlineInput').value = '';
      document.getElementById('vCaptionInput').value = '';
      document.getElementById('vLinkInput').value = '';
      state.filter = 'all';
      closeNewVerifyModal();
      render();
    });

    document.getElementById('feedSearchInput').addEventListener('input', (e) => {
      state.query = e.target.value;
      render();
    });
    document.getElementById('clearFeedSearchBtn').addEventListener('click', () => {
      state.query = '';
      document.getElementById('feedSearchInput').value = '';
      render();
    });
    document.addEventListener('click', (e) => {
      const tagBtn = e.target.closest('[data-search-tag]');
      if (tagBtn) {
        state.query = tagBtn.dataset.searchTag;
        document.getElementById('feedSearchInput').value = state.query;
        render();
      }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNewVerifyModal(); });
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
