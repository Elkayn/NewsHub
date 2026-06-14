import EventEmitter from './EventEmitter.js';

/**
 * Component — базовый UI-компонент (Template Method pattern)
 * Все UI-компоненты наследуют этот класс.
 * @module core/Component
 */
export default class Component extends EventEmitter {
  /**
   * @param {string|HTMLElement} containerSelector — CSS-селектор или DOM-элемент
   */
  constructor(containerSelector) {
    super();
    this.container = typeof containerSelector === 'string'
      ? document.querySelector(containerSelector)
      : containerSelector;
    
    /** @type {Object} Внутреннее состояние компонента */
    this.state = {};
    
    /** @private */
    this._isMounted = false;

    if (!this.container) {
      console.warn(`[Component] Контейнер "${containerSelector}" не найден в DOM`);
    }
  }

  /**
   * Обновить состояние компонента (мерж + перерисовка)
   * @param {Object} newState — частичное обновление состояния
   */
  setState(newState) {
    const prevState = { ...this.state };
    this.state = { ...this.state, ...newState };
    if (this._isMounted) {
      this.render();
      this.afterRender(prevState);
    }
  }

  /**
   * Отрисовка компонента (АБСТРАКТНЫЙ МЕТОД — переопределить в подклассе)
   * Должен обновить this.container.innerHTML
   */
  render() {
    throw new Error(`[Component] render() должен быть реализован в подклассе ${this.constructor.name}`);
  }

  /**
   * Хук после отрисовки — для привязки обработчиков событий
   * @param {Object} prevState — предыдущее состояние
   */
  afterRender(prevState) {
    // Переопределить в подклассе при необходимости
  }

  /**
   * Монтирование компонента в DOM
   * @returns {Component} this
   */
  mount() {
    this._isMounted = true;
    this.render();
    this.afterRender({});
    return this;
  }

  /**
   * Размонтирование — очистка контейнера
   * @returns {Component} this
   */
  unmount() {
    this._isMounted = false;
    if (this.container) {
      this.container.innerHTML = '';
    }
    this.removeAllListeners();
    return this;
  }

  /**
   * Найти один элемент внутри контейнера
   * @param {string} selector
   * @returns {HTMLElement|null}
   */
  $(selector) {
    return this.container?.querySelector(selector);
  }

  /**
   * Найти все элементы внутри контейнера
   * @param {string} selector
   * @returns {NodeListOf<HTMLElement>}
   */
  $$(selector) {
    return this.container?.querySelectorAll(selector) || [];
  }

  /**
   * Показать контейнер
   */
  show() {
    if (this.container) this.container.style.display = '';
  }

  /**
   * Скрыть контейнер
   */
  hide() {
    if (this.container) this.container.style.display = 'none';
  }
}
