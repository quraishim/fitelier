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

    const dialog = document.createElement('dialog');
    dialog.className = 'product-photo-dialog';
    dialog.setAttribute('aria-label', 'Product photograph zoom viewer');
    dialog.innerHTML = '<div class="product-photo-toolbar"><div><p></p><span class="product-photo-hint">Scroll or click to zoom · Drag to explore · Pinch on touchscreens</span></div><button type="button" data-photo-close>Close</button></div><div class="product-photo-viewport"><img alt="" draggable="false"></div>';
    document.body.append(dialog);
    const largeImage = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    const viewport = dialog.querySelector('.product-photo-viewport');
    const pointers = new Map();
    let scale = 1, offsetX = 0, offsetY = 0, gesture = null;
    let moved = false, lastTap = 0, suppressOpenUntil = 0;
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    function renderZoom() {
      const bounds = viewport.getBoundingClientRect();
      const fit = Math.min(bounds.width / (largeImage.naturalWidth || bounds.width), bounds.height / (largeImage.naturalHeight || bounds.height));
      const limitX = Math.max(0, ((largeImage.naturalWidth || bounds.width) * fit * scale - bounds.width) / 2);
      const limitY = Math.max(0, ((largeImage.naturalHeight || bounds.height) * fit * scale - bounds.height) / 2);
      offsetX = clamp(offsetX, -limitX, limitX);
      offsetY = clamp(offsetY, -limitY, limitY);
      largeImage.style.transform = `translate(${offsetX}px,${offsetY}px) scale(${scale})`;
      viewport.dataset.zoomed = String(scale > 1);
      viewport.dataset.dragging = String(pointers.size > 0 && scale > 1);
    }
    function resetZoom() {
      scale = 1; offsetX = offsetY = 0;
      pointers.clear(); gesture = null; lastTap = 0;
      renderZoom();
    }
    function zoomAt(nextScale, x, y) {
      const ratio = clamp(nextScale, 1, 5) / scale;
      offsetX = x - (x - offsetX) * ratio;
      offsetY = y - (y - offsetY) * ratio;
      scale = clamp(nextScale, 1, 5);
      renderZoom();
    }
    function point(event) {
      const bounds = viewport.getBoundingClientRect();
      return {x:event.clientX - bounds.left - bounds.width / 2, y:event.clientY - bounds.top - bounds.height / 2};
    }
    function beginGesture() {
      const points = [...pointers.values()];
      if (!points.length) { gesture = null; return; }
      const a = points[0], b = points[1] || a;
      gesture = {x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.hypot(a.x-b.x,a.y-b.y), scale, offsetX, offsetY};
    }
    viewport.addEventListener('wheel', event => {
      event.preventDefault();
      const p = point(event);
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1);
      zoomAt(scale * Math.exp(-delta * .002), p.x, p.y);
    }, {passive:false,signal:listeners.signal});
    viewport.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      pointers.set(event.pointerId, point(event));
      viewport.setPointerCapture(event.pointerId);
      moved = pointers.size > 1;
      beginGesture(); renderZoom();
    }, {signal:listeners.signal});
    viewport.addEventListener('pointermove', event => {
      if (!pointers.has(event.pointerId) || !gesture) return;
      pointers.set(event.pointerId, point(event));
      const points = [...pointers.values()], a = points[0], b = points[1] || a;
      const x = (a.x+b.x)/2, y = (a.y+b.y)/2;
      if (Math.hypot(x-gesture.x,y-gesture.y) > 4 || points.length > 1) moved = true;
      scale = points.length > 1 && gesture.distance > 0 ? clamp(gesture.scale * Math.hypot(a.x-b.x,a.y-b.y) / gesture.distance, 1, 5) : gesture.scale;
      const ratio = scale / gesture.scale;
      offsetX = x - (gesture.x - gesture.offsetX) * ratio;
      offsetY = y - (gesture.y - gesture.offsetY) * ratio;
      renderZoom();
    }, {signal:listeners.signal});
    function endPointer(event) {
      if (!pointers.has(event.pointerId)) return;
      const p = point(event);
      const tapped = !moved && pointers.size === 1 && event.type === 'pointerup';
      pointers.delete(event.pointerId);
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
      if (tapped) {
        const now = performance.now();
        if (event.pointerType === 'mouse' || now - lastTap < 300) {
          zoomAt(scale > 1 ? 1 : 2.5, p.x, p.y);
          lastTap = 0;
        } else lastTap = now;
      }
      beginGesture(); renderZoom();
    }
    viewport.addEventListener('pointerup', endPointer, {signal:listeners.signal});
    viewport.addEventListener('pointercancel', endPointer, {signal:listeners.signal});
    viewport.addEventListener('lostpointercapture', event => {
      if (pointers.delete(event.pointerId)) { moved = true; beginGesture(); renderZoom(); }
    }, {signal:listeners.signal});
    largeImage.addEventListener('load', renderZoom, {signal:listeners.signal});
    addEventListener('resize', renderZoom, {signal:listeners.signal});
    dialog.addEventListener('keydown', event => {
      if (event.key === '0') { event.preventDefault(); resetZoom(); }
      if (event.key === '+' || event.key === '=') { event.preventDefault(); zoomAt(scale * 1.3, 0, 0); }
      if (event.key === '-') { event.preventDefault(); zoomAt(scale / 1.3, 0, 0); }
    }, {signal:listeners.signal});
    function syncImage() {
      largeImage.src = image.src;
      largeImage.alt = image.alt;
      caption.textContent = image.alt;
      resetZoom();
    }
    function open() {
      if (performance.now() < suppressOpenUntil || dialog.open) return;
      syncImage();
      dialog.showModal();
      document.documentElement.classList.add('product-photo-open');
      renderZoom();
    }
    const originalImageAttributes = ['role','tabindex','aria-label'].map(name => [name,image.getAttribute(name)]);
    image.setAttribute('role','button');
    image.setAttribute('tabindex','0');
    image.setAttribute('aria-label','Open photograph and zoom');
    image.addEventListener('click', open, {signal:listeners.signal});
    image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); open(); }
    }, {signal:listeners.signal});
    dialog.querySelector('[data-photo-close]').addEventListener('click', () => dialog.close(), {signal:listeners.signal});
    dialog.addEventListener('close', () => {
      resetZoom();
      document.documentElement.classList.remove('product-photo-open');
      image.focus({preventScroll:true});
    }, {signal:listeners.signal});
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
      suppressOpenUntil = performance.now() + 500;
      event.stopImmediatePropagation();
      const current = photos.findIndex(photo => photo.getAttribute('aria-pressed') === 'true');
      photos[(Math.max(0,current) + (dx < 0 ? 1 : -1) + photos.length) % photos.length].click();
    }, {passive:true,capture:true,signal:listeners.signal});
    stage.addEventListener('touchcancel', () => { start = null; }, {passive:true,signal:listeners.signal});
    dispose = () => {
      listeners.abort();resize.disconnect();photoObserver.disconnect();
      cancelAnimationFrame(layoutFrame);
      if (dialog.open) dialog.close();
      dialog.remove();
      originalImageAttributes.forEach(([name,value]) => value === null ? image.removeAttribute(name) : image.setAttribute(name,value));
      document.documentElement.classList.remove('product-photo-open');
    };
  }
  function scheduleMount() { if (!pending) { pending = true; requestAnimationFrame(mount); } }
  new MutationObserver(scheduleMount).observe(main, {childList:true});
  scheduleMount();
})();

