/* EauDiary — journal search/filter + Fragrance Finder */
(function () {
  // Journal search + filters
  var input = document.getElementById('guide-search');
  if (input) {
    var cards = document.querySelectorAll('[data-search]'), empty = document.getElementById('no-results'), filt = '';
    var q0 = new URLSearchParams(location.search).get('q'); if (q0) input.value = q0;
    var go = function () {
      var q = input.value.trim().toLowerCase(), n = 0;
      cards.forEach(function (c) { var s = c.getAttribute('data-search'); var hit = (!q || s.indexOf(q) > -1) && (!filt || s.indexOf(filt) > -1); c.style.display = hit ? '' : 'none'; if (hit) n++; });
      empty.style.display = n ? 'none' : 'block';
    };
    document.querySelectorAll('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        filt = b.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        go();
      });
    });
    input.addEventListener('input', go); go();
  }

  // Fragrance Finder
  var form = document.getElementById('finder');
  if (form && window.SCC_FINDER) {
    var R = window.SCC_FINDER, out = document.getElementById('finder-result'), hint = document.getElementById('finder-hint');
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var sets = form.querySelectorAll('fieldset'), score = {}, missing = 0;
      sets.forEach(function (fs, i) {
        var c = fs.querySelector('input:checked');
        if (!c) { missing++; return; }
        c.value.split(' ').forEach(function (f, k) { score[f] = (score[f] || 0) + (k === 0 ? 2 : 1); });
      });
      if (missing) { hint.textContent = 'Please answer all ' + sets.length + ' questions (' + missing + ' left).'; return; }
      hint.textContent = '';
      var ranked = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; });
      var top = ranked[0], second = ranked[1], r = R[top];
      var html = '<img src="' + (window.SCC_FINDER_IMG||'') + '" alt="" width="1200" height="520"><div class="in"><span class="kicker">Your fragrance family</span><h2>' + esc(r.name) + '</h2><p>' + esc(r.blurb) + '</p>';
      if (second && R[second]) html += '<p><strong>Runner-up:</strong> ' + esc(R[second].name) + '. Try blends of ' + esc(r.name.toLowerCase()) + ' and ' + esc(R[second].name.toLowerCase()) + ' notes.</p>';
      if (r.notes.length) html += '<h3>Notes to explore</h3><ul>' + r.notes.map(function (n) { return '<li><a href="' + n.url + '">' + esc(n.name) + '</a></li>'; }).join('') + '</ul>';
      if (r.reads.length) html += '<h3>Read next</h3><ul>' + r.reads.map(function (x) { return '<li><a href="' + x.u + '">' + esc(x.t) + '</a></li>'; }).join('') + '</ul>';
      html += '<div><button type="button" class="btn ghost" id="finder-again">Start over</button></div></div>';
      out.innerHTML = html; out.hidden = false; out.focus(); out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('finder-again').addEventListener('click', function () { form.reset(); out.hidden = true; window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
  }
})();
