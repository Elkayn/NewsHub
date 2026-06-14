import EventEmitter from '../core/EventEmitter.js';

/**
 * StateManager — Singleton + Observer pattern.
 * Centralised application state with granular change events.
 */
export default class StateManager extends EventEmitter {
  /** @type {StateManager|null} */
  static _instance = null;

  /**
   * Returns the single StateManager instance.
   * @returns {StateManager}
   */
  static getInstance() {
    if (!StateManager._instance) {
      StateManager._instance = new StateManager();
    }
    return StateManager._instance;
  }

  constructor() {
    super();

    if (StateManager._instance) {
      return StateManager._instance;
    }

    /** @private */
    this._state = {
      articles: [],
      currentPage: 1,
      totalResults: 0,
      pageSize: 10,
      sortBy: 'publishedAt',
      searchQuery: '',
      isLoading: false,
      error: null,
      scrollMode: false,
    };

    StateManager._instance = this;
  }

  /**
   * Returns a shallow copy of the current state.
   * @returns {Object}
   */
  getState() {
    return { ...this._state };
  }

  /**
   * Merges partial state and emits 'stateChange' for every changed key.
   * @param {Object} partial
   */
  setState(partial) {
    const prev = { ...this._state };

    Object.keys(partial).forEach((key) => {
      if (this._state[key] !== partial[key]) {
        this._state[key] = partial[key];
        this.emit('stateChange', {
          key,
          value: partial[key],
          state: this.getState(),
        });
      }
    });
  }

  /**
   * Convenience helper — resets the page counter to 1.
   */
  resetPagination() {
    this.setState({ currentPage: 1 });
  }
}
