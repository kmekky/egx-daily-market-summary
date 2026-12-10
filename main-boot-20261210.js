(function(){
  var parts = window.__egxParts || [];
  var code = parts.join('');
  if (!code) { document.body.setAttribute('data-egx-error', 'bundle missing'); return; }
  try { (0, eval)(code); } catch (e) { document.body.setAttribute('data-egx-error', String(e && e.message || e)); }
})();
