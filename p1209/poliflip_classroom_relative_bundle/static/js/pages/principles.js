let role = 'assembly';
    function renderRole() {
      document.getElementById('roleAsmBtn').className = role === 'assembly' ? 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap bg-white text-cls-sub';
      document.getElementById('roleGovBtn').className = role === 'governor' ? 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap bg-cls-yellow text-cls-ink' : 'soft-btn px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap bg-white text-cls-sub';
    }
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-set-role]');
      if (b) { role = b.dataset.setRole; renderRole(); }
    });
    renderRole();

(function () {
      try {
        if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
          const ad = document.getElementById('rightAdAside');
          if (ad) ad.classList.add('hidden');
        }
      } catch (e) {}
    })();
