import StateManager from './services/StateManager.js';
import HttpClient from './core/HttpClient.js';

import Header from './components/Header.js';
import Footer from './components/Footer.js';
import NewsDetail from './components/NewsDetail.js';
import Loader from './components/Loader.js';
import ErrorHandler from './components/ErrorHandler.js';

class DetailApp {
  constructor() {
    this.state = StateManager.getInstance();

    HttpClient.getInstance().setOnLoadingChange(isLoading => {
      this.state.setState({ isLoading });
    });

    this.header = new Header('#app-header');
    this.footer = new Footer('#app-footer');
    this.newsDetail = new NewsDetail('#news-detail');
    this.loader = new Loader('#loader');
    this.errorHandler = new ErrorHandler('#error-container');

    this.init();
  }

  async init() {
    this.mountAll();
    this.renderDetail();
  }

  mountAll() {
    this.header.mount();
    this.footer.mount();
    this.newsDetail.mount();
    this.loader.mount();
    this.errorHandler.mount();
  }

  renderDetail() {
    this.newsDetail.mount();
  }
}

document.addEventListener('DOMContentLoaded', () => new DetailApp());
