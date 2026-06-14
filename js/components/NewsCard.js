import { escapeHtml, truncateText } from '../utils/helpers.js';

/**
 * NewsCard — plain class (NOT a Component subclass).
 * Produces an HTML string for a single news article card.
 */
export default class NewsCard {
  /**
   * @param {Object} article — mapped article object from NewsService
   */
  constructor(article) {
    /** @type {Object} */
    this.article = article;
  }

  /**
   * Returns the full card HTML.
   * @returns {string}
   */
  render() {
    const { article } = this;

    const imageHtml = article.urlToImage
      ? `<img
            class="news-card__image"
            src="${escapeHtml(article.urlToImage)}"
            alt="${escapeHtml(article.title)}"
            loading="lazy"
            onerror="this.parentElement.innerHTML='<div class=\\'news-card__image-placeholder\\'><i class=\\'bi bi-newspaper\\'></i></div>'"
          />`
      : '<div class="news-card__image-placeholder"><i class="bi bi-newspaper"></i></div>';

    return `
      <article class="news-card" data-article-id="${article.id}">
        <div class="news-card__image-wrapper">
          ${imageHtml}
        </div>
        <div class="news-card__body">
          <h3 class="news-card__title">${escapeHtml(article.title)}</h3>
          <p class="news-card__description">${escapeHtml(truncateText(article.description, 120))}</p>
          <div class="news-card__meta">
            <span class="news-card__source">
              <i class="bi bi-broadcast me-1"></i>${escapeHtml(article.source)}
            </span>
            <span class="news-card__date">
              <i class="bi bi-calendar3 me-1"></i>${article.formattedDate}
            </span>
          </div>
        </div>
      </article>
    `;
  }
}
