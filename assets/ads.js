/* Google tag (Analytics) */
(function(w,d,id){w.dataLayer=w.dataLayer||[];function gtag(){w.dataLayer.push(arguments);}w.gtag=w.gtag||gtag;gtag('js',new Date());var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+id;(d.head||d.documentElement).appendChild(s);})(window,document,'GTM-5TRWBDNJ');
/*
 * EauDiary — ads setup (loads in the <head> of EVERY page).
 * Mowplayer tags: these are the only ad scripts for this site.
 */
window.SCC_ADS = {
  enabled: false,
  scripts: [
    'https://ejs2.mowplayer.com/951068652740/mow.js',
    'https://ejs.mowplayer.com/js/player/mTkEZkWlBe.js'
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
