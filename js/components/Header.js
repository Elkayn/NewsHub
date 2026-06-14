import Component from '../core/Component.js';

/**
 * Header — Bootstrap dark navbar with glass effect.
 */
export default class Header extends Component {
  constructor(containerSelector) {
    super(containerSelector || '#app-header');
  }

  render() {
    const currentPath = window.location.pathname;
    const isIndex =
      currentPath.endsWith('index.html') ||
      currentPath.endsWith('/') ||
      currentPath === '';
    const isAdd = currentPath.endsWith('addEntity.html');

    this.container.innerHTML = `
      <nav class="navbar navbar-expand-md navbar-dark site-header fixed-top">
        <div class="container">
          <a class="navbar-brand brand-gradient" href="index.html">
            <i class="bi bi-newspaper me-2"></i>NewsHub
          </a>

          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMain"
            aria-controls="navbarMain"
            aria-expanded="false"
            aria-label="Меню навигации"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navbarMain">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link${isIndex ? ' active' : ''}" href="index.html">
                  <i class="bi bi-house-door me-1"></i>Главная
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link${isAdd ? ' active' : ''}" href="addEntity.html">
                  <i class="bi bi-plus-circle me-1"></i>Добавить новость
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    `;
  }

  afterRender() {
    // No additional event binding required for navigation.
  }
}
