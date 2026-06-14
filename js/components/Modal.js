import Component from '../core/Component.js';

/**
 * Modal — reusable Bootstrap modal wrapper with dynamic content.
 */
export default class Modal extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#success-modal');

    /** @type {bootstrap.Modal|null} */
    this._bsModal = null;
  }

  render() {
    this.container.innerHTML = `
      <div class="modal fade" id="dynamicModal" tabindex="-1" aria-labelledby="dynamicModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="dynamicModalLabel"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button>
            </div>
            <div class="modal-body"></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрыть</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  afterRender() {
    // Nothing special until show() is called.
  }

  /**
   * Show the modal with a given title and body HTML.
   * @param {string} title
   * @param {string} bodyHtml
   */
  show(title, bodyHtml) {
    const modalEl = this.$('#dynamicModal');
    if (!modalEl) return;

    const titleEl = modalEl.querySelector('.modal-title');
    const bodyEl = modalEl.querySelector('.modal-body');

    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.innerHTML = bodyHtml;

    // Use Bootstrap's Modal API.
    if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
      this._bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
      this._bsModal.show();
    } else {
      // Fallback: manual show.
      modalEl.classList.add('show');
      modalEl.style.display = 'block';
      modalEl.removeAttribute('aria-hidden');
    }
  }

  /**
   * Hide the modal.
   */
  hide() {
    const modalEl = this.$('#dynamicModal');
    if (!modalEl) return;

    if (this._bsModal) {
      this._bsModal.hide();
    } else {
      modalEl.classList.remove('show');
      modalEl.style.display = 'none';
      modalEl.setAttribute('aria-hidden', 'true');
    }
  }
}
