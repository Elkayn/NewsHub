import Component from '../core/Component.js';

/**
 * Footer — attribution and copyright.
 */
export default class Footer extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#app-footer');
  }

  render() {
    this.container.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="row align-items-center gy-3">
            <div class="col-md-6 text-center text-md-start">
              <span class="site-footer__brand">
                <i class="bi bi-newspaper me-1"></i>NewsHub
              </span>
            </div>
            <div class="col-md-6 text-center text-md-end">
              <span class="site-footer__attr">
                Powered by
                <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer">
                  NewsAPI.org
                </a>
              </span>
            </div>
          </div>
          <div class="row mt-3">
            <div class="col text-center">
              <small class="site-footer__copy">&copy; 2024 NewsHub. Все права защищены.</small>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  afterRender() {
    // Static content — no runtime bindings.
  }
}
