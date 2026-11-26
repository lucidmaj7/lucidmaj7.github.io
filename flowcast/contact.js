(function () {
  'use strict';

  const selector = document.getElementById('contact-language');
  selector.addEventListener('change', function () {
    window.location.assign(selector.value);
  });
})();
