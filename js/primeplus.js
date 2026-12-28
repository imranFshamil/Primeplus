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
    .replace(/unitent/g, 'unitint').replace(/fevcol/g, 'fevicol')
    // Match "hand tools" as a phrase, even when a power tool mentions handles.
    .replace(/\bhand[\s-]*tool/g, 'handtool').replace(/\bspraypaint/g, 'spray paint')
    .replace(/prime\s*plus/g, 'prime').replace(/miter/g, 'mitre')
    .replace(/colour/g, 'color').replace(/(\d)\s*[x×]\s*(?=\d)/g, '$1 ')
    .replace(/(\d)(mm|ml|w)\b/g, '$1 $2')
    .match(/[a-z0-9]+(?:\.\d+)?/g)?.join(' ') || '';
  // Match mixed ranges by product so a search for paint doesn't return wood glue.
  const categoryTerms = { ...importCategories, finishes: 'finishes' };
  const searchIndex = new Map(importedProducts.map(item => [item.id, normalize([
    item.name, item.summary, categoryTerms[item.category], item.description,
    ...Object.keys(item.details), ...Object.values(item.details),
    ...(item.finishes || []).map(finish => finish.name), item.comingSoon ? 'coming soon' : ''
  ].join(' '))]));
  const imagePath = product => 'images/catalogue/' + product.category + '-' + product.image + '.webp';
  let category = 'all';

  function productCard(item) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'product';
    card.dataset.product = item.id;
    card.setAttribute('aria-label', 'View ' + item.name + (item.comingSoon ? ', coming soon' : ''));
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = '<span class="product-photo"><img alt="" width="512" height="512" loading="lazy">' +
      '<span class="card-plus" aria-hidden="true"></span></span>' +
      '<span class="product-name"></span><span class="summary"></span>';
    card.querySelector('img').src = imagePath(item);
    if (item.comingSoon) {
      const badge = document.createElement('span');
      badge.className = 'availability';
      badge.textContent = 'Coming soon';
      card.querySelector('.product-photo').append(badge);
    }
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

  function productEmail(item, finish) {
    const prompts = item.ask.map(field => field + ': ');
    const body = ['Hello PrimePlus,', ''];
    if (item.comingSoon) {
      body.push('Please let me know when ' + item.name + ' will be available.', '', ...prompts);
    } else {
      body.push('Please quote for ' + item.name + ' and confirm availability.', '');
      if (finish) body.push('Reference photo: ' + finish.name);
      body.push(...prompts, 'Delivery location: ', 'Required date: ');
    }
    body.push('', 'Name and phone: ');
    const subject = item.comingSoon ? 'Arrival inquiry for ' : 'Quote request for ';
    return emailLink(subject + item.name, body.join('\r\n'));
  }

  function setProductLinks(item, finish) {
    $('#product-inquiry').href = productEmail(item, finish);
    $('#copy-product span').textContent = 'Copy link';
    $('#copy-status').textContent = '';
    const share = new URL('Imports.html', window.location.href);
    share.searchParams.set('product', item.id);
    if (finish) share.searchParams.set('finish', finish.id);
    $('#copy-product').dataset.url = share.href;
  }

  function showProductImages(item) {
    const image = $('#detail-image');
    const gallery = $('#finish-gallery');
    const options = $('#finish-options');
    options.replaceChildren();
    gallery.hidden = !item.finishes;
    image.closest('.detail-photo').classList.toggle('has-finishes', Boolean(item.finishes));
    if (!item.finishes) {
      image.src = imagePath(item);
      image.alt = '';
      setProductLinks(item);
      return;
    }

    const photo = finish => 'images/catalogue/prime-' + finish.id + '.webp';
    function showFinish(finish) {
      image.src = photo(finish);
      image.alt = 'PRIME+ MDF board, ' + finish.name.toLowerCase();
      $('#finish-name').textContent = finish.name;
      for (const button of options.children) {
        button.setAttribute('aria-pressed', String(button.dataset.finish === finish.id));
      }
      setProductLinks(item, finish);
    }
    for (const finish of item.finishes) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.finish = finish.id;
      button.setAttribute('aria-label', finish.name);
      const thumb = document.createElement('img');
      thumb.src = photo(finish);
      thumb.alt = '';
      button.append(thumb);
      button.addEventListener('click', () => {
        const url = new URL(window.location.href);
        url.searchParams.set('finish', finish.id);
        history.replaceState(history.state, '', url);
        showFinish(finish);
      });
      options.append(button);
    }
    const id = new URLSearchParams(window.location.search).get('finish');
    showFinish(item.finishes.find(finish => finish.id === id) || item.finishes[0]);
  }

  function openProduct(item) {
    showProductImages(item);
    $('#product-name').textContent = item.name;
    $('#product-category').textContent = importCategories[item.category];
    $('#detail-status').hidden = !item.comingSoon;
    $('#product-inquiry span').textContent = item.comingSoon ? 'Ask about arrival' : 'Request a quote';
    $('#product-description').textContent = item.description;
    if (item.sheet) {
      const link = document.createElement('a');
      link.href = 'images/catalogue/' + item.sheet.file;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = item.sheet.label;
      link.setAttribute('aria-label', item.sheet.label + ' (opens in a new tab)');
      $('#product-description').append(link);
    }
    const specs = $('#product-specs');
    specs.replaceChildren();
    for (const [heading, value] of Object.entries(item.details)) {
      const title = document.createElement('dt');
      const content = document.createElement('dd');
      title.textContent = heading;
      content.textContent = value;
      specs.append(title, content);
    }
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
      window.location.href = productEmail(item);
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete('finish');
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
      url.searchParams.delete('finish');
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
