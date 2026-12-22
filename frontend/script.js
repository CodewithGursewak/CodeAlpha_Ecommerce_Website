// Store page (index.html)
(function(){
if(!mountLayout()) return;
const API_URL = "http://localhost:5000/api";

async function testBackendConnection() {
    try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const products = await response.json();

        console.log("Backend Connected Successfully!");
        console.log("MongoDB Products:", products);

    } catch (error) {
        console.error("Backend Connection Error:", error);
    }
}

testBackendConnection();
let cat=new URLSearchParams(location.search).get("cat")||"All",term="",sortBy="featured",favs=Store.getFavs();

const cats=["All",...new Set(PRODUCTS.map(p=>p.cat)),"Saved"];
$("#chips").innerHTML=cats.map(c=>`<button class="chip" data-c="${c}" aria-pressed="${c===cat}">${c}</button>`).join("")+
`<select class="sort" id="sort" aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select>`;
$("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cat=b.dataset.c;document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.c===cat));render()};
$("#sort").onchange=e=>{sortBy=e.target.value;render()};
$("#q").oninput=e=>{term=e.target.value.trim().toLowerCase();render()};

function render(){
  let list=PRODUCTS.filter(p=>(cat==="All"||p.cat===cat||(cat==="Saved"&&favs[p.id]))&&(p.name+p.cat+p.desc).toLowerCase().includes(term));
  if(sortBy==="low")list.sort((a,b)=>a.price-b.price);
  if(sortBy==="high")list.sort((a,b)=>b.price-a.price);
  if(sortBy==="rating")list.sort((a,b)=>b.rating-a.rating);
  $("#grid").innerHTML=list.length?list.map((p,idx)=>{const out=stockOf(p)<=0;return `
  <article class="card" style="--i:${idx}">
    <div style="position:relative">
      <a class="art" style="background:${p.color}" href="product.html?id=${p.id}" aria-label="View ${p.name}">${art(p)}<span class="qv">View details</span></a>
      ${(WAS[p.id]||p.tag)?`<span class="tag"${WAS[p.id]?' style="background:#e63946"':''}>${WAS[p.id]?"Sale":p.tag}</span>`:""}
      <button class="fav" data-fav="${p.id}" aria-pressed="${!!favs[p.id]}" aria-label="Save ${p.name}">${favs[p.id]?"♥":"♡"}</button>
    </div>
    <div class="info"><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="meta">${p.cat} · <span class="stars" style="--r:${p.rating}" aria-label="${p.rating} out of 5"></span> ${p.rating}</div>
    <div class="row"><span class="price">${fmt(p.price)}${WAS[p.id]?` <s class="was">${fmt(WAS[p.id])}</s>`:""}</span><button class="add" data-add="${p.id}" ${out?"disabled":""}>${out?"Sold out":"Add to cart"}</button></div></div>
  </article>`}).join(""):`<div class="empty">Nothing matches “${esc(term||cat)}”. Try a different word or category.</div>`;
}
$("#grid").onclick=e=>{
  const a=e.target.closest("[data-add]"),f=e.target.closest("[data-fav]");
  if(a){ if(addToCart(a.dataset.add,1,a)){a.textContent="Added ✓";a.classList.add("ok");setTimeout(()=>{a.textContent="Add to cart";a.classList.remove("ok")},1100)} }
  else if(f){const id=f.dataset.fav;favs[id]?delete favs[id]:favs[id]=1;Store.setFavs(favs);render()}
};

$("#stage").innerHTML=[[7,"2%","10%",-6],[1,"36%","0%",5],[5,"52%","42%",-3]].map(([id,l,t,r])=>{const p=byId(id);return `<a class="pc" href="product.html?id=${id}" style="left:${l};top:${t};background:${p.color};--r:${r}deg">${art(p)}</a>`}).join("");
// Subtle spotlight hover on cards
$("#grid").addEventListener("pointermove",e=>{
  const c=e.target.closest(".card"); if(!c) return;
  const r=c.getBoundingClientRect();
  c.style.setProperty("--mx",(e.clientX-r.left)+"px");
  c.style.setProperty("--my",(e.clientY-r.top)+"px");
});

// Mouse parallax on floating hero cards
const stage=$("#stage");
if(stage && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  stage.addEventListener("pointermove",e=>{
    const r=stage.getBoundingClientRect();
    const nx=(e.clientX-r.left)/r.width - .5;
    const ny=(e.clientY-r.top)/r.height - .5;
    stage.querySelectorAll(".pc").forEach((el,i)=>{
      const depth=(i+1)*10;
      el.style.setProperty("--px",(nx*depth).toFixed(1)+"px");
      el.style.setProperty("--py",(ny*depth).toFixed(1)+"px");
    });
  });
  stage.addEventListener("pointerleave",()=>{
    stage.querySelectorAll(".pc").forEach(el=>{
      el.style.setProperty("--px","0px");
      el.style.setProperty("--py","0px");
    });
  });
}

render();
})();
