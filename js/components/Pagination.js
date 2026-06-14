import Component from '../core/Component.js';
import StateManager from '../services/StateManager.js';
import { CONFIG } from '../config.js';

/**
 * Pagination — prev/next buttons, page indicator, and infinite-scroll toggle.
 */
export default class Pagination extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#pagination-section');

    /** @type {StateManager} */
    this._stateManager = StateManager.getInstance();

    /** @type {IntersectionObserver|null} */
    this._observer = null;

    // Re-render on relevant state changes.
    this._stateManager.on('stateChange', ({ key }) => {
      if (
        ['currentPage', 'totalResults', 'pageSize', 'scrollMode'].includes(key) &&
        this._isMounted
      ) {
        this.render();
        this.afterRender();
      }
    });
  }

  render() {
    const { currentPage, totalResults, pageSize, scrollMode } =
      this._stateManager.getState();

    const totalPages = Math.ceil(
      Math.min(totalResults, CONFIG.MAX_RESULTS) / pageSize
    );

    const prevDisabled = currentPage <= 1;
    const nextDisabled = currentPage >= totalPages || totalPages === 0;

    this.container.innerHTML = `
      <div class="pagination-wrapper">
        <div class="pagination-controls${scrollMode ? ' pagination-controls--hidden' : ''}">
          <button class="btn-page pagination-prev"${prevDisabled ? ' disabled' : ''}>
            <i class="bi bi-chevron-left"></i> Назад
          </button>

          <span class="pagination-controls__info">
            Страница <strong>${currentPage}</strong> из <strong>${totalPages || 1}</strong>
          </span>

          <button class="btn-page pagination-next"${nextDisabled ? ' disabled' : ''}>
            Вперёд <i class="bi bi-chevron-right"></i>
          </button>
        </div>

        <div class="scroll-mode-toggle">
          <label class="toggle-switch">
            <input
              type="checkbox"
              class="scroll-toggle-input"
              ${scrollMode ? 'checked' : ''}
            />
            <span class="toggle-switch__slider"></span>
          </label>
          <span>Бесконечный скролл</span>
        </div>

        ${scrollMode ? '<div class="scroll-sentinel"></div>' : ''}
      </div>
    `;
  }

  afterRender() {
    const prevBtn = this.$('.pagination-prev');
    const nextBtn = this.$('.pagination-next');
    const toggle = this.$('.scroll-toggle-input');

    const { currentPage, scrollMode } = this._stateManager.getState();

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.emit('pageChange', currentPage - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.emit('pageChange', currentPage + 1);
      });
    }

    if (toggle) {
      toggle.addEventListener('change', () => {
        const checked = toggle.checked;
        this.emit('scrollModeChange', checked);
        if (checked) {
          this._enableInfiniteScroll();
        } else {
          this._disableInfiniteScroll();
        }
      });
    }

    // If already in scroll mode, re-enable observer after re-render.
    if (scrollMode) {
      this._enableInfiniteScroll();
    }
  }

  /**
   * Create an IntersectionObserver on .scroll-sentinel.
   * @private
   */
  _enableInfiniteScroll() {
    this._disableInfiniteScroll();

    const sentinel = this.$('.scroll-sentinel');
    if (!sentinel) return;

    this._observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const { isLoading } = this._stateManager.getState();
            if (!isLoading) {
              this.emit('loadMore');
            }
          }
        });
      },
      { rootMargin: '200px' }
    );

    this._observer.observe(sentinel);
  }

  /**
   * Disconnect the existing observer.
   * @private
   */
  _disableInfiniteScroll() {
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
    }
  }

  /**
   * Clean up on unmount.
   */
  unmount() {
    this._disableInfiniteScroll();
    super.unmount();
  }
}
