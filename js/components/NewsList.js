import Component from '../core/Component.js';
import StateManager from '../services/StateManager.js';
import NewsCard from './NewsCard.js';
import { saveToSession } from '../utils/helpers.js';

/**
 * NewsList — renders the grid of news cards, skeleton loaders, and empty states.
 */
export default class NewsList extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#news-list');

    /** @type {StateManager} */
    this._stateManager = StateManager.getInstance();

    // React to relevant state changes.
    this._stateManager.on('stateChange', ({ key }) => {
      if ((key === 'articles' || key === 'isLoading') && this._isMounted) {
        this.render();
        this.afterRender();
      }
    });
  }

  render() {
    const { articles, isLoading } = this._stateManager.getState();

    // Loading skeleton
    if (isLoading && articles.length === 0) {
      this.container.innerHTML = this._renderSkeletons(6);
      return;
    }

    // Empty state
    if (articles.length === 0 && !isLoading) {
      this.container.className = 'news-list empty-state';
      this.container.innerHTML = `
        <i class="bi bi-inbox empty-icon"></i>
        <h2 class="empty-title">Ничего не найдено</h2>
        <p class="empty-description">Попробуйте изменить параметры поиска или вернитесь позже</p>
      `;
      return;
    }

    // Render article cards — directly inside the .news-list container
    this.container.className = 'news-list';
    const cardsHtml = articles
      .map((article) => new NewsCard(article).render())
      .join('');

    this.container.innerHTML = cardsHtml + (isLoading ? this._renderSkeletons(3) : '');
  }

  afterRender() {
    const { articles } = this._stateManager.getState();

    // Bind click on each card → navigate to detail page
    const cards = this.$$('.news-card');
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.articleId, 10);
        const article = articles.find((a) => a.id === id);
        if (article) {
          saveToSession('currentArticle', article);
          window.location.href = 'detail.html';
        }
      });
    });
  }

  /**
   * Generate skeleton-card HTML.
   * @param {number} count
   * @returns {string}
   * @private
   */
  _renderSkeletons(count) {
    return Array.from({ length: count })
      .map(
        () => `
        <div class="skeleton-card">
          <div class="skeleton-card__image"></div>
          <div class="skeleton-card__body">
            <div class="skeleton-card__line skeleton-card__line--title"></div>
            <div class="skeleton-card__line skeleton-card__line--text"></div>
            <div class="skeleton-card__line skeleton-card__line--text-short"></div>
            <div class="skeleton-card__line skeleton-card__line--meta"></div>
          </div>
        </div>
      `
      )
      .join('');
  }
}
