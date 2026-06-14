import Component from '../core/Component.js';
import StateManager from '../services/StateManager.js';

/**
 * Loader — full-screen overlay spinner bound to isLoading state.
 */
export default class Loader extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#loader');

    /** @type {StateManager} */
    this._stateManager = StateManager.getInstance();

    // Toggle visibility when isLoading changes.
    this._stateManager.on('stateChange', ({ key, value }) => {
      if (key === 'isLoading') {
        if (value) {
          this.show();
        } else {
          this.hide();
        }
      }
    });
  }

  render() {
    this.container.innerHTML = `
      <div class="loader-overlay hidden">
        <div class="loader-spinner"></div>
        <span class="loader-text">Загрузка…</span>
      </div>
    `;
  }

  afterRender() {
    // Initial sync with current state.
    const { isLoading } = this._stateManager.getState();
    if (isLoading) {
      this.show();
    }
  }

  /**
   * Show the loading overlay.
   */
  show() {
    const overlay = this.$('.loader-overlay');
    if (overlay) {
      overlay.classList.remove('hidden');
    }
  }

  /**
   * Hide the loading overlay.
   */
  hide() {
    const overlay = this.$('.loader-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }
}
