/**
 * Утилитарные функции
 * @module utils/helpers
 */

const MONTHS_RU = [
  'янв', 'фев', 'мар', 'апр', 'мая', 'июн',
  'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
];

/**
 * Форматирование ISO-даты в читаемый русский формат
 * @param {string} isoString — дата в формате ISO 8601
 * @returns {string} — "15 янв 2024, 14:30"
 */
export function formatDate(isoString) {
  if (!isoString) return 'Дата неизвестна';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return 'Дата неизвестна';
  
  const day = date.getDate();
  const month = MONTHS_RU[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${day} ${month} ${year}, ${hours}:${minutes}`;
}

/**
 * Обрезка текста с добавлением многоточия
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncateText(text, maxLength = 150) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).replace(/\s+\S*$/, '') + '…';
}

/**
 * Debounce — задержка выполнения функции
 * @param {Function} fn
 * @param {number} delay — задержка в мс
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Генерация уникального ID
 * @returns {string}
 */
export function generateId() {
  return '_' + Math.random().toString(36).substring(2, 11);
}

/**
 * Экранирование HTML для предотвращения XSS
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Получить query-параметр из URL
 * @param {string} name
 * @returns {string|null}
 */
export function getUrlParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/**
 * Сохранить данные в sessionStorage
 * @param {string} key
 * @param {*} data
 */
export function saveToSession(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('[helpers] Ошибка записи в sessionStorage:', e);
  }
}

/**
 * Прочитать данные из sessionStorage
 * @param {string} key
 * @returns {*|null}
 */
export function loadFromSession(key) {
  try {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.warn('[helpers] Ошибка чтения из sessionStorage:', e);
    return null;
  }
}
