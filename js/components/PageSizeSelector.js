import Component from '../core/Component.js';
import { CONFIG } from '../config.js';
import StateManager from '../services/StateManager.js';

/**
 * PageSizeSelector — button group for choosing articles per page.
 */
export default class PageSizeSelector extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#page-size-selector');

    /** @type {StateManager} */
    this._stateManager = StateManager.getInstance();

    // Re-render when pageSize changes externally.
    this._stateManager.on('stateChange', ({ key }) => {
      if (key === 'pageSize' && this._isMounted) {
        this.render();
        this.afterRender();
      }
    });
  }

  render() {
    const { pageSize } = this._stateManager.getState();

    const buttonsHtml = CONFIG.PAGE_SIZES.map(
      (size) =>
        `<button class="btn-size${size === pageSize ? ' active' : ''}" data-size="${size}">${size}</button>`
    ).join('');

    this.container.innerHTML = `
      <div class="page-size-selector">
        <label class="page-size-selector__label">
          <i class="bi bi-grid me-1"></i>На странице:
        </label>
        <div class="page-size-group">
          ${buttonsHtml}
        </div>
      </div>
    `;
  }

  afterRender() {
    const buttons = this.$$('.btn-size');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const size = parseInt(btn.dataset.size, 10);
        this.emit('pageSizeChange', size);
      });
    });
  }
}
