"use strict";
(() => {
  const BUNDLES=[
    {key:"reading",name:"The Reading Nook",copy:"A warm lamp and sculptural chair for a quiet corner.",ids:[1,7]},
    {key:"table",name:"The Sunday Table",copy:"An everyday place for shared meals.",ids:[6,4]},
    {key:"living",name:"The Slow Living Set",copy:"A sofa, tactile linen, and a warm table lamp.",ids:[3,8,2]},
    {key:"espresso",name:"The Espresso Corner",copy:"Four cups and an acacia serving board for a short coffee ritual.",ids:[15,16]}
  ];
  const slug=p=>p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const KEY="forma-shopping-v2", STOCK=[0,4,8,2,7,5,6,4,12,5,4,7,6,8,8,6,10];
  const product=id=>catalog.find(p=>p.id===id);
  const limit=id=>STOCK[id]||0;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const cleanCart=x=>x&&typeof x==="object"&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).filter(([k,v])=>String(Number(k))===k&&product(Number(k))&&Number.isInteger(v)&&v>0).map(([id,qty])=>[id,Math.min(qty,limit(id))])):{};
  const cleanIds=(list,max)=>Array.isArray(list)?[...new Set(list.filter(id=>product(id)))].slice(0,max):[];
  const safeMoney=n=>Number.isInteger(n)&&n>=0&&n<=10000000;
  const dateString=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s);
  const original=load(KEY,{})||{};
  const state={
    compared:cleanIds(original.compared,3),
    recent:cleanIds(original.recent,6),
    parked:cleanCart(original.parked),
    orders:Array.isArray(original.orders)?original.orders.filter(o=>o&&typeof o.ref==="string"&&/^FM-\d{7}$/.test(o.ref)&&dateString(o.date)&&safeMoney(o.total)&&safeMoney(o.subtotal)&&safeMoney(o.discount)&&safeMoney(o.fee)&&["standard","pickup"].includes(o.method)&&Object.keys(cleanCart(o.items)).length).slice(0,10).map(o=>({...o,items:cleanCart(o.items)})):[]
  };
  let method="standard",promotion=false;
  cart=cleanCart(cart);
  function persist(message){
    try{localStorage.setItem(KEY,JSON.stringify(state)); if(message)toast(message);}
    catch{if(message)toast(message+" Browser storage is unavailable; changes last for this session.");}
  }
  const localDay=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  function advance(days){
    const d=new Date();
    while(days>0){d.setDate(d.getDate()+1);if(d.getDay()!==0&&d.getDay()!==6)days--;}
    return new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short"}).format(d);
  }
  const estimate=()=>method==="pickup"?"Next business day · "+advance(1):advance(3)+" to "+advance(5)+" · working days";
  function quote(){
    const subtotal=total(),discount=promotion?Math.min(500,Math.floor(subtotal*.1)):0;
    const fee=method==="pickup"?0:shipping();
    return {subtotal,discount,fee,total:subtotal-discount+fee,method};
  }
  function seen(id){state.recent=[id,...state.recent.filter(a=>a!==id)].slice(0,6);persist();refreshCounts();}
  function compareButton(id){
    const selected=state.compared.includes(id);
    const btn=document.createElement("button");btn.type="button";btn.className="shop-mini";btn.dataset.compare=id;btn.setAttribute("aria-pressed",selected);btn.setAttribute("aria-label",(selected?"Remove from comparison: ":"Compare ")+product(id).name);btn.textContent=selected?"Comparing":"Compare";return btn;
  }
  function refreshCounts(){
    $("compare-count").textContent=state.compared.length;$("recent-count").textContent=state.recent.length;$("orders-count").textContent=state.orders.length;
    $("mobile-compare-count").textContent=state.compared.length;
    $("mobile-bag-count").textContent=Object.values(cart).reduce((a,b)=>a+b,0);
  }
  function refresh(){
    refreshCounts();
    const stockNote=$("modal").querySelector("[data-stock-id]");
    if(stockNote){
      const id=Number(stockNote.dataset.stockId), qty=cart[id]||0;stockNote.textContent=limit(id)+" available in the demo · "+qty+" currently in your bag";
      const button=$("modal").querySelector("[data-add]");
      if(button){button.disabled=qty>=limit(id);button.textContent=button.disabled?"Demo limit reached":"Add to bag";}
    }
    document.querySelectorAll("#products .product").forEach(el=>{
      const control=el.querySelector("[data-view]"), id=Number(control?.dataset.view);
      if(!id||el.querySelector("[data-compare]"))return;
      (el.querySelector("[data-add]")||el.lastElementChild).after(compareButton(id));
    });
    if(drawerMode!=="cart")return;
    const parked=Object.keys(state.parked).length>0;
    const drawer=$("drawerBody");
    const tools=document.createElement("div");tools.className="bag-tools";
    if(total()&&!parked)tools.innerHTML='<button class="btn secondary" type="button" data-forma-action="park">Save bag for later</button>';
    if(parked)tools.innerHTML='<p>A saved bag is on this device.</p><button class="btn secondary" type="button" data-forma-action="restore">Restore saved bag</button>';
    if(tools.children.length)drawer.append(tools);
  }
  function detail(p){
    const panel=$("modalContent").querySelector(".productdetail article");
    const stock=limit(p.id), quantity=cart[p.id]||0;
    panel.querySelectorAll("p").forEach(p=>{if(p.textContent.includes("In stock ·")){p.dataset.stockId=String(p.parentElement.querySelector("[data-add]").dataset.add);p.textContent=stock+" available in the demo · "+quantity+" currently in your bag";}});
    panel.querySelector("[data-add]").after(compareButton(p.id));
    panel.insertAdjacentHTML("beforeend",'<button class="shop-mini" type="button" data-product-link="'+p.id+'">Copy product link</button>');const add=panel.querySelector("[data-add]");add.disabled=quantity>=stock;if(add.disabled)add.textContent="Demo limit reached";
  }
  function checkout(){
    method="standard";promotion=false;
    const form=$("checkoutForm");
    const field=form.querySelector(".sample-checkout");
    field.insertAdjacentHTML("afterend",'<div class="checkout-options"><label>Fulfilment<select id="forma-method" name="fulfilment"><option value="standard">Standard delivery</option><option value="pickup">Studio pickup (free)</option></select></label><button class="shop-mini" type="button" data-forma-action="promo" aria-pressed="false">Apply demo offer</button><small>Demo offer: 10% off merchandise, up to ₹500.</small><p id="forma-eta" role="status"></p></div>');
    const summary=form.querySelector(".summary");summary.id="forma-quote";updateQuote();
  }
  function updateQuote(){
    const q=quote(),summary=$("forma-quote");if(!summary)return;
    summary.innerHTML='<div><span>Subtotal</span><b>'+money(q.subtotal)+'</b></div><div><span>Demo discount</span><b>−'+money(q.discount)+'</b></div><div><span>'+ (q.method==="pickup"?"Pickup":"Shipping")+'</span><b>'+(q.fee?money(q.fee):"Free")+'</b></div><div><b>Order total</b><b id="forma-order-total">'+money(q.total)+'</b></div>';
    $("forma-eta").textContent="Estimated "+(method==="pickup"?"pickup: ":"delivery: ")+estimate()+" (illustrative).";
  }
  function ordered(ref){state.orders=[{ref,date:localDay(),items:cleanCart(cart),...quote()},...state.orders].slice(0,10);persist();refreshCounts();}
  function compare(){
    const items=state.compared.map(product);const contents=items.length?'<div class="compare-grid">'+items.map(p=>'<article>'+photo(p)+'<h3>'+p.name+'</h3><p>'+p.category+' · '+money(p.price)+'</p><p>★ '+p.rating+' · '+limit(p.id)+' available</p><dl><dt>Material</dt><dd>'+p.specs.Material+'</dd><dt>Dimensions</dt><dd>'+p.specs.Dimensions+'</dd></dl><button class="shop-mini" type="button" data-forma-remove-compare="'+p.id+'">Remove '+p.name+'</button></article>').join("")+'</div>':'<p>Use Compare on the catalog to choose up to three products.</p>';
    openModal('<div class="checkout"><span class="eyebrow">Shopping tools</span><h2 id="modalTitle">Compare products</h2>'+contents+'</div>');
  }
  function recent(){
    openModal('<div class="checkout"><span class="eyebrow">Shopping tools</span><h2 id="modalTitle">Recently viewed</h2>'+(state.recent.length?'<ul class="tool-list">'+state.recent.map(id=>'<li><button class="shop-mini" type="button" data-forma-open="'+id+'">'+product(id).name+'</button></li>').join("")+'</ul>':'<p>Open a product to start your viewing history.</p>')+'</div>');
  }
  function addSet(items,notice){
    const pairs=Object.entries(items).map(([id,q])=>[Number(id),q]);
    const blocked=pairs.filter(([id,q])=>!product(id)||(cart[id]||0)+q>limit(id));
    if(blocked.length){toast("Not added: "+blocked.map(([id])=>product(id)?.name||"product").join(", ")+" would exceed demo stock.");return false;}
    for(const [id,q] of pairs)cart[id]=(cart[id]||0)+q;
    render();toast(notice);return true;
  }
  function bundles(){
    const contents=BUNDLES.map(set=>'<article class="room-set">'+photo(product(set.ids[0]))+'<div><h3>'+set.name+'</h3><p>'+set.copy+'</p><p>'+set.ids.map(id=>product(id).name).join(" + ")+'</p><strong>'+money(set.ids.reduce((sum,id)=>sum+product(id).price,0))+'</strong> <button class="shop-mini" type="button" data-forma-bundle="'+set.key+'">Add '+set.name+'</button></div></article>').join("");
    openModal('<div class="checkout"><span class="eyebrow">Curated by FORMA</span><h2 id="modalTitle">Shop room sets</h2><p>Add a coordinated set in one action. Stock limits still apply to every item.</p><div class="order-list">'+contents+'</div></div>');
  }
  async function shareProduct(id,b){
    const p=product(id);if(!p)return;
    const share=new URL(location.href);share.hash="";share.search="";share.searchParams.set("product",slug(p));
    try{await navigator.clipboard.writeText(share.href);toast("Product link copied.");}
    catch{let fallback=$("product-share-field");if(!fallback){const wrap=document.createElement("label");wrap.className="product-share";wrap.textContent="Product link";fallback=document.createElement("input");fallback.id="product-share-field";fallback.readOnly=true;fallback.type="url";wrap.append(fallback);b.after(wrap);}fallback.value=share.href;fallback.focus();fallback.select();toast("Link selected for copying.");}
  }
  function orders(){
    const entries=state.orders.map(o=>'<article><strong>'+esc(o.ref)+' · '+money(o.total)+'</strong><p>'+esc(o.date)+' · '+(o.method==="pickup"?"Studio pickup":"Standard delivery")+' · '+Object.values(o.items).reduce((a,b)=>a+b,0)+' items</p><button class="shop-mini" type="button" data-forma-receipt="'+esc(o.ref)+'">Download receipt</button> <button class="shop-mini" type="button" data-forma-reorder="'+esc(o.ref)+'">Add items again</button></article>').join("");
    openModal('<div class="checkout"><span class="eyebrow">Shopping tools</span><h2 id="modalTitle">Demo order history</h2><p>Saved on this device. These orders were simulations.</p>'+(entries?'<div class="order-list">'+entries+'</div>':'<p>No demo order is recorded yet.</p>')+'</div>');
  }
  function receipt(ref){
    const o=state.orders.find(x=>x.ref===ref);if(!o)return;
    const content=["FORMA LIVING / SIMULATED RECEIPT","Order "+o.ref+" · "+o.date,"",...Object.entries(o.items).map(([id,qty])=>product(Number(id)).name+" × "+qty),"","Subtotal: "+money(o.subtotal),"Discount: "+money(o.discount),"Delivery fee: "+money(o.fee),"Total: "+money(o.total),"","No payment or fulfilment took place."].join("\n");
    const href=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=href;a.download="forma-"+o.ref+".txt";a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);toast("Demo receipt downloaded.");
  }
  $("compare-tool").addEventListener("click",compare);$("recent-tool").addEventListener("click",recent);$("orders-tool").addEventListener("click",orders);$("bundles-tool").addEventListener("click",bundles);
  $("mobile-compare").addEventListener("click",compare);$("mobile-bag").addEventListener("click",()=>openDrawer("cart"));$("mobile-search").addEventListener("click",()=>{$("shop").scrollIntoView();$("search").focus({preventScroll:true});});
  document.addEventListener("change",e=>{if(e.target.id==="forma-method"){method=e.target.value==="pickup"?"pickup":"standard";updateQuote();}});
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;const action=b.dataset.formaAction;
    if("compare" in b.dataset){
      const id=Number(b.dataset.compare);
      if(state.compared.includes(id)){state.compared=state.compared.filter(a=>a!==id);persist("Removed from comparison.");}
      else if(state.compared.length>=3){toast("Compare up to three products at a time.");return;}
      else{state.compared.push(id);persist("Added to comparison.");}
      document.querySelectorAll('[data-compare="'+id+'"]').forEach(el=>{const replacement=compareButton(id),focused=el===document.activeElement;el.replaceWith(replacement);if(focused)replacement.focus({preventScroll:true});});
      refreshCounts();
    }
    if(b.dataset.formaRemoveCompare){state.compared=state.compared.filter(id=>id!==Number(b.dataset.formaRemoveCompare));persist("Removed from comparison.");refreshCounts();const returnFocus=modalReturn;compare();modalReturn=returnFocus;render();}
    if(b.dataset.formaOpen){const returnFocus=modalReturn;view(Number(b.dataset.formaOpen));modalReturn=returnFocus;}
    if(b.dataset.formaReceipt)receipt(b.dataset.formaReceipt);
    if(b.dataset.productLink)shareProduct(Number(b.dataset.productLink),b);
    if(b.dataset.formaBundle){const set=BUNDLES.find(x=>x.key===b.dataset.formaBundle);if(set)addSet(Object.fromEntries(set.ids.map(id=>[id,1])),set.name+" added to your bag.");}
    if(b.dataset.formaReorder){const o=state.orders.find(x=>x.ref===b.dataset.formaReorder);if(o)addSet(o.items,"Previous items added to your bag.");}
    if(action==="promo"){promotion=!promotion;b.setAttribute("aria-pressed",String(promotion));b.textContent=promotion?"Remove demo offer":"Apply demo offer";updateQuote();}
    if(action==="park"&&total()&&!Object.keys(state.parked).length){state.parked=cleanCart(cart);cart={};persist("Your bag is saved on this device.");render();$("drawerBody").querySelector("[data-forma-action=restore]")?.focus();}
    if(action==="restore"){
      for(const [id,quantity] of Object.entries(state.parked))cart[id]=Math.min(limit(Number(id)),(cart[id]||0)+quantity);
      state.parked={};persist("Saved items restored to your bag.");render();$("closeDrawer").focus();
    }
  });
  globalThis.formaShopping={limit,seen,refresh,detail,checkout,ordered,quotedTotal:()=>quote().total};
  render();
  const direct=new URLSearchParams(location.search).get("product"), productFromUrl=catalog.find(p=>slug(p)===direct);
  if(productFromUrl){view(productFromUrl.id);modalReturn=$("searchBtn");}
})();
