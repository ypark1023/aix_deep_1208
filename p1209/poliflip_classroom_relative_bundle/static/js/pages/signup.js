document.querySelectorAll('.social-su-btn').forEach((b) => b.addEventListener('click', () => {
      const m = document.getElementById('suSocialMsg');
      if (m) { m.textContent = `✨ ${b.dataset.social} OAuth 연동 자리입니다.`; m.classList.remove('hidden'); }
    }));
    document.getElementById('signupForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const pw1 = document.getElementById('suPw1')?.value;
      const pw2 = document.getElementById('suPw2')?.value;
      const err = document.getElementById('suErrMsg');
      if (pw1 !== pw2) {
        if (err) { err.textContent = '비밀번호가 일치하지 않습니다.'; err.classList.remove('hidden'); }
        return;
      }
      err?.classList.add('hidden');
      document.getElementById('suOkCard')?.classList.remove('hidden');
    });
