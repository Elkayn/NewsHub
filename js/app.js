import StateManager from './services/StateManager.js';
import NewsService from './services/NewsService.js';
import HttpClient from './core/HttpClient.js';
import { CONFIG } from './config.js';

import Header from './components/Header.js';
import Footer from './components/Footer.js';
import SearchBar from './components/SearchBar.js';
import SortControls from './components/SortControls.js';
import PageSizeSelector from './components/PageSizeSelector.js';
import NewsList from './components/NewsList.js';
import Pagination from './components/Pagination.js';
import Loader from './components/Loader.js';
import ErrorHandler from './components/ErrorHandler.js';

class App {
  constructor() {
    this.state = StateManager.getInstance();
    this.newsService = new NewsService();

    HttpClient.getInstance().setOnLoadingChange(isLoading => {
      this.state.setState({ isLoading });
    });

    this.header = new Header('#app-header');
    this.footer = new Footer('#app-footer');
    this.searchBar = new SearchBar('#search-section');
    this.sortControls = new SortControls('#sort-controls');
    this.pageSizeSelector = new PageSizeSelector('#page-size-selector');
    this.newsList = new NewsList('#news-list');
    this.pagination = new Pagination('#pagination-section');
    this.loader = new Loader('#loader');
    this.errorHandler = new ErrorHandler('#error-container');

    this.init();
  }

  async init() {
    this.setupListeners();
    this.mountAll();
    await this.loadNews();
  }

  setupListeners() {
    this.searchBar.on('search', (query) => {
      this.state.setState({ searchQuery: query, currentPage: 1 });
      this.loadNews();
    });

    this.sortControls.on('sort', (sortBy) => {
      this.state.setState({ sortBy, currentPage: 1 });
      this.loadNews();
    });

    this.pageSizeSelector.on('pageSizeChange', (pageSize) => {
      this.state.setState({ pageSize: parseInt(pageSize), currentPage: 1 });
      this.loadNews();
    });

    this.pagination.on('pageChange', (page) => {
      this.state.setState({ currentPage: page });
      this.loadNews();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    this.pagination.on('loadMore', () => {
      this.loadMore();
    });

    this.pagination.on('scrollModeChange', (mode) => {
      this.state.setState({ scrollMode: mode });
    });
  }

  mountAll() {
    this.header.mount();
    this.footer.mount();
    this.searchBar.mount();
    this.sortControls.mount();
    this.pageSizeSelector.mount();
    this.newsList.mount();
    this.pagination.mount();
    this.loader.mount();
    this.errorHandler.mount();
  }

  async loadNews() {
    try {
      const { searchQuery, sortBy, pageSize, currentPage } = this.state.getState();
      let result;

      if (searchQuery && searchQuery.trim()) {
        result = await this.newsService.searchNews({
          q: searchQuery,
          sortBy,
          pageSize,
          page: currentPage
        });
      } else {
        result = await this.newsService.getTopHeadlines({
          country: CONFIG.DEFAULT_COUNTRY,
          pageSize,
          page: currentPage
        });
      }

      let articles = result.articles;

      if (sortBy === 'title-asc') {
        articles = [...articles].sort((a, b) => a.title.localeCompare(b.title));
      }
      if (sortBy === 'title-desc') {
        articles = [...articles].sort((a, b) => b.title.localeCompare(a.title));
      }
      if (sortBy === 'description-asc') {
        articles = [...articles].sort((a, b) => (a.description || '').localeCompare(b.description || ''));
      }
      if (sortBy === 'description-desc') {
        articles = [...articles].sort((a, b) => (b.description || '').localeCompare(a.description || ''));
      }

      this.state.setState({
        articles,
        totalResults: result.totalResults,
        error: null
      });
    } catch (error) {
      this.state.setState({ error: error.message, articles: [] });
    }
  }

  async loadMore() {
    const { currentPage, totalResults, pageSize, articles, searchQuery, sortBy, isLoading } = this.state.getState();

    if (isLoading) return;
    if (currentPage * pageSize >= Math.min(totalResults, CONFIG.MAX_RESULTS)) return;

    const nextPage = currentPage + 1;

    try {
      let result;

      if (searchQuery && searchQuery.trim()) {
        result = await this.newsService.searchNews({
          q: searchQuery,
          sortBy,
          pageSize,
          page: nextPage
        });
      } else {
        result = await this.newsService.getTopHeadlines({
          country: CONFIG.DEFAULT_COUNTRY,
          pageSize,
          page: nextPage
        });
      }

      this.state.setState({
        articles: [...articles, ...result.articles],
        currentPage: nextPage,
        totalResults: result.totalResults
      });
    } catch (error) {
      this.state.setState({ error: error.message });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => new App());
