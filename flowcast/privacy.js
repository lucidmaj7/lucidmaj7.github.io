(function () {
  'use strict';

  const selector = document.getElementById('policy-language');
  selector.addEventListener('change', function () {
    window.location.assign(selector.value);
  });
})();
