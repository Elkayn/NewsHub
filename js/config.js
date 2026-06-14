/**
 * Конфигурация приложения NewsHub
 * @module config
 */
export const CONFIG = {
  /** API-ключ NewsAPI (замените на свой) */
  API_KEY: '6237ccc8d9df43d9809f4d593d416114',

  /** Базовый URL NewsAPI v2 */
  BASE_URL: 'https://newsapi.org/v2',

  /** Страна по умолчанию для top-headlines */
  DEFAULT_COUNTRY: 'us',

  /** Количество элементов на странице по умолчанию */
  DEFAULT_PAGE_SIZE: 10,

  /** Сортировка по умолчанию */
  DEFAULT_SORT: 'publishedAt',

  /** Задержка debounce для поиска (мс) */
  DEBOUNCE_DELAY: 300,

  /** Максимум результатов на бесплатном тарифе NewsAPI */
  MAX_RESULTS: 100,

  /** Доступные размеры страниц */
  PAGE_SIZES: [5, 10, 15],

  /** Опции сортировки */
  SORT_OPTIONS: [
    { value: 'publishedAt', label: 'По дате', server: true },
    { value: 'popularity', label: 'По популярности', server: true },
    { value: 'relevancy', label: 'По релевантности', server: true },
    { value: 'title-asc', label: 'Заголовок (А-Я)', server: false },
    { value: 'title-desc', label: 'Заголовок (Я-А)', server: false },
    { value: 'description-asc', label: 'Описание (А-Я)', server: false },
    { value: 'description-desc', label: 'Описание (Я-А)', server: false }
  ]
};
