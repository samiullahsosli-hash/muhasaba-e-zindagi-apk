 (function () {
  window.addEventListener('muhasaba:openMashwara', function () {
    if (window.AdminRabtaModule && typeof window.AdminRabtaModule.open === 'function') {
      window.AdminRabtaModule.open();
    }
  });
})();