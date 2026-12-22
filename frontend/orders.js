// Order history (orders.html)
(function(){
if(!mountLayout()) return;
const root=$("#orders"),fresh=new URLSearchParams(location.search).get("new");

function card(o,idx){return `
<article class="ocard" style="--i:${idx}">
  <div class="ohead"><div><strong>Order ${o.id}</strong><div class="meta">${new Date(o.date).toLocaleString()} · ${esc(o.pay)}</div></div><span class="pill ${o.status}">${o.status}</span></div>
  ${o.items.map(i=>`<div class="srow"><a href="product.html?id=${i.id}" style="color:inherit">${esc(i.name)} × ${i.qty}</a><span>${fmt(i.price*i.qty)}</span></div>`).join("")}
  <div class="srow"><span>Shipping</span><span>${o.shipping?fmt(o.shipping):"Free"}</span></div>
  <div class="srow t"><span>Total</span><span>${fmt(o.total)}</span></div>
  <p class="meta">Deliver to ${esc(o.address.name)}, ${esc(o.address.line)}, ${esc(o.address.city)} ${esc(o.address.pin)} · ${esc(o.address.phone)}</p>
  ${o.status==="Placed"?`<button class="cancel" data-cancel="${o.id}">Cancel order</button>`:""}
</article>`}

function draw(){
  const os=Store.getOrders();
  root.innerHTML=(fresh&&os.some(o=>o.id===fresh)?`<div class="banner">Order ${esc(fresh)} placed. Thanks for shopping!</div>`:"")+
    (os.length?os.map((o,i)=>card(o,i)).join(""):`<div class="empty">No orders yet. <a href="index.html">Start shopping</a></div>`);
}
root.onclick=e=>{
  const id=e.target.dataset.cancel; if(!id) return;
  const os=Store.getOrders(),o=os.find(x=>x.id===id);
  if(o&&o.status==="Placed"){o.status="Cancelled";o.items.forEach(i=>addStock(i.id,i.qty));Store.setOrders(os);toast("Order cancelled");draw()}
};
draw();
})();
