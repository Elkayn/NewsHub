/**
 * Функции валидации форм
 * @module utils/validators
 */

/**
 * Валидация формы добавления новости
 * @param {Object} data — данные формы { title, description, content, urlToImage, url, source, author }
 * @returns {{ isValid: boolean, errors: Object }}
 */
export function validateNewsForm(data) {
  const errors = {};

  // Заголовок (обязательно, минимум 5 символов)
  const titleReq = validateRequired(data.title, 'Заголовок');
  if (titleReq) {
    errors.title = titleReq;
  } else {
    const titleMin = validateMinLength(data.title, 5, 'Заголовок');
    if (titleMin) errors.title = titleMin;
  }

  // Описание (обязательно, минимум 10 символов)
  const descReq = validateRequired(data.description, 'Описание');
  if (descReq) {
    errors.description = descReq;
  } else {
    const descMin = validateMinLength(data.description, 10, 'Описание');
    if (descMin) errors.description = descMin;
  }

  // Содержимое (обязательно)
  const contentReq = validateRequired(data.content, 'Содержимое');
  if (contentReq) errors.content = contentReq;

  // URL изображения (необязательно, но если указан — должен быть валидным)
  if (data.urlToImage && data.urlToImage.trim()) {
    const imgUrl = validateUrl(data.urlToImage);
    if (imgUrl) errors.urlToImage = imgUrl;
  }

  // URL источника (необязательно, но если указан — валидный)
  if (data.url && data.url.trim()) {
    const srcUrl = validateUrl(data.url);
    if (srcUrl) errors.url = srcUrl;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Проверка обязательного поля
 * @param {string} value
 * @param {string} fieldName — название поля для сообщения об ошибке
 * @returns {string|null} — сообщение об ошибке или null
 */
export function validateRequired(value, fieldName) {
  if (!value || !value.trim()) {
    return `${fieldName} обязательно для заполнения`;
  }
  return null;
}

/**
 * Валидация URL
 * @param {string} url
 * @returns {string|null}
 */
export function validateUrl(url) {
  if (!url) return null;
  try {
    new URL(url);
    return null;
  } catch {
    return 'Введите корректный URL (например, https://example.com)';
  }
}

/**
 * Проверка минимальной длины
 * @param {string} value
 * @param {number} min
 * @param {string} fieldName
 * @returns {string|null}
 */
export function validateMinLength(value, min, fieldName) {
  if (value && value.trim().length < min) {
    return `${fieldName} должен содержать минимум ${min} символов`;
  }
  return null;
}
