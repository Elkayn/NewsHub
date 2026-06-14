import HttpClient from '../core/HttpClient.js';
import { CONFIG } from '../config.js';
import { formatDate } from '../utils/helpers.js';

/**
 * NewsService — Repository pattern.
 * Provides high-level methods for fetching and submitting news articles.
 */
export default class NewsService {
  constructor() {
    /** @type {HttpClient} */
    this.http = HttpClient.getInstance();
  }

  /**
   * Fetch top headlines.
   * @param {Object} params
   * @param {string}  [params.country]
   * @param {string}  [params.category]
   * @param {string}  [params.q]
   * @param {number}  [params.pageSize]
   * @param {number}  [params.page]
   * @returns {Promise<{articles: Array, totalResults: number}>}
   */
  async getTopHeadlines({
    country = CONFIG.DEFAULT_COUNTRY,
    category,
    q,
    pageSize = CONFIG.DEFAULT_PAGE_SIZE,
    page = 1,
  } = {}) {
    const params = { country, pageSize, page };
    if (category) params.category = category;
    if (q) params.q = q;

    const data = await this.http.get(`${CONFIG.BASE_URL}/top-headlines`, params);

    return {
      articles: data.articles.map((a, i) =>
        this._mapArticle(a, (page - 1) * pageSize + i)
      ),
      totalResults: Math.min(data.totalResults, CONFIG.MAX_RESULTS),
    };
  }

  /**
   * Search news via the /everything endpoint.
   * @param {Object} params
   * @param {string}  params.q
   * @param {string}  [params.sortBy]
   * @param {number}  [params.pageSize]
   * @param {number}  [params.page]
   * @param {string}  [params.language]
   * @returns {Promise<{articles: Array, totalResults: number}>}
   */
  async searchNews({
    q,
    sortBy = CONFIG.DEFAULT_SORT,
    pageSize = CONFIG.DEFAULT_PAGE_SIZE,
    page = 1,
    language = 'ru',
  } = {}) {
    const serverSort = CONFIG.SORT_OPTIONS.find((o) => o.value === sortBy)?.server
      ? sortBy
      : 'publishedAt';

    const data = await this.http.get(`${CONFIG.BASE_URL}/everything`, {
      q,
      sortBy: serverSort,
      pageSize,
      page,
      language,
    });

    return {
      articles: data.articles.map((a, i) =>
        this._mapArticle(a, (page - 1) * pageSize + i)
      ),
      totalResults: Math.min(data.totalResults, CONFIG.MAX_RESULTS),
    };
  }

  /**
   * Submit a new article (POST).
   * @param {Object} articleData
   * @returns {Promise<Object>}
   */
  async addNews(articleData) {
    return await this.http.post(`${CONFIG.BASE_URL}/everything`, articleData);
  }

  /**
   * Map a raw API article into the application's Article shape.
   * @param {Object} raw  — raw article from the API
   * @param {number} index — sequential index for a stable id
   * @returns {Object}
   * @private
   */
  _mapArticle(raw, index) {
    return {
      id: index,
      title: raw.title || 'Без заголовка',
      description: raw.description || '',
      content: raw.content || '',
      url: raw.url || '#',
      urlToImage: raw.urlToImage || null,
      source: raw.source?.name || 'Неизвестный источник',
      author: raw.author || 'Неизвестный автор',
      publishedAt: raw.publishedAt,
      formattedDate: formatDate(raw.publishedAt),
    };
  }
}
