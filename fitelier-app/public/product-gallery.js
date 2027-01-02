/* Shared layout and enlargement; existing category photo selectors stay authoritative. */
(function () {
  'use strict';
  const main = document.getElementById('main');
  if (!main) return;
  let dispose = () => {};
  let pending = false;
  function mount() {
    pending = false;
    dispose();
    dispose = () => {};
    const page = main.querySelector('.suit-product-page,.outerwear-product-page');
    const stage = page?.querySelector('.suit-gallery-stage,.outerwear-gallery-stage');
    const image = stage?.querySelector('img');
    if (!image) return;
    // Vector icons survive mobile text cleanup and do not depend on font glyphs.
    stage.querySelectorAll('.product-gallery-arrow,.outerwear-prev,.outerwear-next').forEach(button => {
      const previous = button.matches('.product-gallery-prev,.outerwear-prev');
      button.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="' + (previous ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6') + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    });
    const gallery = stage.parentElement;
    const thumbs = gallery.querySelector('.suit-gallery-thumbnails,.outerwear-thumbnails');
    const photos = [...(thumbs?.querySelectorAll('button') || [])];
    const header = document.querySelector('.site-header');
    const breadcrumb = page.querySelector('.suit-breadcrumb');
    const listeners = new AbortController();
    let layoutFrame = 0;
    function layout() {
      layoutFrame = 0;
      const headerHeight = header?.getBoundingClientRect().height || 0;
      main.style.setProperty('--product-header-height', headerHeight + 'px');
      const pageStyle = getComputedStyle(page);
      const crumbStyle = breadcrumb && getComputedStyle(breadcrumb);
      const thumbStyle = thumbs && getComputedStyle(thumbs);
      const above = parseFloat(pageStyle.paddingTop) + (breadcrumb ? breadcrumb.getBoundingClientRect().height + parseFloat(crumbStyle.marginBottom) : 0);
      const controls = thumbs ? thumbs.getBoundingClientRect().height + parseFloat(thumbStyle.marginTop) : 0;
      let height = Math.min(760, innerHeight - headerHeight - above - controls - 20);
      if (matchMedia('(max-width:800px)').matches) height = Math.min(height, gallery.clientWidth * 1.5);
      const value = Math.max(120, Math.floor(height)) + 'px';
      if (gallery.style.getPropertyValue('--product-stage-height') !== value) gallery.style.setProperty('--product-stage-height', value);
    }
    function scheduleLayout() { if (!layoutFrame) layoutFrame = requestAnimationFrame(layout); }
    const resize = new ResizeObserver(scheduleLayout);
    [header, breadcrumb, thumbs, gallery].filter(Boolean).forEach(el => resize.observe(el));
    addEventListener('resize', scheduleLayout, {signal:listeners.signal});
    scheduleLayout();

    const enlarge = document.createElement('button');
    enlarge.type = 'button';
    enlarge.className = 'product-photo-enlarge';
    enlarge.textContent = 'Enlarge photo';
    stage.append(enlarge);
    const dialog = document.createElement('dialog');
    dialog.className = 'product-photo-dialog';
    dialog.setAttribute('aria-label', 'Enlarged product photograph');
    dialog.innerHTML = '<div class="product-photo-toolbar"><p></p><div><button type="button" data-photo-close>Close</button></div></div><div class="product-photo-viewport"><img alt=""></div>';
    document.body.append(dialog);
    const largeImage = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    const viewport = dialog.querySelector('.product-photo-viewport');
    function resetZoom() {
      dialog.dataset.magnifying = 'false';
      largeImage.style.transformOrigin = '50% 50%';
    }
    function magnify(event) {
      if (event.pointerType !== 'mouse' || !largeImage.naturalWidth) { resetZoom(); return; }
      const bounds = viewport.getBoundingClientRect();
      const x = event.clientX - bounds.left, y = event.clientY - bounds.top;
      const fit = Math.min(bounds.width / largeImage.naturalWidth, bounds.height / largeImage.naturalHeight);
      const w = largeImage.naturalWidth * fit, h = largeImage.naturalHeight * fit;
      if (x < (bounds.width-w)/2 || x > (bounds.width+w)/2 || y < (bounds.height-h)/2 || y > (bounds.height+h)/2) { resetZoom(); return; }
      largeImage.style.transformOrigin = `${100*x/bounds.width}% ${100*y/bounds.height}%`;
      dialog.dataset.magnifying = 'true';
    }
    viewport.addEventListener('pointermove', magnify, {signal:listeners.signal});
    viewport.addEventListener('pointerleave', resetZoom, {signal:listeners.signal});
    dialog.addEventListener('close', resetZoom, {signal:listeners.signal});
    function syncImage() {
      largeImage.src = image.src;
      largeImage.alt = image.alt;
      caption.textContent = image.alt;
      resetZoom();
    }
    function open() {
      syncImage();
      dialog.showModal();
      document.documentElement.classList.add('product-photo-open');
    }
    enlarge.addEventListener('click', open, {signal:listeners.signal});
    image.addEventListener('click', open, {signal:listeners.signal});
    dialog.querySelector('[data-photo-close]').addEventListener('click', () => dialog.close(), {signal:listeners.signal});
    dialog.addEventListener('close', () => { document.documentElement.classList.remove('product-photo-open'); enlarge.focus({preventScroll:true}); }, {signal:listeners.signal});
    const photoObserver = new MutationObserver(() => { if (dialog.open) syncImage(); });
    photoObserver.observe(image, {attributes:true,attributeFilter:['src','alt']});

    // Capture a horizontal swipe once, before category-specific legacy listeners.
    let start;
    stage.addEventListener('touchstart', event => {
      const touch = event.changedTouches[0];
      start = {x:touch.clientX,y:touch.clientY};
    }, {passive:true,capture:true,signal:listeners.signal});
    stage.addEventListener('touchend', event => {
      if (!start || photos.length < 2) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x, dy = touch.clientY - start.y;
      start = null;
      if (Math.abs(dx) <= 45 || Math.abs(dx) <= Math.abs(dy)) return;
      event.stopImmediatePropagation();
      const current = photos.findIndex(photo => photo.getAttribute('aria-pressed') === 'true');
      photos[(Math.max(0,current) + (dx < 0 ? 1 : -1) + photos.length) % photos.length].click();
    }, {passive:true,capture:true,signal:listeners.signal});
    stage.addEventListener('touchcancel', () => { start = null; }, {passive:true,signal:listeners.signal});
    dispose = () => {
      listeners.abort();resize.disconnect();photoObserver.disconnect();
      cancelAnimationFrame(layoutFrame);
      if (dialog.open) dialog.close();
      dialog.remove();enlarge.remove();
      document.documentElement.classList.remove('product-photo-open');
    };
  }
  function scheduleMount() { if (!pending) { pending = true; requestAnimationFrame(mount); } }
  new MutationObserver(scheduleMount).observe(main, {childList:true});
  scheduleMount();
})();

