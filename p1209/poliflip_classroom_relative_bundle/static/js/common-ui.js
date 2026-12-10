// 공약기록(폴리플립) 공통 UI 스크립트: 후원자 광고 OFF 모드 & 우측 시민 팩트체커 등급 카드
(function () {
  try {
    if (localStorage.getItem('gongyak_ad_free_v1') === '1') {
      document.getElementById('rightAdAside')?.classList.add('hidden');
      document.getElementById('rightAdAsideMobile')?.classList.add('hidden');
    }
  } catch (e) {}
})();

(function () {
  const XP_KEY = 'poliflip_demo_xp';
  let xp = 140;
  try {
    const v = Number(localStorage.getItem(XP_KEY));
    if (!Number.isNaN(v) && v > 0) xp = v;
  } catch (e) {}

  const renderTier = () => {
    const isGold = xp >= 200;
    const maxXp = isGold ? 400 : 200;
    const pct = Math.min(100, Math.round((xp / maxXp) * 100));
    const tTitle = document.getElementById('rtTierTitle');
    const tSub = document.getElementById('rtTierSub');
    const xpTxt = document.getElementById('rtXpText');
    const pctTxt = document.getElementById('rtPctText');
    const xpBar = document.getElementById('rtXpBar');
    const appTxt = document.getElementById('rtAppText');
    if (tTitle) tTitle.textContent = isGold ? 'Lv.3 골드' : 'Lv.2 실버';
    if (tSub) tSub.textContent = isGold ? '공약 팩트체커 · ×1.5' : '동네 감시단 · ×1.2';
    if (xpTxt) xpTxt.textContent = `${xp} / ${maxXp} XP`;
    if (pctTxt) pctTxt.textContent = `${pct}%`;
    if (xpBar) xpBar.style.width = `${pct}%`;
    if (appTxt) appTxt.textContent = isGold ? '승인 10건' : '승인 5건';
  };

  renderTier();
  document.getElementById('rtGainXpBtn')?.addEventListener('click', () => {
    xp = xp >= 400 ? 140 : xp + 30;
    try {
      localStorage.setItem(XP_KEY, String(xp));
    } catch (e) {}
    renderTier();
  });
})();
