/*
 * EauDiary — ads setup
 * Loads in the <head> of EVERY page. Edit only this file to change ad code site-wide.
 * Add Mowplayer (or other) script URLs to `scripts`. Set `enabled: true` to show the reserved slots.
 * Slots: scc-home-leaderboard, scc-article-incontent, scc-article-sidebar, scc-finder-leaderboard
 */
window.SCC_ADS = {
  enabled: false,
  scripts: [
    // 'https://ejs2.mowplayer.com/XXXXXXXXXXXX/mow.js',
    // 'https://ejs.mowplayer.com/js/player/XXXXXXXXXX.js',
  ],
  setup: function () {}
};
(function (cfg) {
  cfg.scripts.forEach(function (src) {
    if (document.querySelector('script[src="' + src + '"]')) return;
    var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
  });
  if (cfg.enabled) document.documentElement.classList.add('ads-on');
  try { cfg.setup(); } catch (e) { console.error('SCC_ADS setup error', e); }
})(window.SCC_ADS);
