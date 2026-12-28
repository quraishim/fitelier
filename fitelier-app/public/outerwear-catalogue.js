(function () {
  'use strict';
  const slug = 'brown-cashmere-overcoat';
  const name = 'Brown Cashmere Overcoat';
  const base = '/assets/outerwear/';
  const photos = [
    ['front-cutout.webp', 'Brown cashmere overcoat, front view'],
    ['open-front-cutout.webp', 'Open front showing the double-breasted cut'],
    ['back-cutout.webp', 'Back belt and rear silhouette'],
    ['collar-cutout.webp', 'Collar and cashmere texture detail'],
    ['movement-cutout.webp', 'Overcoat drape in movement'],
    ['fabric-detail.webp', 'Brown Storm System cashmere fabric detail']
  ];
  const order = '#/consultation?garment=Outerwear&product=Brown%20Cashmere%20Overcoat';
  const lamb = {"slug":"lambskin-shirt-jacket","name":"Lambskin Shirt Jacket","base":"/assets/outerwear/lambskin-shirt-jacket/","photos":[["front-cutout.svg","Lambskin Shirt Jacket, full-length front view"],["back-transparent.webp","Lambskin Shirt Jacket, rear view with flared collar and embroidered F"],["detail-cutout.svg","Lambskin leather, collar and zip detail"],["seated-cutout.svg","Lambskin Shirt Jacket, seated view"],["leather-swatch.webp","Brown lambskin leather — illustrative material swatch"]]};
  function lambPage() {
    const {slug, name, base, photos} = lamb;
    const order = '#/consultation?garment=Outerwear&product=Lambskin%20Shirt%20Jacket';
    return `<section class="section outerwear-product-page"><nav class="suit-breadcrumb" aria-label="Breadcrumb"><a href="#/collection">Collections</a> / <a href="#/catalogue/outerwear">Outerwear</a> / ${name}</nav><div class="outerwear-product-layout"><div class="outerwear-gallery"><div class="outerwear-gallery-stage" tabindex="0" role="group" aria-label="Product photographs; use left and right arrow keys"><img src="${base}${photos[0][0]}" alt="${photos[0][1]}" width="1365" height="2048" data-overcoat-stage><button type="button" class="outerwear-prev" aria-label="Previous photograph">←</button><button type="button" class="outerwear-next" aria-label="Next photograph">→</button></div><div class="outerwear-thumbnails" role="group" aria-label="Choose photograph">${photos.map((photo, i) => `<button type="button" data-overcoat-photo="${i}" aria-label="${photo[1]}" aria-pressed="${i === 0}"><img src="${base}${photo[0]}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div></div><div class="outerwear-product-details"><p class="eyebrow">LAMBSKIN · MADE TO ORDER</p><h1>${name}</h1><p class="suit-product-price">$745 CAD</p><p class="suit-product-intro">A brown lambskin shirt jacket with a shirt collar, zip-front closure and slanted pockets. Soft leather and an easy silhouette make it a versatile layer over knitwear or a shirt.</p><dl class="suit-facts"><div><dt>Material</dt><dd>Lambskin leather</dd></div><div><dt>Colour</dt><dd>Brown</dd></div></dl><details class="outerwear-details" open><summary>Design &amp; construction</summary><ul><li>Shirt collar</li><li>Zip-front closure</li><li>Slanted pockets</li><li>Adjustable cuffs</li></ul></details><a class="button" href="${order}">Order with an advisor <span aria-hidden="true">↗</span></a><p class="fineprint">Made to order. We’ll confirm your size and fit during your consultation.</p><a class="text-link" href="#/catalogue/outerwear">← Back to outerwear</a></div></div></section>`;
  }
  function cataloguePage() {
    return `<section class="catalogue-store section outerwear-catalogue"><div class="catalogue-store-header"><p class="eyebrow">FITELIER / MADE TO ORDER</p><h1>Outerwear</h1><p>The finishing layer.</p></div><div class="outerwear-products"><article class="outerwear-card"><a href="#/outerwear/${slug}"><div class="outerwear-card-photo" data-outerwear-view="main"><img class="outerwear-card-primary" src="${base}front-cutout.webp" alt="${photos[0][1]}" width="1365" height="2048" decoding="async"><img class="outerwear-card-hover outerwear-card-detail" src="${base}collar-cutout.webp" alt="" aria-hidden="true" width="1365" height="2048" decoding="async"><img class="outerwear-card-hover outerwear-card-fabric" src="${base}fabric-detail.webp" alt="" aria-hidden="true" width="1121" height="1403" decoding="async"><span class="outerwear-hover-region" data-outerwear-region="fabric" aria-hidden="true"></span><span class="outerwear-hover-region" data-outerwear-region="detail" aria-hidden="true"></span></div><h2>${name}</h2><p>Loro Piana · 100% Cashmere</p><p class="suit-card-price">$1,495 CAD</p></a></article><article class="outerwear-card"><a href="#/outerwear/${lamb.slug}"><div class="outerwear-card-photo" data-outerwear-view="main"><img class="outerwear-card-primary" src="${lamb.base}front-cutout.svg" alt="${lamb.photos[0][1]}" width="1365" height="2048" decoding="async"><img class="outerwear-card-hover outerwear-card-detail" src="${lamb.base}back-transparent.webp" alt="" aria-hidden="true" width="1365" height="2048" decoding="async"><img class="outerwear-card-hover outerwear-card-fabric" src="${lamb.base}leather-swatch.webp" alt="" aria-hidden="true" width="1121" height="1403" decoding="async"><span class="outerwear-hover-region" data-outerwear-region="fabric" aria-hidden="true"></span><span class="outerwear-hover-region" data-outerwear-region="detail" aria-hidden="true"></span></div><h2>${lamb.name}</h2><p>Lambskin leather · Brown</p><p class="suit-card-price">$745 CAD</p></a></article></div><a class="text-link catalogue-back" href="#/collection">← All collections</a></section>`;
  }
  function productPage(value) {
    if (value === lamb.slug) return lambPage();
    if (value !== slug) return '<section class="section"><h1>Overcoat not found.</h1><a class="text-link" href="#/catalogue/outerwear">Back to outerwear</a></section>';
    return `<section class="section outerwear-product-page"><nav class="suit-breadcrumb" aria-label="Breadcrumb"><a href="#/collection">Collections</a> / <a href="#/catalogue/outerwear">Outerwear</a> / ${name}</nav><div class="outerwear-product-layout"><div class="outerwear-gallery"><div class="outerwear-gallery-stage" tabindex="0" role="group" aria-label="Product photographs; use left and right arrow keys"><img src="${base}${photos[0][0]}" alt="${photos[0][1]}" width="1365" height="2048" data-overcoat-stage><button type="button" class="outerwear-prev" aria-label="Previous photograph">←</button><button type="button" class="outerwear-next" aria-label="Next photograph">→</button></div><div class="outerwear-thumbnails" role="group" aria-label="Choose photograph">${photos.map((photo, i) => `<button type="button" data-overcoat-photo="${i}" aria-label="${photo[1]}" aria-pressed="${i === 0}"><img src="${base}${photo[0]}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div></div><div class="outerwear-product-details"><p class="eyebrow">LORO PIANA · STORM SYSTEM</p><h1>${name}</h1><p class="suit-product-price">$1,495 CAD</p><p class="suit-product-intro">A long, double-breasted overcoat in brown cashmere from Loro Piana’s Storm System collection. A velvet collar adds depth to the soft cloth, while a back belt gives the silhouette definition. The deconstructed interior keeps the feel relaxed.</p><dl class="suit-facts"><div><dt>Mill</dt><dd>Loro Piana · Storm System</dd></div><div><dt>Composition</dt><dd>100% cashmere</dd></div><div><dt>Colour</dt><dd>Brown</dd></div></dl><details class="outerwear-details" open><summary>Design &amp; construction</summary><ul><li>Double-breasted closure</li><li>Velvet collar</li><li>Back belt</li><li>Deconstructed interior</li></ul></details><a class="button" href="${order}">Order with an advisor <span aria-hidden="true">↗</span></a><p class="fineprint">Made to order. We’ll confirm your size and fit during your consultation.</p><a class="text-link" href="#/catalogue/outerwear">← Back to outerwear</a></div></div></section>`;
  }
  function bind() {
    document.querySelectorAll('[data-outerwear-view]').forEach(visual => {
      const swap = view => { visual.dataset.outerwearView = view; };
      visual.querySelectorAll('[data-outerwear-region]').forEach(region => {
        region.addEventListener('pointerenter', event => {
          if (event.pointerType === 'mouse' || event.pointerType === 'pen') swap(region.dataset.outerwearRegion);
        });
      });
      visual.addEventListener('pointerleave', () => swap('main'));
      visual.addEventListener('pointercancel', () => swap('main'));
      visual.querySelectorAll('.outerwear-card-hover').forEach(img => img.addEventListener('error', () => swap('main')));
    });
    const gallery = document.querySelector('.outerwear-gallery');
    if (!gallery) return;
    const isLamb = location.hash.split('?')[0] === '#/outerwear/' + lamb.slug;
    const photos = isLamb ? lamb.photos : [["front-cutout.webp","Brown cashmere overcoat, front view"],["open-front-cutout.webp","Open front showing the double-breasted cut"],["back-cutout.webp","Back belt and rear silhouette"],["collar-cutout.webp","Collar and cashmere texture detail"],["movement-cutout.webp","Overcoat drape in movement"],["fabric-detail.webp","Brown Storm System cashmere fabric detail"]];
    const base = isLamb ? lamb.base : '/assets/outerwear/';
    let current = 0;
    const stage = gallery.querySelector('[data-overcoat-stage]');
    const buttons = [...gallery.querySelectorAll('[data-overcoat-photo]')];
    function show(index) {
      current = (index + photos.length) % photos.length;
      stage.src = base + photos[current][0];
      stage.alt = photos[current][1];
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
    gallery.querySelector('.outerwear-prev').addEventListener('click', () => show(current - 1));
    gallery.querySelector('.outerwear-next').addEventListener('click', () => show(current + 1));
    gallery.querySelector('.outerwear-gallery-stage').addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    });
  }
  window.FitelierOuterwear = {cataloguePage, productPage, bind};
})();
