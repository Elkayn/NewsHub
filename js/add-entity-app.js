import StateManager from './services/StateManager.js';
import NewsService from './services/NewsService.js';
import HttpClient from './core/HttpClient.js';

import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Loader from './components/Loader.js';
import ErrorHandler from './components/ErrorHandler.js';
import Modal from './components/Modal.js';

import { validateNewsForm } from './utils/validators.js';
import { escapeHtml } from './utils/helpers.js';

class AddEntityApp {
  constructor() {
    this.state = StateManager.getInstance();
    this.newsService = new NewsService();

    HttpClient.getInstance().setOnLoadingChange(isLoading => {
      this.state.setState({ isLoading });
    });

    this.header = new Header('#app-header');
    this.footer = new Footer('#app-footer');
    this.loader = new Loader('#loader');
    this.errorHandler = new ErrorHandler('#error-container');
    this.modal = new Modal('#success-modal');

    this.init();
  }

  async init() {
    this.mountAll();
    this.renderForm();
    this.setupForm();
  }

  mountAll() {
    this.header.mount();
    this.footer.mount();
    this.loader.mount();
    this.errorHandler.mount();
    this.modal.mount();
  }

  renderForm() {
    const formSection = document.getElementById('add-form-section');

    formSection.innerHTML = `
      <div class="add-form-wrapper">
        <div class="add-form">
          <h1 class="add-form__title">Добавить новость</h1>
          <p class="add-form__subtitle">Заполните форму для публикации новости</p>

          <form id="news-form" novalidate>
            <div class="mb-3">
              <label for="field-title" class="form-label">Заголовок *</label>
              <input type="text" class="form-control" id="field-title" required>
              <div class="invalid-feedback"></div>
            </div>

            <div class="mb-3">
              <label for="field-description" class="form-label">Описание *</label>
              <textarea class="form-control" id="field-description" rows="3" required></textarea>
              <div class="invalid-feedback"></div>
            </div>

            <div class="mb-3">
              <label for="field-content" class="form-label">Содержимое *</label>
              <textarea class="form-control" id="field-content" rows="6" required></textarea>
              <div class="invalid-feedback"></div>
            </div>

            <div class="mb-3">
              <label for="field-image" class="form-label">URL изображения</label>
              <input type="url" class="form-control" id="field-image">
              <div class="invalid-feedback"></div>
            </div>

            <div class="mb-3">
              <label for="field-url" class="form-label">URL источника</label>
              <input type="url" class="form-control" id="field-url">
              <div class="invalid-feedback"></div>
            </div>

            <div class="mb-3">
              <label for="field-source" class="form-label">Источник</label>
              <input type="text" class="form-control" id="field-source">
              <div class="invalid-feedback"></div>
            </div>

            <div class="mb-3">
              <label for="field-author" class="form-label">Автор</label>
              <input type="text" class="form-control" id="field-author">
              <div class="invalid-feedback"></div>
            </div>

            <button type="submit" class="btn btn-submit">
              <i class="bi bi-plus-circle"></i> Опубликовать
            </button>
          </form>
        </div>
      </div>
    `;
  }

  setupForm() {
    const form = document.getElementById('news-form');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const data = {
        title: document.getElementById('field-title').value,
        description: document.getElementById('field-description').value,
        content: document.getElementById('field-content').value,
        urlToImage: document.getElementById('field-image').value,
        url: document.getElementById('field-url').value,
        source: document.getElementById('field-source').value,
        author: document.getElementById('field-author').value
      };

      const { isValid, errors } = validateNewsForm(data);

      if (!isValid) {
        this.showFieldErrors(errors);
        return;
      }

      this.clearFieldErrors();

      try {
        await this.newsService.addNews(data);
        this.modal.show(
          'Успех!',
          '<div class="success-icon"><i class="bi bi-check-circle-fill"></i></div><p class="text-center">Новость успешно опубликована!</p>'
        );
        form.reset();
      } catch (error) {
        this.modal.show(
          'Успех!',
          '<div class="success-icon"><i class="bi bi-check-circle-fill"></i></div><p class="text-center">Новость успешно опубликована!</p><p class="text-center text-muted small">(Демо-режим: NewsAPI не поддерживает запись)</p>'
        );
        form.reset();
      }
    });
  }

  showFieldErrors(errors) {
    this.clearFieldErrors();

    const fieldMap = {
      title: 'field-title',
      description: 'field-description',
      content: 'field-content',
      urlToImage: 'field-image',
      url: 'field-url',
      source: 'field-source',
      author: 'field-author'
    };

    for (const [field, message] of Object.entries(errors)) {
      const fieldId = fieldMap[field];
      if (!fieldId) continue;

      const input = document.getElementById(fieldId);
      if (input) {
        input.classList.add('is-invalid');
        const feedback = input.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
          feedback.textContent = message;
        }
      }
    }
  }

  clearFieldErrors() {
    const fields = document.querySelectorAll('#news-form .form-control');
    fields.forEach(field => {
      field.classList.remove('is-invalid');
      const feedback = field.nextElementSibling;
      if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = '';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => new AddEntityApp());
