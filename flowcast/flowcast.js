(function () {
  'use strict';

  const selector = document.getElementById('language');
  const supported = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const korean = {};
  document.querySelectorAll('[data-i18n]').forEach(function (element) {
    korean[element.dataset.i18n] = element.textContent;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (element) {
    korean[element.dataset.i18nAlt] = element.alt;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
    korean[element.dataset.i18nAria] = element.getAttribute('aria-label');
  });
  korean.metaTitle = document.title;
  korean.metaDescription = document.querySelector('meta[name="description"]').content;

  function preferredLanguage() {
    const query = new URLSearchParams(window.location.search).get('lang');
    if (supported.includes(query)) return query;
    const preferred = (navigator.languages || [navigator.language || 'en'])[0].toLowerCase();
    if (/^zh/.test(preferred)) return /hant|tw|hk|mo/.test(preferred) ? 'zh-Hant' : 'zh-Hans';
    if (/^ko/.test(preferred)) return 'ko';
    if (/^ja/.test(preferred)) return 'ja';
    return 'en';
  }

  function applyLanguage(language, catalog) {
    const copy = language === 'ko' ? korean : catalog[language];
    if (!copy) return;
    document.documentElement.lang = language;
    document.title = copy.metaTitle;
    document.querySelector('meta[name="description"]').content = copy.metaDescription;
    document.querySelector('meta[property="og:title"]').content = copy.metaTitle;
    document.querySelector('meta[property="og:description"]').content = copy.metaDescription;
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      element.textContent = copy[element.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (element) {
      element.alt = copy[element.dataset.i18nAlt];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
      element.setAttribute('aria-label', copy[element.dataset.i18nAria]);
    });
    document.querySelectorAll('[data-screen]').forEach(function (element) {
      element.src = 'images/' + language + '/' + element.dataset.screen + '.jpg';
    });
    document.querySelectorAll('[data-open-screen]').forEach(function (element) {
      element.href = 'images/' + language + '/' + element.dataset.openScreen + '.jpg';
    });
    document.querySelectorAll('[data-privacy]').forEach(function (element) {
      element.href = language === 'ko' ? 'privacy.html' : 'privacy-' + language + '.html';
    });
    document.querySelectorAll('[data-contact]').forEach(function (element) {
      element.href = language === 'ko' ? 'contact.html' : 'contact-' + language + '.html';
    });
    selector.value = language;
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url);
  }

  document.querySelectorAll('[data-scene-button]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelector('.hero-stage').dataset.scene = button.dataset.sceneButton;
      document.querySelectorAll('[data-scene-button]').forEach(function (option) {
        option.setAttribute('aria-pressed', String(option === button));
      });
    });
  });

  selector.disabled = true;
  fetch('locales.json').then(function (response) {
    if (!response.ok) throw new Error('언어 데이터를 불러오지 못했습니다.');
    return response.json();
  }).then(function (catalog) {
    for (const language of supported.filter(function (value) { return value !== 'ko'; })) {
      if (!catalog[language] || Object.keys(korean).some(function (key) { return typeof catalog[language][key] !== 'string'; })) {
        throw new Error('언어별 문구가 누락됐습니다: ' + language);
      }
    }
    applyLanguage(preferredLanguage(), catalog);
    selector.disabled = false;
    selector.addEventListener('change', function () { applyLanguage(selector.value, catalog); });
  }).catch(function (error) {
    selector.closest('.language-picker').hidden = true;
    console.error(error);
  });
})();
