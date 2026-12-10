const STORAGE_KEY_CHEERS = 'gongyak_support_cheers_v1';
    function safeLoad(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
    function safeSave(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

    const SEED_CHEERS = [
      { name: '마포구 유권자', amount: 10000, cycle: '정기', msg: '선거 때 공약 잊지 않게 기록해주셔서 감사합니다!' },
      { name: '솔빛동 주민', amount: 5000, cycle: '정기', msg: '우리 동네 게시판 청원 기능 너무 좋아요.' },
      { name: '해운대 시민', amount: 3000, cycle: '일시', msg: '커피 한 잔 보탭니다. 중립적으로 오래 운영해주세요!' }
    ];

    const state = {
      role: 'assembly',
      cycle: 'monthly',
      amount: 5000,
      extraTotal: 0,
      cheers: safeLoad(STORAGE_KEY_CHEERS, SEED_CHEERS)
    };

    function render() {
      document.getElementById('roleAsmBtn').className = state.role === 'assembly' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = state.role === 'governor' ? 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap bg-white text-cls-sub';

      document.querySelectorAll('.cycle-btn').forEach(btn => {
        const active = btn.dataset.cycle === state.cycle;
        btn.className = active ? 'cycle-btn px-3 py-1 rounded-lg text-xs font-black bg-white text-cls-ink shadow-xs transition-colors' : 'cycle-btn px-3 py-1 rounded-lg text-xs font-bold text-cls-muted hover:text-cls-ink transition-colors';
      });

      document.querySelectorAll('.amt-btn').forEach(btn => {
        const active = Number(btn.dataset.amount) === Number(state.amount);
        btn.className = active
          ? 'amt-btn p-3.5 rounded-2xl border-2 border-cls-yellow bg-cls-yellowSoft/75 text-left transition-all shadow-xs'
          : 'amt-btn p-3.5 rounded-2xl border-2 border-slate-100 bg-slate-50/70 hover:border-slate-200 text-left transition-all';
      });

      const labelCycle = state.cycle === 'monthly' ? '매월' : '1회';
      document.getElementById('submitSupportBtn').textContent = `💛 ${labelCycle} ${Number(state.amount || 0).toLocaleString()}원 후원하기`;

      const curTotal = 980000 + state.extraTotal;
      const pct = Math.min(100, Math.round((curTotal / 1500000) * 100));
      document.getElementById('goalCurrentText').textContent = `${curTotal.toLocaleString()}원`;
      document.getElementById('goalPctText').textContent = pct;
      document.getElementById('goalProgressBar').style.width = `${pct}%`;
      document.getElementById('supporterCountText').textContent = `${142 + Math.max(0, state.cheers.length - SEED_CHEERS.length)}명`;

      document.getElementById('cheerList').innerHTML = state.cheers.map(c => `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
          <div class="flex items-center justify-between text-[11px]">
            <span class="font-black text-cls-ink">${c.name}</span>
            <span class="font-mono font-extrabold text-amber-800 bg-cls-yellowSoft px-2 py-0.5 rounded-md">${c.cycle} ${Number(c.amount).toLocaleString()}원</span>
          </div>
          <p class="text-xs text-cls-sub font-medium leading-snug">${c.msg}</p>
        </div>
      `).join('');
    }

    document.addEventListener('click', (e) => {
      const roleBtn = e.target.closest('[data-set-role]');
      if (roleBtn) { state.role = roleBtn.dataset.setRole; render(); return; }
      const cycleBtn = e.target.closest('[data-cycle]');
      if (cycleBtn) { state.cycle = cycleBtn.dataset.cycle; render(); return; }
      const amtBtn = e.target.closest('[data-amount]');
      if (amtBtn) {
        state.amount = Number(amtBtn.dataset.amount);
        document.getElementById('customAmountInput').value = state.amount;
        render();
      }
    });

    document.getElementById('customAmountInput').addEventListener('input', (e) => {
      state.amount = Math.max(1000, Number(e.target.value) || 0);
      render();
    });

    document.getElementById('supportForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const amt = Math.max(1000, Number(document.getElementById('customAmountInput').value) || 5000);
      const name = document.getElementById('donorNameInput').value.trim() || '익명의 시민';
      const msg = document.getElementById('donorMsgInput').value.trim() || '공약기록의 투명한 검증을 응원합니다!';
      const cycleLabel = state.cycle === 'monthly' ? '정기' : '일시';

      state.extraTotal += amt;
      state.cheers.unshift({ name, amount: amt, cycle: cycleLabel, msg });
      safeSave(STORAGE_KEY_CHEERS, state.cheers.slice(0, 20));
      document.getElementById('donorNameInput').value = '';
      document.getElementById('donorMsgInput').value = '';
      render();

      document.getElementById('doneModalSummary').textContent = `${name}님의 ${cycleLabel} ${amt.toLocaleString()}원 후원 신청이 시연 목록에 등록되었습니다.`;
      const modal = document.getElementById('supportDoneModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });

    const closeModal = () => {
      const modal = document.getElementById('supportDoneModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };
    document.getElementById('closeDoneModalBtn').addEventListener('click', closeModal);
    document.getElementById('supportDoneModal').addEventListener('click', (e) => { if (e.target.id === 'supportDoneModal') closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    function syncAdFreeBtn() {
      const btn = document.getElementById('toggleAdFreeBtn');
      if (!btn) return;
      let on = false;
      try { on = localStorage.getItem('gongyak_supporter_adfree_v1') === 'true'; } catch (e) {}
      btn.textContent = on ? '✅ 광고 제거 적용 중 (해제)' : '광고 제거 모드 체험하기';
      const ad = document.getElementById('rightAdAside');
      if (ad) ad.classList.toggle('hidden', on);
    }
    const adBtn = document.getElementById('toggleAdFreeBtn');
    if (adBtn) {
      adBtn.addEventListener('click', () => {
        let on = false;
        try { on = localStorage.getItem('gongyak_supporter_adfree_v1') === 'true'; localStorage.setItem('gongyak_supporter_adfree_v1', String(!on)); } catch (e) {}
        syncAdFreeBtn();
      });
    }
    syncAdFreeBtn();
    render();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
