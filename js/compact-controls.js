// On phones, each button group inside a .controls-row is shown as a dropdown.
// The buttons stay the source of truth: picking an option clicks its button,
// and the dropdown follows whichever button the page marks as active.
(function () {
  function toSelect(seg) {
    var buttons = Array.prototype.slice.call(seg.querySelectorAll('button'));
    var select = document.createElement('select');
    select.className = 'para-select';
    select.setAttribute('aria-label', seg.getAttribute('aria-label') || '');
    buttons.forEach(function (b, i) { select.add(new Option(b.textContent.trim(), i)); });
    function sync() {
      buttons.forEach(function (b, i) { if (b.classList.contains('active')) select.value = i; });
    }
    select.addEventListener('change', function () { buttons[+select.value].click(); });
    var observer = new MutationObserver(sync);
    buttons.forEach(function (b) { observer.observe(b, { attributes: true, attributeFilter: ['class'] }); });
    seg.parentNode.insertBefore(select, seg.nextSibling);
    sync();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.controls-row .seg').forEach(toSelect);
  });
})();
