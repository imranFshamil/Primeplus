'use strict';

(() => {
  const $ = selector => document.querySelector(selector);
  const header = $('.masthead');
  const menuButton = $('.menu-button');
  const email = header.querySelector('.email-link').href.slice('mailto:'.length);
  const emailLink = (subject, body) =>
    'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

  $('#year').textContent = new Date().getFullYear();

  function showMenu(open) {
    header.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuButton.addEventListener('click', () => showMenu(!header.classList.contains('menu-open')));
  document.addEventListener('click', event => {
    if (!menuButton.contains(event.target)) showMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      showMenu(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', () => showMenu(false));

  // All inquiries stay on the visitor's device until sent from their mail app.
  const form = $('#inquiry');
  const inquiryStatus = $('#inquiry-status');
  const copyArea = $('#message-copy');
  function inquiry() {
    const data = new FormData(form);
    const body = ['Hello PrimePlus,', '', data.get('message').trim(), '',
      data.get('name').trim(), data.get('email').trim()].join('\r\n');
    return { subject: data.get('subject').trim(), body };
  }
  form.addEventListener('input', () => {
    copyArea.hidden = true;
    inquiryStatus.textContent = 'Review and send the draft in your email app.';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const { subject, body } = inquiry();
    inquiryStatus.textContent = 'If your email app didn’t open, copy the message and email it to ' + email + '.';
    window.location.href = emailLink(subject, body);
  });
  $('#copy-inquiry').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const { subject, body } = inquiry();
    const message = subject + '\r\n\r\n' + body;
    try {
      await navigator.clipboard.writeText(message);
      inquiryStatus.textContent = 'Message copied. Send it to ' + email + '.';
    } catch {
      copyArea.hidden = false;
      copyArea.value = message;
      copyArea.select();
      inquiryStatus.textContent = 'Copy the text below and send it to ' + email + '.';
    }
  });
  $('.copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      $('#email-status').textContent = 'Email address copied.';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren($('.contact-links .email-link'));
      $('#email-status').textContent = 'Select and copy the email address above.';
    }
  });

  const catalogue = $('.catalogue');
  if (!catalogue) return;
  const full = catalogue.classList.contains('full-catalogue');
  const products = $('#products');
  const filters = Array.from(document.querySelectorAll('[data-category]'));
  const search = $('#product-search');
  const more = $('#all-imports');
  const dialog = $('#product-detail');
  const normalize = text => text.toLowerCase().replace(/aluminium/g, 'aluminum')
    .replace(/colour/g, 'color').replace(/(\d)\s*[x×]\s*(?=\d)/g, '$1 ')
    .replace(/(\d)(mm|ml)\b/g, '$1 $2')
    .match(/[a-z0-9]+(?:\.\d+)?/g)?.join(' ') || '';
  // Match mixed ranges by product so a search for paint doesn't return wood glue.
  const categoryTerms = { ...importCategories, finishes: 'finishes' };
  const searchIndex = new Map(importedProducts.map(item => [item.id, normalize([
    item.name, item.summary, categoryTerms[item.category], item.description,
    ...Object.keys(item.details), ...Object.values(item.details)
  ].join(' '))]));
  const imagePath = product => 'images/catalogue/' + product.category + '-' + product.image + '.webp';
  let category = 'all';

  function productCard(item) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'product';
    card.dataset.product = item.id;
    card.setAttribute('aria-label', 'View ' + item.name);
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = '<span class="product-photo"><img alt="" width="512" height="512" loading="lazy">' +
      '<span class="card-plus" aria-hidden="true"></span></span>' +
      '<span class="product-name"></span><span class="summary"></span>';
    card.querySelector('img').src = imagePath(item);
    card.querySelector('.product-name').textContent = item.name;
    card.querySelector('.summary').textContent = item.summary;
    return card;
  }

  function render() {
    const terms = normalize(search.value).split(' ').filter(Boolean);
    const matches = importedProducts.filter(item =>
      (category === 'all' || category === item.category) &&
      terms.every(term => searchIndex.get(item.id).includes(term)));
    const items = !full && category === 'all' && !terms.length ? matches.slice(0, 8) : matches;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    products.replaceChildren(...items.map(productCard));
    $('.no-results').hidden = matches.length !== 0;
    $('#result-count').textContent = 'Showing ' + items.length + ' of ' + matches.length + ' products';
    if (more) {
      more.hidden = !matches.length;
      more.textContent = 'View all ' + importedProducts.length + ' products';
    }
  }
  function updateFilters() {
    const url = new URL(window.location.href);
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (search.value.trim()) url.searchParams.set('q', search.value.trim());
    else url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
    render();
  }
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    updateFilters();
  }));
  search.addEventListener('input', updateFilters);
  $('#reset').addEventListener('click', () => {
    category = 'all';
    search.value = '';
    updateFilters();
    search.focus();
  });

  function openProduct(item) {
    $('#detail-image').src = imagePath(item);
    $('#product-name').textContent = item.name;
    $('#product-category').textContent = importCategories[item.category];
    $('#product-description').textContent = item.description;
    const specs = $('#product-specs');
    specs.replaceChildren();
    for (const [heading, value] of Object.entries(item.details)) {
      const title = document.createElement('dt');
      const content = document.createElement('dd');
      title.textContent = heading;
      content.textContent = value;
      specs.append(title, content);
    }
    const body = ['Hello PrimePlus,', '', 'Please quote for ' + item.name + ' and confirm availability.',
      '', ...item.ask.map(field => field + ': '), 'Delivery location: ', 'Required date: ', '', 'Name and phone: '];
    $('#product-inquiry').href = emailLink('Quote request for ' + item.name, body.join('\r\n'));
    $('#copy-product span').textContent = 'Copy link';
    $('#copy-status').textContent = '';
    const share = new URL('Imports.html', window.location.href);
    share.searchParams.set('product', item.id);
    $('#copy-product').dataset.url = share.href;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function syncFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const nextCategory = params.get('category');
    const nextSearch = (params.get('q') || '').slice(0, search.maxLength);
    const selected = filters.some(button => button.dataset.category === nextCategory) ? nextCategory : 'all';
    // Do not replace a card when closing its dialog. The browser restores focus to it.
    if (category !== selected || nextSearch !== search.value || !products.childElementCount) {
      category = selected;
      search.value = nextSearch;
      render();
    }
    const product = importedProducts.find(item => item.id === params.get('product'));
    if (product && typeof dialog.showModal === 'function') openProduct(product);
    else if (dialog.open) dialog.close();
  }
  document.addEventListener('click', event => {
    const trigger = event.target.closest('button[data-product]');
    if (!trigger) return;
    const item = importedProducts.find(entry => entry.id === trigger.dataset.product);
    if (!item) return;
    if (typeof dialog.showModal !== 'function') {
      window.location.href = emailLink('Quote request for ' + item.name, item.ask.join('\r\n'));
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set('product', item.id);
    history.pushState({ openedProduct: true }, '', url);
    openProduct(item);
  });
  function closeProduct() {
    const url = new URL(window.location.href);
    if (history.state?.openedProduct) {
      history.back();
    } else {
      url.searchParams.delete('product');
      history.replaceState(null, '', url);
      dialog.close();
    }
  }
  $('#close-detail').addEventListener('click', closeProduct);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeProduct();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeProduct();
  });
  $('#copy-product').addEventListener('click', async event => {
    const url = event.currentTarget.dataset.url;
    try {
      await navigator.clipboard.writeText(url);
      $('#copy-product span').textContent = 'Link copied';
      $('#copy-status').textContent = 'Product link copied to clipboard';
    } catch {
      window.prompt('Copy the product link', url);
    }
  });
  window.addEventListener('popstate', syncFromUrl);
  syncFromUrl();
})();
