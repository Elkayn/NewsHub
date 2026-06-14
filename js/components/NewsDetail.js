import Component from '../core/Component.js';
import { loadFromSession, escapeHtml } from '../utils/helpers.js';

/**
 * NewsDetail — full article view loaded from session storage.
 */
export default class NewsDetail extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#news-detail');
  }

  render() {
    const article = loadFromSession('currentArticle');

    if (!article) {
      this.container.innerHTML = `
        <div class="news-detail__placeholder">
          <i class="bi bi-journal-x"></i>
          <h3>Статья не найдена</h3>
          <p>Возможно, срок хранения истёк или ссылка некорректна.</p>
          <a href="index.html" class="btn-original" style="margin-top: 1rem; display: inline-flex;">
            <i class="bi bi-arrow-left me-2"></i>Вернуться к новостям
          </a>
        </div>
      `;
      return;
    }

    const heroImage = article.urlToImage
      ? `<img
            class="news-detail__hero"
            src="${escapeHtml(article.urlToImage)}"
            alt="${escapeHtml(article.title)}"
            onerror="this.outerHTML='<div class=\\'news-detail__hero-placeholder\\'><i class=\\'bi bi-image\\'></i></div>'"
          />`
      : '<div class="news-detail__hero-placeholder"><i class="bi bi-image"></i></div>';

    this.container.innerHTML = `
      <article class="news-detail">
        ${heroImage}

        <h1 class="news-detail__title">${escapeHtml(article.title)}</h1>

        <div class="news-detail__meta">
          <span class="news-detail__meta-item">
            <i class="bi bi-person-fill"></i>${escapeHtml(article.author)}
          </span>
          <span class="news-detail__meta-item">
            <i class="bi bi-broadcast"></i><span class="source-name">${escapeHtml(article.source)}</span>
          </span>
          <span class="news-detail__meta-item">
            <i class="bi bi-calendar3"></i>${article.formattedDate}
          </span>
        </div>

        <div class="news-detail__content">
          <p>${escapeHtml(article.description)}</p>
          ${article.content ? `<p>${escapeHtml(article.content)}</p>` : ''}
        </div>

        <div class="news-detail__actions">
          <a
            href="${escapeHtml(article.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-original"
          >
            <i class="bi bi-box-arrow-up-right"></i>Читать оригинал
          </a>
          <button class="btn-back detail-actions__back">
            <i class="bi bi-arrow-left"></i>Назад к новостям
          </button>
        </div>
      </article>
    `;
  }

  afterRender() {
    const backBtn = this.$('.detail-actions__back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = 'index.html';
        }
      });
    }
  }
}
