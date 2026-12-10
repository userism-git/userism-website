(async function () {
  const mount = document.getElementById('newsletter-form');
  if (!mount) return;

  const loadScript = (src, opts = {}) =>
    new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      Object.assign(s, opts);
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });

  // Brevo stylesheet
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://sibforms.com/forms/end-form/build/sib-styles.css';
  document.head.appendChild(link);

  // 1. Inject the form markup
  const html = await fetch('/newsletter.html').then(r => r.text());
  mount.innerHTML = html;

  // 2. Brevo config, must exist before main.js
  window.REQUIRED_CODE_ERROR_MESSAGE = 'Please choose a country code';
  window.LOCALE = 'en';
  window.EMAIL_INVALID_MESSAGE = window.SMS_INVALID_MESSAGE =
    'The information provided is invalid. Please review the field format and try again.';
  window.REQUIRED_ERROR_MESSAGE = 'This field cannot be left blank. ';
  window.GENERIC_INVALID_MESSAGE = window.EMAIL_INVALID_MESSAGE;
  window.INVALID_NUMBER = window.EMAIL_INVALID_MESSAGE;
  window.INVALID_DATE = 'Please enter a valid date';
  window.REQUIRED_MULTISELECT_MESSAGE = 'Please select at least 1 option';
  window.translation = {
    common: {
      selectedList: '{quantity} list selected',
      selectedLists: '{quantity} lists selected',
      selectedOption: '{quantity} selected',
      selectedOptions: '{quantity} selected',
    },
  };
  window.AUTOHIDE = false;

  // 3. Captcha callback (same as in your working snippet)
  window.handleCaptchaResponse = function () {
    document.getElementById('sib-captcha')
      .dispatchEvent(new Event('captchaChange'));
    window.grecaptcha = window.turnstile;
  };

  // 4. Scripts in order: Turnstile first, then Brevo
  await loadScript('https://challenges.cloudflare.com/turnstile/v0/api.js');
  await loadScript('https://sibforms.com/forms/end-form/build/main.js');
})();
