import Component from '../core/Component.js';
import { debounce } from '../utils/helpers.js';
import { CONFIG } from '../config.js';

/**
 * SearchBar — debounced text search with clear button.
 */
export default class SearchBar extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#search-section');
  }

  render() {
    this.container.innerHTML = `
      <div class="search-bar">
        <input
          type="text"
          class="search-bar__input"
          placeholder="Поиск новостей..."
          aria-label="Поиск новостей"
        />
        <button class="search-bar__clear" type="button" aria-label="Очистить поиск" style="display:none;">
          <i class="bi bi-x-lg"></i>
        </button>
        <button class="search-bar__btn" type="button" aria-label="Искать">
          <i class="bi bi-search"></i>
        </button>
      </div>
    `;
  }

  afterRender() {
    const input = this.$('.search-bar__input');
    const clearBtn = this.$('.search-bar__clear');
    const searchBtn = this.$('.search-bar__btn');

    if (!input) return;

    // Toggle clear-button visibility
    const toggleClear = () => {
      if (clearBtn) {
        clearBtn.style.display = input.value.trim() ? 'flex' : 'none';
      }
    };

    // Debounced handler
    const debouncedSearch = debounce((query) => {
      this.emit('search', query);
    }, CONFIG.DEBOUNCE_DELAY);

    input.addEventListener('input', () => {
      toggleClear();
      debouncedSearch(input.value.trim());
    });

    // Enter key — immediate emit
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.emit('search', input.value.trim());
      }
    });

    // Clear button
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        toggleClear();
        this.emit('search', '');
        input.focus();
      });
    }

    // Search button
    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        this.emit('search', input.value.trim());
      });
    }
  }
}
