import { CONFIG } from '../config.js';

/**
 * HttpClient — Singleton обёртка над fetch API
 * Автоматическая обработка ошибок, добавление API-ключа, управление loading-состоянием
 * @module core/HttpClient
 */
export default class HttpClient {
  /** @private */
  static _instance = null;

  /**
   * Получить единственный экземпляр HttpClient (Singleton)
   * @returns {HttpClient}
   */
  static getInstance() {
    if (!HttpClient._instance) {
      HttpClient._instance = new HttpClient();
    }
    return HttpClient._instance;
  }

  constructor() {
    if (HttpClient._instance) {
      return HttpClient._instance;
    }
    /** @private */
    this._onLoadingChange = null;
    /** @private */
    this._requestCount = 0;
  }

  /**
   * Установить callback для изменения loading-состояния
   * @param {Function} callback — (isLoading: boolean) => void
   */
  setOnLoadingChange(callback) {
    this._onLoadingChange = callback;
  }

  /**
   * @private
   * @param {boolean} isLoading
   */
  _setLoading(isLoading) {
    if (this._onLoadingChange) {
      this._onLoadingChange(isLoading);
    }
  }

  /**
   * Построить URL с query-параметрами
   * @private
   * @param {string} baseUrl
   * @param {Object} params
   * @returns {string}
   */
  _buildUrl(baseUrl, params = {}) {
    const url = new URL(baseUrl);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, String(value));
      }
    });
    return url.toString();
  }

  /**
   * GET-запрос
   * @param {string} url — базовый URL
   * @param {Object} params — query-параметры (apiKey добавляется автоматически)
   * @returns {Promise<Object>} — распарсенный JSON-ответ
   */
  async get(url, params = {}) {
    const fullUrl = this._buildUrl(url, { ...params, apiKey: CONFIG.API_KEY });
    return this._request(fullUrl, { method: 'GET' });
  }

  /**
   * POST-запрос
   * @param {string} url — базовый URL
   * @param {Object} body — тело запроса
   * @returns {Promise<Object>} — распарсенный JSON-ответ
   */
  async post(url, body = {}) {
    const fullUrl = this._buildUrl(url, { apiKey: CONFIG.API_KEY });
    return this._request(fullUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  }

  /**
   * Выполнить HTTP-запрос с обработкой ошибок и loading-состоянием
   * @private
   * @param {string} url
   * @param {RequestInit} options
   * @returns {Promise<Object>}
   */
  async _request(url, options = {}) {
    this._requestCount++;
    if (this._requestCount === 1) {
      this._setLoading(true);
    }

    try {
      const response = await fetch(url, options);
      
      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error(`Сервер вернул некорректный ответ (HTTP ${response.status})`);
      }

      if (!response.ok || data.status === 'error') {
        const message = data.message || `Ошибка сервера: HTTP ${response.status}`;
        throw new Error(message);
      }

      return data;
    } catch (error) {
      // Ошибка сети (fetch не выполнился)
      if (error instanceof TypeError && error.message.toLowerCase().includes('fetch')) {
        throw new Error('Ошибка сети. Проверьте подключение к интернету.');
      }
      throw error;
    } finally {
      this._requestCount--;
      if (this._requestCount === 0) {
        this._setLoading(false);
      }
    }
  }
}
