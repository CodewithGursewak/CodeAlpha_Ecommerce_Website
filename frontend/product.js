// Product details page (product.html?id=3)
(function(){
if(!mountLayout()) return;
const box=$("#detail"),p=byId(new URLSearchParams(location.search).get("id"));
if(!p){box.innerHTML=`<div class="empty">We couldn’t find that product. <a href="index.html">Back to the shop</a></div>`;return}
document.title=p.name+" – Deskside";
const left=stockOf(p);let qty=1;
const rel=[...PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id),...PRODUCTS.filter(x=>x.cat!==p.cat)].slice(0,4);
box.innerHTML=`
<nav class="crumbs"><a href="index.html">Shop</a> / <a href="index.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a> / ${p.name}</nav>
<div class="dgrid">
  <div class="dimg" style="background:${p.color}">${art(p)}</div>
  <div class="dinfo">
    <h1>${p.name}</h1>
    <div class="meta"><span class="stars" style="--r:${p.rating}"></span> ${p.rating} · ${p.cat}</div>
    <div class="dprice price">${fmt(p.price)}${WAS[p.id]?` <s class="was">${fmt(WAS[p.id])}</s>`:""}</div>
    <p class="stock ${left<=0?"out":left<=5?"low":""}">${left<=0?"Out of stock":left<=5?`Only ${left} left`:"In stock"}</p>
    <p class="desc">${p.desc}</p>
    <div class="buyrow">
      <div class="qty big"><button id="dec" aria-label="Decrease quantity">−</button><span id="q">1</span><button id="inc" aria-label="Increase quantity">+</button></div>
      <button class="add big" id="add" ${left<=0?"disabled":""}>Add to cart</button>
    </div>
    <button class="ghost" id="now" ${left<=0?"disabled":""}>Buy now</button>
    <dl class="specs">${p.specs.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  </div>
</div>
<h2 class="rel">You may also like</h2>
<div class="grid mini">${rel.map(r=>`
  <article class="card"><a class="art" style="background:${r.color}" href="product.html?id=${r.id}" aria-label="View ${r.name}">${art(r)}</a>
  <div class="info"><h3><a href="product.html?id=${r.id}">${r.name}</a></h3><div class="row"><span class="price">${fmt(r.price)}</span></div></div></article>`).join("")}</div>`;

const popQty=()=>{const qEl=$("#q");qEl.textContent=qty;qEl.classList.remove("qty-pop");void qEl.offsetWidth;qEl.classList.add("qty-pop")};
$("#dec").onclick=()=>{if(qty>1){qty--;popQty()}};
$("#inc").onclick=()=>{if(qty<left){qty++;popQty()}else toast("No more stock available")};
$("#add").onclick=e=>addToCart(p.id,qty,e.currentTarget);
$("#now").onclick=()=>{if(addToCart(p.id,qty))location.href="checkout.html"};
const dimg=box.querySelector(".dimg");
if(dimg){
  dimg.addEventListener("pointermove",e=>{
    const r=dimg.getBoundingClientRect();
    dimg.style.setProperty("--ox",((e.clientX-r.left)/r.width*100).toFixed(1)+"%");
    dimg.style.setProperty("--oy",((e.clientY-r.top)/r.height*100).toFixed(1)+"%");
  });
}
})();
