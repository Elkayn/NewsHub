/**
 * EventEmitter — реализация паттерна Observer
 * Базовый класс для подписки/отписки/уведомления
 * @module core/EventEmitter
 */
export default class EventEmitter {
  constructor() {
    /** @private */
    this._events = {};
  }

  /**
   * Подписка на событие
   * @param {string} event — имя события
   * @param {Function} callback — обработчик
   * @returns {EventEmitter} this (для chaining)
   */
  on(event, callback) {
    if (!this._events[event]) {
      this._events[event] = [];
    }
    this._events[event].push(callback);
    return this;
  }

  /**
   * Отписка от события
   * @param {string} event — имя события
   * @param {Function} callback — обработчик для удаления
   * @returns {EventEmitter} this
   */
  off(event, callback) {
    if (!this._events[event]) return this;
    this._events[event] = this._events[event].filter(cb => cb !== callback);
    return this;
  }

  /**
   * Уведомление подписчиков
   * @param {string} event — имя события
   * @param {...*} args — аргументы для передачи обработчикам
   * @returns {EventEmitter} this
   */
  emit(event, ...args) {
    if (!this._events[event]) return this;
    this._events[event].forEach(cb => {
      try {
        cb(...args);
      } catch (error) {
        console.error(`[EventEmitter] Ошибка в обработчике "${event}":`, error);
      }
    });
    return this;
  }

  /**
   * Одноразовая подписка — автоматически отписывается после первого вызова
   * @param {string} event
   * @param {Function} callback
   * @returns {EventEmitter} this
   */
  once(event, callback) {
    const wrapper = (...args) => {
      callback(...args);
      this.off(event, wrapper);
    };
    return this.on(event, wrapper);
  }

  /**
   * Удалить все обработчики (для конкретного события или все)
   * @param {string} [event] — если не указано, удаляет все
   * @returns {EventEmitter} this
   */
  removeAllListeners(event) {
    if (event) {
      delete this._events[event];
    } else {
      this._events = {};
    }
    return this;
  }
}
