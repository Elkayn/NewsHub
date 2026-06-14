import Component from '../core/Component.js';

/**
 * ErrorHandler — toast-style notifications with auto-dismiss and global error capture.
 */
export default class ErrorHandler extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#error-container');

    /** @type {number} Maximum visible toasts at once */
    this._maxToasts = 3;
  }

  render() {
    this.container.innerHTML = `
      <div class="error-container"></div>
    `;
  }

  afterRender() {
    this.setupGlobalHandlers();
  }

  /**
   * Display an error toast.
   * @param {string} message
   */
  showError(message) {
    this._addToast(message, 'error');
  }

  /**
   * Display a success toast.
   * @param {string} message
   */
  showSuccess(message) {
    this._addToast(message, 'success');
  }

  /**
   * Attach global error listeners.
   */
  setupGlobalHandlers() {
    window.addEventListener('error', (event) => {
      this.showError(event.message || 'Произошла неизвестная ошибка');
    });

    window.addEventListener('unhandledrejection', (event) => {
      const msg =
        event.reason?.message || event.reason || 'Необработанная ошибка промиса';
      this.showError(String(msg));
    });
  }

  /**
   * Create and append a toast element with auto-removal.
   * @param {string} message
   * @param {'error'|'success'} type
   * @private
   */
  _addToast(message, type) {
    const wrapper = this.$('.error-container');
    if (!wrapper) return;

    // Enforce max-visible limit — remove oldest.
    const existing = wrapper.querySelectorAll('.error-toast');
    if (existing.length >= this._maxToasts) {
      existing[0].remove();
    }

    const toast = document.createElement('div');
    toast.className = `error-toast ${type}`;

    const icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill';

    toast.innerHTML = `
      <i class="bi ${icon} error-toast__icon ${type}"></i>
      <span class="error-toast__message">${message}</span>
      <button class="error-toast__close" aria-label="Закрыть">
        <i class="bi bi-x-lg"></i>
      </button>
    `;

    // Close button
    const closeBtn = toast.querySelector('.error-toast__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this._dismissToast(toast);
      });
    }

    wrapper.appendChild(toast);

    // Auto-remove after 5 seconds.
    setTimeout(() => {
      this._dismissToast(toast);
    }, 5000);
  }

  /**
   * Fade out and remove a toast element.
   * @param {HTMLElement} toast
   * @private
   */
  _dismissToast(toast) {
    if (!toast || !toast.parentNode) return;

    toast.classList.add('fade-out');
    toast.addEventListener(
      'animationend',
      () => {
        toast.remove();
      },
      { once: true }
    );

    // Fallback removal if animationend doesn't fire.
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 500);
  }
}
