// Header, cart drawer, toast and footer shared by every store page
let cart = {};
let toastTimer;

// Apply saved theme immediately to avoid flash
(function applySavedTheme(){
  try{
    const saved = localStorage.getItem("ds-theme");
    if(saved === "light" || saved === "dark") document.documentElement.setAttribute("data-theme", saved);
  }catch(e){}
})();

function isDarkActive(){
  const attr = document.documentElement.getAttribute("data-theme");
  if(attr === "dark") return true;
  if(attr === "light") return false;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function toast(m){
  const t=$("#toast");t.textContent=m;t.classList.add("on");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("on"),1900);
}

function flyToCart(originEl){
  try{
    const target=$("#openCart");
    if(!originEl || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r1=originEl.getBoundingClientRect(), r2=target.getBoundingClientRect();
    const dot=document.createElement("span");
    dot.className="fly-dot";
    const sx=r1.left+r1.width/2, sy=r1.top+r1.height/2;
    const dx=(r2.left+r2.width/2)-sx, dy=(r2.top+r2.height/2)-sy;
    dot.style.left=(sx-7)+"px";dot.style.top=(sy-7)+"px";
    dot.style.setProperty("--dx",dx+"px");dot.style.setProperty("--dy",dy+"px");
    document.body.appendChild(dot);
    setTimeout(()=>dot.remove(),580);
  }catch(e){}
}

function mountLayout(){
  const u=Auth.require(); if(!u) return false;
  cart=Store.getCart();
  const page=document.body.dataset.page;
  const dark=isDarkActive();
  document.body.insertAdjacentHTML("afterbegin",`
  <header id="siteHeader"><div class="bar">
    <a class="logo" href="index.html"><span>Desk</span>side</a>
    ${page==="store"?'<input class="search" id="q" type="search" placeholder="Search notebooks, pens, lamps…" aria-label="Search products">':'<span class="grow"></span>'}
    <a class="navlink" href="orders.html">Orders</a>
    <button class="theme-btn" id="themeBtn" type="button" aria-label="Toggle theme" title="Toggle light/dark theme">${dark?"☀":"☾"}</button>
    <button class="cartbtn" id="openCart" aria-label="Open cart">Cart<b id="count">0</b></button>
    <span class="hello" id="hello"></span><button class="logout" id="logout">Log out</button>
  </div><div class="scroll-progress" id="scrollProg"></div></header>`);
  $("#hello").textContent="Hi, "+u.name.split(" ")[0];
  document.body.insertAdjacentHTML("beforeend",`
  <footer class="site-foot"><strong>Deskside</strong><br>Tools for your desk. Free shipping over $${SHIP_FREE}, easy 30-day returns.</footer>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="Shopping cart">
    <header><h2>Your cart</h2><button class="x" id="closeCart" aria-label="Close cart">×</button></header>
    <div class="ship" id="ship"></div><div class="items" id="items"></div>
    <div class="foot"><div class="row"><span>Subtotal</span><span class="price" id="total">$0.00</span></div>
    <button class="buy" id="goCheckout">Check out</button></div>
  </aside>
  <div class="toast" id="toast" role="status"></div>`);

  $("#themeBtn").onclick=()=>{
    const next=isDarkActive()?"light":"dark";
    document.documentElement.setAttribute("data-theme",next);
    try{localStorage.setItem("ds-theme",next)}catch(e){}
    $("#themeBtn").textContent=next==="dark"?"☀":"☾";
  };

  $("#logout").onclick=()=>Auth.logout();
  $("#openCart").onclick=()=>toggleCart(true);
  $("#closeCart").onclick=()=>toggleCart(false);
  $("#scrim").onclick=()=>toggleCart(false);
  $("#goCheckout").onclick=()=>{location.href="checkout.html"};
  document.addEventListener("keydown",e=>{if(e.key==="Escape")toggleCart(false)});
  $("#items").onclick=e=>{
    const t=e.target,id=t.dataset.inc||t.dataset.dec||t.dataset.rm; if(!id) return;
    if(t.dataset.inc){ if(cart[id]<stockOf(byId(id))) cart[id]++; else toast("No more stock available"); }
    if(t.dataset.dec&&--cart[id]<=0) delete cart[id];
    if(t.dataset.rm) delete cart[id];
    Store.setCart(cart); drawCart();
  };

  const hdr=$("#siteHeader"),prog=$("#scrollProg");
  const onScroll=()=>{
    const y=window.scrollY||0;
    hdr.classList.toggle("scrolled",y>8);
    const max=document.documentElement.scrollHeight-window.innerHeight;
    prog.style.width=(max>0?Math.min(100,(y/max)*100):0)+"%";
  };
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();

  drawCart();
  return true;
}

function toggleCart(on){$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on)}

function addToCart(id,q=1,originEl=null){
  const p=byId(id),have=cart[id]||0,max=stockOf(p);
  if(have+q>max){toast(max?`Only ${max} in stock`:"Out of stock");return false}
  cart[id]=have+q;Store.setCart(cart);drawCart();toast(p.name+" added to cart");
  flyToCart(originEl);
  const b=$("#openCart");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");
  return true;
}

function drawCart(){
  const ids=Object.keys(cart);
  const sub=ids.reduce((s,i)=>s+cart[i]*byId(i).price,0);
  $("#count").textContent=ids.reduce((s,i)=>s+cart[i],0);
  $("#total").textContent=fmt(sub);
  $("#goCheckout").disabled=!ids.length;
  $("#ship").innerHTML=(sub>=SHIP_FREE?"You’ve unlocked free shipping.":`Add ${fmt(SHIP_FREE-sub)} more for free shipping`)+ `<i><b style="width:${Math.min(100,sub/SHIP_FREE*100)}%"></b></i>`;
  $("#items").innerHTML=ids.length?ids.map((i,idx)=>{const p=byId(i);return `
  <div class="item" style="animation-delay:${idx*45}ms"><div class="thumb" style="background:${p.color}">${art(p)}</div>
  <div><strong><a href="product.html?id=${p.id}" style="color:inherit;text-decoration:none">${p.name}</a></strong><div class="meta">${fmt(p.price)}</div>
  <div class="qty"><button data-dec="${i}" aria-label="Decrease quantity">−</button><span>${cart[i]}</span><button data-inc="${i}" aria-label="Increase quantity">+</button></div></div>
  <div style="text-align:right"><div class="price" style="font-size:1rem">${fmt(p.price*cart[i])}</div><button class="rm" data-rm="${i}">Remove</button></div></div>`}).join("")
  :`<div class="empty">Your cart is empty. Add something from the shop.</div>`;
}
