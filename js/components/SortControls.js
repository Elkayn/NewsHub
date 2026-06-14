import Component from '../core/Component.js';
import { CONFIG } from '../config.js';
import StateManager from '../services/StateManager.js';

/**
 * SortControls — dropdown for choosing article sort order.
 */
export default class SortControls extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#sort-controls');

    /** @type {StateManager} */
    this._stateManager = StateManager.getInstance();

    // Keep the select in sync when sortBy changes externally.
    this._stateManager.on('stateChange', ({ key, value }) => {
      if (key === 'sortBy') {
        const select = this.$('.sort-controls__select');
        if (select && select.value !== value) {
          select.value = value;
        }
      }
    });
  }

  render() {
    const { sortBy } = this._stateManager.getState();

    const optionsHtml = CONFIG.SORT_OPTIONS.map(
      (opt) =>
        `<option value="${opt.value}"${opt.value === sortBy ? ' selected' : ''}>${opt.label}</option>`
    ).join('');

    this.container.innerHTML = `
      <div class="sort-controls">
        <label class="sort-controls__label" for="sort-select">
          <i class="bi bi-sort-down me-1"></i>Сортировка:
        </label>
        <select id="sort-select" class="form-select sort-controls__select">
          ${optionsHtml}
        </select>
      </div>
    `;
  }

  afterRender() {
    const select = this.$('.sort-controls__select');
    if (!select) return;

    select.addEventListener('change', () => {
      this.emit('sort', select.value);
    });
  }
}
