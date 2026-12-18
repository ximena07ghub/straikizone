(() => {
  let toast = document.querySelector('[data-toast]');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.dataset.toast = '';
    toast.setAttribute('role','status');
    toast.setAttribute('aria-live','polite');
    document.body.appendChild(toast);
  }
  let timer = 0;
  window.StrikeZoneFeedback = {
    show(message, duration = 2400) {
      clearTimeout(timer);
      toast.textContent = message;
      toast.classList.add('is-visible');
      timer = setTimeout(() => toast.classList.remove('is-visible'), duration);
    },
    // API conservada para los módulos existentes; interacción silenciosa.
    click() {}
  };
})();
