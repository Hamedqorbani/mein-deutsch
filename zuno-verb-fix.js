/* Zuno verb conjugator hotfix: make the main action reliable and show errors visibly. */
(function () {
  'use strict';
  function ready() {
    const input = document.getElementById('verbInput');
    const button = document.getElementById('conjugate');
    const output = document.getElementById('verbOutput');
    if (!input || !button || !output || window.__zunoVerbHotfix) return;
    window.__zunoVerbHotfix = true;

    function run() {
      const value = input.value.trim().toLocaleLowerCase('de-DE');
      if (!value) {
        output.innerHTML = '<div class="result">لطفاً مصدر فعل را وارد کن؛ مثلاً <b dir="ltr">machen</b> یا <b dir="ltr">sein</b>.</div>';
        input.focus();
        return;
      }
      try {
        if (typeof window.conj !== 'function') {
          throw new Error('تابع صرف فعل بارگذاری نشده است.');
        }
        window.conj();
        if (!output.innerHTML.trim()) {
          output.innerHTML = '<div class="result">صرفی نمایش داده نشد. فعل را به شکل مصدر آلمانی وارد کن؛ مثل <b dir="ltr">lernen</b>.</div>';
        }
      } catch (err) {
        output.innerHTML = '<div class="result"><b>خطا در صرف فعل</b><p>اجرای جدول صرف با خطا روبه‌رو شد. لطفاً یک‌بار صفحه را تازه‌سازی کن.</p><small dir="ltr">' +
          String(err && err.message || err).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])) +
          '</small></div>';
        console.error('Zuno verb conjugation error:', err);
      }
    }

    button.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      run();
    }, true);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopImmediatePropagation();
        run();
      }
    }, true);

    // Keep suggestions and library entries using the same dependable action.
    document.addEventListener('click', function (e) {
      const suggestion = e.target.closest && e.target.closest('[data-verb-suggest], [data-verb]');
      if (!suggestion) return;
      setTimeout(run, 0);
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
  else ready();
})();