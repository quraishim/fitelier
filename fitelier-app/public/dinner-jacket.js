(function(){
  'use strict';
  const name='Shawl Collar Dinner Jacket';
  const base='/assets/dinner-jacket/';
  const photos=[['front-cutout.svg','Front view'],['side-cutout.svg','Side profile'],['cuff-cutout.svg','Surgeon’s cuff and jetted pocket'],['collar-cutout.svg','Collar, shoulder and cloth detail'],['fabric.webp','Illustrative fabric swatch']];
  function productPage(){
    return `<section class="section suit-product-page dinner-product-page"><nav class="suit-breadcrumb" aria-label="Breadcrumb"><a href="#/collection">Collections</a> / <a href="#/catalogue/jackets">Jackets</a> / ${name}</nav><div class="suit-product-layout"><div class="suit-gallery" aria-label="Dinner jacket photographs"><div class="suit-gallery-stage" tabindex="0" aria-label="Use left and right arrow keys to explore photographs"><img data-dinner-stage src="${base}front-cutout.svg" alt="${name}: front view"></div><div class="suit-gallery-thumbnails" role="group" aria-label="Choose photograph">${photos.map(([file,label],i)=>`<button type="button" data-dinner-photo="${i}" aria-label="${label}" aria-pressed="${i===0}" class="${i===0?'is-active':''}"><img src="${base}${file}" alt=""></button>`).join('')}</div><p class="fineprint dinner-swatch-note" hidden data-dinner-swatch-note>Illustrative fabric swatch created from the garment photographs. Refer to the original detail photographs for the photographed cloth.</p></div><div class="suit-product-details"><p class="eyebrow">OCCASIONWEAR / MADE TO ORDER</p><h1>${name}</h1><p class="suit-product-price">$1,195 CAD</p><p class="suit-product-intro">A wool flannel dinner jacket with a shawl collar and a distinctive red, green and ivory check. A single-button front and jetted pockets give the patterned cloth a clean, considered frame.</p><details class="yves-details" open><summary>Design &amp; details</summary><ul><li>Shawl collar</li><li>Single-button closure</li><li>Jetted pockets</li><li>Four-button surgeon’s cuffs</li><li>Patterned cloth-covered buttons</li></ul></details><dl class="suit-facts"><div><dt>Composition</dt><dd>100% wool flannel</dd></div><div><dt>Weight</dt><dd>Approximately 320 g/m</dd></div><div><dt>Colour &amp; pattern</dt><dd>Red, green and ivory check</dd></div><div><dt>Shown with</dt><dd>Black formal trousers and a bow tie</dd></div></dl><p class="fineprint">Jacket only. We’ll confirm your fit and order details during your consultation.</p><a class="button suit-consult-cta" href="#/consultation?garment=Jacket&amp;product=Shawl%20Collar%20Dinner%20Jacket">Enquire about this jacket <span aria-hidden="true">↗</span></a><a class="text-link dinner-back" href="#/catalogue/jackets">← Back to jackets</a></div></div></section>`;
  }
  function bind(){
    const image=document.querySelector('[data-dinner-stage]');if(!image)return;
    const page=image.closest('.dinner-product-page');
    const buttons=[...page.querySelectorAll('[data-dinner-photo]')];
    let current=0;
    function show(index){current=(index+photos.length)%photos.length;image.src=base+photos[current][0];image.alt=name+': '+photos[current][1];buttons.forEach((b,i)=>{b.classList.toggle('is-active',i===current);b.setAttribute('aria-pressed',String(i===current));});page.querySelector('[data-dinner-swatch-note]').hidden=current!==4;}
    buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
    image.parentElement.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));}});
  }
  window.FitelierDinner={productPage,bind};
})();

