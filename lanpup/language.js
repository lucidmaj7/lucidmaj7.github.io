const selector = document.querySelector('select')
const requested = new URLSearchParams(location.search).get('lang')
const language = requested || (navigator.language || 'en')
const preferred = /^zh/i.test(language) ? 'zh-Hant' : language.split('-')[0].toLowerCase()

if (document.body.classList.contains('landing') && (requested || location.pathname.endsWith('/'))) {
  const option = Array.from(selector.options).find(item => item.lang === preferred)
  if (option && !option.selected) location.replace(option.value + location.hash)
}
selector.addEventListener('change', () => location.assign(selector.value))
