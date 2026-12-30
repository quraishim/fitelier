/* Fitelier suit catalogue: editorial digital renders, not finished-garment photographs. */
(function () {
  "use strict";
  const base = "/assets/suit-products/";
  const yvesPics=[["main","Full-length front view"],["model","Three-quarter model view"],["pleats","Trouser pleats and waistband"],["adjuster","Trouser side adjuster detail"],["fabric","VBC cloth detail"]];
  const products = [
    {slug:"yves-double-breasted",name:"Yves Double-Breasted",season:"By cloth",cut:true},
    {slug:"charcoal-wool",name:"Charcoal Wool Suit",season:"Four Seasons",ref:"227704",weight:"260–270 g/m",composition:"100% Wool",description:"A versatile charcoal worsted wool, intended for year-round wear."},
    {slug:"navy-wool",name:"Navy Wool Suit",season:"Four Seasons",ref:"227730",weight:"260–270 g/m",composition:"100% Wool",description:"A deep navy worsted wool for a considered everyday wardrobe."},
    {slug:"brown-wool",name:"Chocolate Brown Wool Suit",season:"Four Seasons",ref:"227748",weight:"260–270 g/m",composition:"100% Wool",description:"A deep chocolate brown wool with a restrained, clean finish."},
    {slug:"black-wool",name:"Black Wool Suit",season:"Four Seasons",ref:"227796",weight:"370 g/m",composition:"100% Wool",description:"A classic black wool suit with a clean, minimal presentation."},

  ];
  const {eu: sizes, letters, jacket, trousers} = window.FitelierSizeSpec;
  function esc(v){return String(v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function image(p,kind){if(p.cut && kind==="adjuster")return "/assets/yves/side-adjuster-cutout.svg";if(p.cut)return "/assets/yves/"+({main:"front-cutout",model:"model-cutout",fabric:"fabric-detail",pleats:"pleats-cutout",adjuster:"side-adjuster",lapel:"pleats-cutout"}[kind])+".webp";return base+p.slug+"-"+(kind==="lapel"?"lapel-clean.svg":kind+".webp");}
  function card(p){
    if(p.cut)return '<article class="suit-card" data-cut="yves" data-season="By cloth"><a class="suit-card-link" href="#/suit/yves-double-breasted" aria-label="Explore Yves Double-Breasted"><div class="suit-card-visual" data-suit-hover data-view="main"><img class="suit-card-photo suit-card-photo--main" data-photo-view="main" src="'+image(p,"main")+'" alt="Yves Double-Breasted suit, full-length front view" loading="eager" decoding="async"><img class="suit-card-photo suit-card-photo--fabric" data-photo-view="fabric" src="'+image(p,"fabric")+'" alt="" aria-hidden="true" loading="eager" decoding="async"><img class="suit-card-photo suit-card-photo--lapel" data-photo-view="lapel" src="'+image(p,"lapel")+'" alt="" aria-hidden="true" loading="eager" decoding="async"><span class="suit-hover-region" data-hover-region="fabric" aria-hidden="true"></span><span class="suit-hover-region" data-hover-region="lapel" aria-hidden="true"></span></div><div class="suit-card-copy"><h3>Yves Double-Breasted</h3><p>Vitale Barberis Canonico cloths</p><p class="suit-card-price">Explore the cut ↗</p></div></a></article>';
    return '<article class="suit-card" data-season="'+esc(p.season)+'">'
      +'<a class="suit-card-link" href="#/suit/'+p.slug+'" aria-label="Explore '+esc(p.name)+'">'
      +'<div class="suit-card-visual" data-suit-hover data-view="main">'
      +'<img class="suit-card-photo suit-card-photo--main" data-photo-view="main" src="'+image(p,"main")+'" alt="'+esc(p.name)+' jacket with folded matching trousers" loading="eager" decoding="async">'
      +'<img class="suit-card-photo suit-card-photo--fabric" data-photo-view="fabric" src="'+image(p,"fabric")+'" alt="" aria-hidden="true" loading="eager" decoding="async">'
      +'<img class="suit-card-photo suit-card-photo--lapel" data-photo-view="lapel" src="'+image(p,"lapel")+'" alt="" aria-hidden="true" loading="eager" decoding="async">'
      +'<span class="suit-hover-region" data-hover-region="fabric" aria-hidden="true"></span><span class="suit-hover-region" data-hover-region="lapel" aria-hidden="true"></span></div>'
      +'<div class="suit-card-copy"><h3>'+esc(p.name)+'</h3><p>'+esc(p.season)+' · '+esc(p.composition)+'</p><p class="suit-card-price">From $695 CAD</p></div>'
      +'</a></article>';
  }
  function cataloguePage(){
    return '<section class="catalogue-store section suit-catalogue">'
      +'<div class="catalogue-store-header"><p class="eyebrow">FITELIER / MADE TO ORDER</p><h1>Suits</h1><p>Your complete silhouette.</p></div>'
      +'<div class="catalogue-store-layout"><aside class="catalogue-filter suit-filter" aria-label="Suit filters">'
      +'<p class="eyebrow">THE COLLECTION</p>'
      +'<button type="button" class="suit-filter-all is-selected" data-suit-filter="All" aria-pressed="true">All Suits <span>5</span></button>'
      +'<details class="suit-season-details" open><summary>By season</summary><div class="suit-season-options">'
      +'<button type="button" data-suit-filter="Four Seasons" aria-pressed="false">Four Seasons <span>4</span></button>'
      +'<button type="button" disabled title="Seasonal collection coming later">Fall / Winter <span>Soon</span></button>'
      +'<button type="button" disabled title="Seasonal collection coming later">Spring / Summer <span>Soon</span></button>'
      +'</div></details></aside><div class="catalogue-products suit-products">'
      +products.map(card).join('')
      +'</div></div><a class="text-link catalogue-back" href="#/collection">← All collections</a></section>';
  }
  function guideTable(rows,title){
    return '<div class="suit-guide-table-wrap"><table class="suit-guide-table"><caption>'+title+' · finished garment, cm</caption><thead><tr><th scope="col">Measurement</th>'
      +sizes.map(function(s){return '<th scope="col">'+s+'</th>';}).join('')
      +'</tr></thead><tbody>'+rows.map(function(row){return '<tr><th scope="row">'+esc(row[0])+'</th>'
      +row[1].map(function(v){return '<td>'+v+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>';
  }
  function sizeGuide(){
    return '<dialog class="suit-size-dialog" id="suit-size-dialog" aria-labelledby="suit-size-title">'
      +'<div class="suit-dialog-head"><div><p class="eyebrow">FITELIER / SIZE GUIDE</p><h2 id="suit-size-title">Find your fit.</h2></div><button type="button" data-suit-close aria-label="Close size guide">×</button></div>'
      +'<p>Our online sizes run from EU 44–60. Select a sizing system below to view approximate equivalents. The EU size and the finished garment measurements are authoritative.</p>'
      +'<div class="suit-size-switch" role="group" aria-label="Sizing system"><button type="button" data-sizing="EU" aria-pressed="true">European</button><button type="button" data-sizing="US" aria-pressed="false">US jacket</button><button type="button" data-sizing="Letter" aria-pressed="false">Letter sizes</button></div>'
      +'<div class="suit-size-equivalents" data-suit-equivalents></div>'
      +guideTable(jacket.measurements,"Jacket")+guideTable(trousers.measurements,"Trousers")
      +'<p class="suit-guide-disclaimer">These figures are finished garment measurements, not body measurements. Widths are measured flat. US and letter equivalents vary between makers; if sizing is uncertain, we recommend a personal fitting.</p>'
      +'<a class="text-link" href="#/consultation">Unsure? Ask one of us ↗</a></dialog>';
  }
  function selectSizes(label,type){
    return '<label class="suit-size-select">'+label+'<select aria-label="'+type+' EU size"><option value="">Choose EU size</option>'
       +sizes.map(function(s){return '<option value="'+s+'">EU '+s+'</option>';}).join('')+'</select></label>';
  }

  function productImage(p,kind){
    const source=image(p,kind);
    return source.replace('/yves/model-cutout.webp','/yves/model.webp')
      .replace('/yves/pleats-cutout.webp','/yves/pleats.webp')
      .replace('/yves/side-adjuster-cutout.svg','/yves/side-adjuster.webp');
  }
  function yvesPage(p){
    const pics=yvesPics;
    return '<section class="section suit-product-page yves-product-page"><nav class="suit-breadcrumb" aria-label="Breadcrumb"><a href="#/collection">Collections</a> / <a href="#/catalogue/suits">Suits</a> / Yves Double-Breasted</nav>'
      +'<div class="suit-product-layout"><div class="suit-gallery" aria-label="Product photographs"><div class="suit-gallery-stage" tabindex="0" aria-label="Use left and right arrow keys to explore images"><img src="'+productImage(p,"main")+'" alt="Yves Double-Breasted: full-length front view" data-suit-gallery-stage></div><div class="suit-gallery-thumbnails" role="group" aria-label="Choose photograph">'
      +pics.map(function(pic,i){return '<button type="button" data-suit-photo="'+i+'" aria-label="'+pic[1]+'" aria-pressed="'+(i===0)+'" class="'+(i===0?'is-active':'')+'"><img src="'+productImage(p,pic[0])+'" alt=""></button>';}).join('')
      +'</div></div><div class="suit-product-details"><p class="eyebrow">THE CUT / MADE TO ORDER</p><h1>Yves Double-Breasted</h1><p class="suit-product-intro">An elongated double-breasted silhouette with broad peak lapels and pleated trousers. Defined tailoring, worn with ease.</p>'
      +'<details class="yves-details" open><summary>The silhouette</summary><ul><li>Double-breasted jacket</li><li>Broad peak lapels</li><li>Elongated jacket proportions</li><li>Pleated trousers with side adjusters</li></ul></details>'
      +'<details class="yves-details" open><summary>Choose your cloth</summary><p>Yves is offered exclusively in Vitale Barberis Canonico cloths, with a selection of colours, textures and patterns. Choose your VBC cloth with an advisor to make the silhouette your own.</p><p>Shown here in charcoal. Price and composition depend on your selected cloth.</p></details>'
      +'<a class="button" href="#/consultation?garment=Suit&amp;cloth=vbc&amp;product=Yves%20Double-Breasted">Explore VBC cloths with an advisor <span aria-hidden="true">↗</span></a><p class="fineprint">We’ll confirm your cloth, fit and price during your consultation.</p>'
      +'<a class="text-link" href="#/catalogue/suits">← Back to suits</a></div></div></section>';
  }

  function productPage(slug){
    const p=products.find(function(item){return item.slug===slug;});
    if(!p)return '<section class="section suit-product-missing"><h1>Suit not found.</h1><a class="text-link" href="#/catalogue/suits">Back to suits</a></section>';
    if(p.cut)return yvesPage(p);
    const pics=[["main","Full suit"],["fabric","Fabric close-up"],["lapel","Lapel detail"]];
    return '<section class="section suit-product-page suit-configurator"><nav class="suit-breadcrumb" aria-label="Breadcrumb"><a href="#/collection">Collections</a> / <a href="#/catalogue/suits">Suits</a> / '+esc(p.name)+'</nav>'
      +'<div class="suit-product-layout"><div class="suit-gallery" aria-label="Product photographs">'
      +'<div class="suit-gallery-stage" tabindex="0" aria-label="Use left and right arrow keys to explore images"><img src="'+productImage(p,"main")+'" alt="'+esc(p.name)+': full suit view" data-suit-gallery-stage></div>'
      +'<div class="suit-gallery-thumbnails" role="group" aria-label="Choose photograph">'+pics.map(function(x,i){return '<button type="button" aria-label="'+x[1]+'" data-suit-photo="'+i+'" class="'+(i===0?'is-active':'')+'" aria-pressed="'+(i===0?'true':'false')+'"><img src="'+productImage(p,x[0])+'" alt=""></button>';}).join('')+'</div></div>'
      +'<div class="suit-product-details"><p class="eyebrow">'+esc(p.season)+' / MADE TO ORDER</p><h1>'+esc(p.name)+'</h1><p class="suit-product-intro">'+esc(p.description)+'</p>'
      +window.FitelierOptions.options("suit",p.weight,p.slug.replace(/-wool$/, ""))
      +'<details class="suit-sizing suit-size-disclosure"><summary>Choose your sizes <span>EU 44–60</span></summary><div class="suit-size-content"><div class="suit-size-separates">'+selectSizes("Jacket","Jacket")+selectSizes("Trousers","Trouser")+'</div><div data-waistcoat-sizing hidden>'+window.FitelierOptions.sizePicker('Waistcoat','data-waistcoat-size')+'</div>'
      +'<button type="button" class="suit-sizeguide-trigger" data-suit-open>Unsure about your size? ↗</button><p>Choose a size for each garment. Standard sizing may require alterations.</p>'
      +'<button type="button" class="button suit-add-to-bag" data-suit-add="'+esc(p.slug)+'">Add to bag <span aria-hidden="true">↗</span></button><p class="suit-add-feedback" role="status" aria-live="polite" data-suit-add-feedback></p></div></details>'
      +'<p class="suit-order-note">Made to order and final sale. Complimentary fit alterations for Edmonton clients are subject to our alterations policy.</p>'
      +window.FitelierOptions.guidance('Suit')
      +'</div></div>'+sizeGuide()+'</section>';
  }
  function bind(){
    const cards=document.querySelectorAll(".suit-catalogue:not(.jacket-catalogue) .suit-card-visual");
    cards.forEach(function(visual){
      // All three photographs occupy the same fixed frame. Crossing the
      // centre line changes visibility only; nothing scales, pans or reloads.
      function swap(kind){
        if(visual.dataset.view!==kind)visual.dataset.view=kind;
      }
      visual.querySelectorAll("[data-hover-region]").forEach(function(region){
        region.addEventListener("pointerenter",function(e){
          if(e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
          swap(region.dataset.hoverRegion);
        });
      });
      visual.addEventListener("pointerleave",function(){swap("main");});
      visual.addEventListener("pointercancel",function(){swap("main");});
      const main=visual.querySelector('[data-photo-view="main"]');
      main.addEventListener("error",function(){
        if(!main.dataset.failed){main.dataset.failed="1";main.src="/assets/suits.webp";}
      });
      visual.querySelectorAll('[data-photo-view]:not([data-photo-view="main"])').forEach(function(img){
        img.addEventListener("error",function(){swap("main");});
      });
    });
    const buttons=document.querySelectorAll("[data-suit-filter]");
    buttons.forEach(function(b){b.addEventListener("click",function(){
      const mode=b.dataset.suitFilter;
      document.querySelectorAll(".suit-card").forEach(function(card){card.hidden=mode!=="All"&&card.dataset.season!==mode;});
      buttons.forEach(function(other){const active=other===b;other.setAttribute("aria-pressed",String(active));other.classList.toggle("is-selected",active);});
    });});
    const gallery=document.querySelector(".suit-gallery");
    if(gallery){
      const p=products.find(function(item){return location.hash.indexOf("#/suit/"+item.slug)===0;});
      if(p){
        const stage=gallery.querySelector("[data-suit-gallery-stage]");
        const thumbs=Array.from(gallery.querySelectorAll("[data-suit-photo]"));
        const types=p.cut?yvesPics.map(function(pic){return pic[0];}):["main","fabric","lapel"];
        let active=0;
        function show(i){
          active=(i+types.length)%types.length;
          stage.classList.toggle("is-detail",types[active]!=="main");
          stage.src=productImage(p,types[active]);
          stage.alt=p.name+": "+(p.cut?yvesPics.map(function(pic){return pic[1];}):["full suit view","fabric close-up","lapel stitching detail"])[active];
          thumbs.forEach(function(b,j){b.classList.toggle("is-active",active===j);b.setAttribute("aria-pressed",String(active===j));});
        }
        thumbs.forEach(function(b,i){b.addEventListener("click",function(){show(i);});});
        gallery.querySelector(".suit-gallery-stage").addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();show(active+(e.key==="ArrowRight"?1:-1));}});
        let startX=null;
        gallery.querySelector(".suit-gallery-stage").addEventListener("touchstart",function(e){startX=e.changedTouches[0].screenX;},{passive:true});
        gallery.querySelector(".suit-gallery-stage").addEventListener("touchend",function(e){if(startX===null)return;const d=e.changedTouches[0].screenX-startX;if(Math.abs(d)>45)show(active+(d<0?1:-1));startX=null;},{passive:true});
        stage.addEventListener("error",function(){if(!stage.dataset.failed){stage.dataset.failed="1";stage.src="/assets/suits.webp";}});
      }
    }
    const addButton=document.querySelector('[data-suit-add]');
    if(addButton){
      const page = addButton.closest('section');
      const ensemble = page.querySelector('[data-suit-ensemble]');
      const waistcoatSizing = page.querySelector('[data-waistcoat-sizing]');
      const waistcoatSize = page.querySelector('[data-waistcoat-size]');
      function updateEnsemble(){
        waistcoatSizing.hidden = ensemble.value !== '3pc';
      }
      ensemble.addEventListener('change',updateEnsemble);
      waistcoatSizing.hidden = ensemble.value !== '3pc';
      addButton.addEventListener('click',function(){
      const select=Array.from(document.querySelectorAll('.suit-size-separates select'));
      const feedback=document.querySelector('[data-suit-add-feedback]');
      if(select.some(function(el){return !el.value;})){feedback.textContent='Please choose both jacket and trouser sizes.';select.find(function(el){return !el.value;})?.focus();return;}
      if(ensemble.value==='3pc'&&!waistcoatSize.value){feedback.textContent='Please choose a waistcoat size.';waistcoatSize.focus();return;}
      const ok=window.FitelierShop?.add(addButton.dataset.suitAdd,Number(select[0].value),Number(select[1].value),document.querySelector("[data-garment-cloth]").value,document.querySelector("[data-garment-canvas]").value,ensemble.value,Number(waistcoatSize.value));
      feedback.innerHTML=ok?'Added to your bag. <a href="#/bag">View bag ↗</a>':'Your bag could not be updated. Please try again.';
    });}
    const dialog=document.getElementById("suit-size-dialog");
    if(dialog){
      const out=dialog.querySelector("[data-suit-equivalents]");
      const refs={EU:sizes.map(String),US:jacket.referenceSizes,Letter:letters};
      function setSystem(type){
        out.innerHTML=sizes.map(function(s,i){return '<span><b>'+refs[type][i]+'</b><small>EU '+s+'</small></span>';}).join("");
        dialog.querySelectorAll("[data-sizing]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.sizing===type));});
      }
      setSystem("EU");
      dialog.querySelectorAll("[data-sizing]").forEach(function(b){b.addEventListener("click",function(){setSystem(b.dataset.sizing);});});
      document.querySelector("[data-suit-open]")?.addEventListener("click",function(){dialog.showModal();});
      dialog.querySelector("[data-suit-close]").addEventListener("click",function(){dialog.close();});
      dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close();});
    }
  }
  window.FitelierSuits={products:products,cataloguePage:cataloguePage,productPage:productPage,bind:bind};
})();
