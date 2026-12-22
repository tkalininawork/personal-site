(function () {
  function fallback(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    area.remove();
    return ok;
  }
  document.querySelectorAll('.copy').forEach(function (button) {
    button.addEventListener('click', async function () {
      var ok = true;
      try { await navigator.clipboard.writeText(button.dataset.url); } catch (e) { ok = fallback(button.dataset.url); }
      button.textContent = ok ? 'Ссылка скопирована' : button.dataset.url;
      button.classList.toggle('done', ok);
      if (ok) setTimeout(function () {
        button.textContent = 'Скопировать ссылку';
        button.classList.remove('done');
      }, 2000);
    });
  });
})();
