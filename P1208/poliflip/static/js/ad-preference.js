(function () {
  try {
    if (localStorage.getItem('gongyak_supporter_adfree_v1') === 'true') {
      const ad = document.getElementById('rightAdAside');
      if (ad) ad.classList.add('hidden');
    }
  } catch (e) {}
})();
