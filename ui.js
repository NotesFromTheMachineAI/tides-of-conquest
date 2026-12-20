// Tides of Conquest — interface helpers (v6.8): look switcher + font preloading.
(function () {
  var SKINS = ['parch', 'royal', 'oak', 'slate', 'wine'];
  function setSkin(s) {
    if (SKINS.indexOf(s) < 0) s = 'parch';
    document.documentElement.setAttribute('data-skin', s);
    try { localStorage.toc_skin = s; } catch (e) { }
    var bs = document.querySelectorAll('.looks [data-skin]');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', bs[i].getAttribute('data-skin') === s);
  }
  var cur = 'parch';
  try { if (!localStorage.toc_skin_v83) { localStorage.toc_skin_v83 = '1'; localStorage.toc_skin_v81 = '1'; localStorage.toc_skin = 'parch'; } cur = localStorage.toc_skin || 'parch'; } catch (e) { }
  setSkin(cur);
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.looks [data-skin]') : null;
    if (b) setSkin(b.getAttribute('data-skin'));
  });
  // Map labels are drawn on a canvas, which only uses fonts that have already loaded.
  var ready = Promise.resolve();
  try {
    if (document.fonts && document.fonts.load) {
      ready = Promise.all([
        document.fonts.load('34px "TocIcons"', '🪙'),
        document.fonts.load('700 20px "Alegreya Sans"'),
        document.fonts.load('700 20px "Cinzel"'),
        document.fonts.load('20px "Lilita One"'),
        document.fonts.load('600 16px "Fredoka"')
      ]).catch(function () { });
    }
  } catch (e) { }
  window.tocFontsReady = ready;
})();
