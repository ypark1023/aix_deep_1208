(function () {
      const params = new URLSearchParams(window.location.search);
      const polId = params.get('politician_id') || params.get('id');
      const polName = params.get('name');
      const polSelect = document.getElementById('rPolSelect');
      const roleSelect = document.getElementById('rRoleSelect');
      const banner = document.getElementById('selectedPolBanner');
      const bannerText = document.getElementById('selectedPolBannerText');
      const clearBtn = document.getElementById('clearSelectedPolBtn');

      const roleAsmBtn = document.getElementById('roleAsmBtn');
      const roleGovBtn = document.getElementById('roleGovBtn');
      const syncRoleHeader = (roleVal) => {
        if (!roleAsmBtn || !roleGovBtn) return;
        const isAsm = roleVal === 'assembly';
        roleAsmBtn.className = isAsm
          ? 'soft-btn bg-cls-ink text-white px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap'
          : 'soft-btn bg-slate-100 text-cls-muted hover:text-cls-ink px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap';
        roleGovBtn.className = !isAsm
          ? 'soft-btn bg-cls-ink text-white px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap'
          : 'soft-btn bg-slate-100 text-cls-muted hover:text-cls-ink px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap';
        if (roleSelect && (roleVal === 'assembly' || roleVal === 'governor')) {
          roleSelect.value = roleVal;
        }
      };
      syncRoleHeader(roleSelect ? roleSelect.value : 'assembly');
      roleAsmBtn?.addEventListener('click', () => syncRoleHeader('assembly'));
      roleGovBtn?.addEventListener('click', () => syncRoleHeader('governor'));
      roleSelect?.addEventListener('change', (e) => syncRoleHeader(e.target.value));


      if (polId && polSelect) {
        let matched = Array.from(polSelect.options).find((opt) => opt.value === polId);
        if (!matched && polName) {
          const opt = document.createElement('option');
          opt.value = polId;
          opt.textContent = `${polName} (상세 페이지에서 선택됨)`;
          polSelect.appendChild(opt);
          matched = opt;
        }
        if (matched) {
          polSelect.value = matched.value;
          if (polId.startsWith('gov-') && roleSelect) roleSelect.value = 'governor';
          if (banner && bannerText) {
            bannerText.textContent = `${matched.textContent} 의원에 대한 제보를 작성 중입니다.`;
            banner.classList.remove('hidden');
          }
        }
      }

      if (clearBtn && banner && polSelect) {
        clearBtn.addEventListener('click', () => {
          polSelect.value = '';
          banner.classList.add('hidden');
        });
      }

      const titleInput = document.getElementById('rTitleInput');
      const dupNotice = document.getElementById('rDupNotice');
      const dupText = document.getElementById('rDupText');
      const dismissDupBtn = document.getElementById('rDismissDupBtn');

      if (titleInput && dupNotice && dupText) {
        titleInput.addEventListener('input', (e) => {
          const v = e.target.value.trim();
          if (v.length >= 4 && (v.includes('버스') || v.includes('예산') || v.includes('산후') || v.includes('착공'))) {
            dupText.textContent = `"${v}"와 유사한 기존 검증 요청이 피드에 등록되어 있습니다. 중복 제보 대신 기존 카드에 근거를 보태면 검증 속도가 빨라집니다.`;
            dupNotice.classList.remove('hidden');
          } else {
            dupNotice.classList.add('hidden');
          }
        });
      }
      if (dismissDupBtn && dupNotice) {
        dismissDupBtn.addEventListener('click', () => dupNotice.classList.add('hidden'));
      }

      const polishBtn = document.getElementById('rAiPolishBtn');
      const bodyInput = document.getElementById('rBodyInput');
      const polishStatus = document.getElementById('rAiPolishStatus');

      if (polishBtn && bodyInput && polishStatus) {
        polishBtn.addEventListener('click', () => {
          const raw = bodyInput.value.trim();
          if (!raw) {
            polishStatus.textContent = '먼저 제보 내용을 입력하시면 팩트 중심의 중립 표현으로 다듬어 드립니다.';
            polishStatus.classList.remove('hidden');
            return;
          }
          const cleaned = raw.replace(/[!?]{2,}/g, '.').replace(/거짓말|사기|최악|무능/g, '기존 공약과 상이한 부분');
          bodyInput.value = cleaned.endsWith('요.') || cleaned.endsWith('다.')
            ? cleaned
            : `${cleaned} (공식 공약집 및 회의록 원문과 대조해 확인을 요청합니다.)`;
          polishStatus.textContent = '✅ 비방·감정 표현을 완화하고 팩트체크 기준에 맞게 다듬었습니다 (Django OpenAI API 연동 자리).';
          polishStatus.classList.remove('hidden');
        });
      }

      const fileInput = document.getElementById('rFileInput');
      const fileNameText = document.getElementById('rFileNameText');
      if (fileInput && fileNameText) {
        fileInput.addEventListener('change', () => {
          const file = fileInput.files && fileInput.files[0];
          fileNameText.textContent = file ? `첨부됨: ${file.name}` : '공약집 캡처, 회의록 PDF 등 파일을 선택하세요 (최대 10MB)';
        });
      }

      const form = document.getElementById('reportForm');
      const successCard = document.getElementById('reportSuccessCard');
      const resetBtn = document.getElementById('resetReportFormBtn');
      if (form && successCard) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          successCard.classList.remove('hidden');
          successCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      if (resetBtn && form && successCard) {
        resetBtn.addEventListener('click', () => {
          form.reset();
          if (fileNameText) fileNameText.textContent = '공약집 캡처, 회의록 PDF 등 파일을 선택하세요 (최대 10MB)';
          if (polishStatus) polishStatus.classList.add('hidden');
          if (dupNotice) dupNotice.classList.add('hidden');
          successCard.classList.add('hidden');
        });
      }
    })();
