// Checkout + order processing (checkout.html)
(function(){
if(!mountLayout()) return;
const u=Auth.me(),root=$("#checkout"),ids=Object.keys(cart);
if(!ids.length){root.innerHTML=`<div class="empty">Your cart is empty. <a href="index.html">Find something to buy</a></div>`;return}
const sub=ids.reduce((s,i)=>s+cart[i]*byId(i).price,0),ship=shipping(sub),total=sub+ship;

root.innerHTML=`<div class="cgrid">
<form id="cform" novalidate>
  <h2>Delivery details</h2>
  <label>Full name<input type="text" id="fname" value="${esc(u.name)}" autocomplete="name"></label>
  <div class="two">
    <label>Phone<input type="tel" id="phone" autocomplete="tel"></label>
    <label>City<input type="text" id="city" autocomplete="address-level2"></label>
  </div>
  <label>Address<textarea id="addr" rows="2" autocomplete="street-address"></textarea></label>
  <label>PIN / postal code<input type="text" id="pin" autocomplete="postal-code"></label>
  <h2>Payment</h2>
  <div class="pay">
    <label><input type="radio" name="pay" value="Cash on delivery" checked> Cash on delivery</label>
    <label><input type="radio" name="pay" value="UPI"> UPI (demo, no real payment)</label>
    <label><input type="radio" name="pay" value="Card"> Card (demo, no real payment)</label>
  </div>
  <p class="cerr" id="cerr" role="alert"></p>
  <button class="buy" type="submit">Place order · ${fmt(total)}</button>
</form>
<aside class="sum"><h2>Order summary</h2>
  ${ids.map(i=>{const p=byId(i);return `<div class="line"><div class="thumb" style="background:${p.color}">${art(p)}</div><div><strong>${p.name}</strong><div class="meta">Qty ${cart[i]}</div></div><span>${fmt(p.price*cart[i])}</span></div>`}).join("")}
  <div class="srow"><span>Subtotal</span><span>${fmt(sub)}</span></div>
  <div class="srow"><span>Shipping</span><span>${ship?fmt(ship):"Free"}</span></div>
  <div class="srow t"><span>Total</span><span>${fmt(total)}</span></div>
</aside></div>`;

// form ki info save hoti rehti hai, page reload ho tab bhi wapas aa jaati hai
const FIELDS=["fname","phone","city","addr","pin"],DK="ds-checkout-draft";
try{const d=JSON.parse(sessionStorage.getItem(DK)||"{}");FIELDS.forEach(f=>{if(d[f])$("#"+f).value=d[f]});
  if(d.pay){const r=document.querySelector(`input[name="pay"][value="${d.pay}"]`);if(r)r.checked=true}}catch(e){}
$("#cform").addEventListener("input",()=>{try{const d={pay:document.querySelector('input[name="pay"]:checked').value};
  FIELDS.forEach(f=>d[f]=$("#"+f).value);sessionStorage.setItem(DK,JSON.stringify(d))}catch(e){}});

$("#cform").onsubmit=async e=>{
  e.preventDefault();
  const v=id=>$("#"+id).value.trim(),err=m=>{$("#cerr").textContent=m};
  err("");
  if(!v("fname")) return err("Enter your full name.");
  if(v("phone").replace(/\D/g,"").length<7) return err("Enter a valid phone number.");
  if(!v("addr")||!v("city")) return err("Enter your address and city.");
  if(v("pin").length<4) return err("Enter your PIN or postal code.");
  for(const i of ids){const p=byId(i); if(cart[i]>stockOf(p)) return err(`${p.name}: only ${stockOf(p)} left in stock. Update your cart.`)}

  const token=Auth.token();
  if(!token) return err("Please log out and log in again (or create an account) to save your order in MongoDB.");

  const btn=$('#cform button[type="submit"]'),btnText=btn.textContent;
  btn.disabled=true;btn.textContent="Placing order…";
  try{
    const payLabel=document.querySelector('input[name="pay"]:checked').value;
    const paymentMethod=payLabel==="Cash on delivery"?"COD":"ONLINE";

    const pRes=await fetch(API_URL+"/products");
    if(!pRes.ok) throw new Error("Failed to load products from server.");
    const pData=await pRes.json();
    const dbProducts=pData.products||pData;

    const mongoItems=ids.map(i=>{
      const lp=byId(i);
      const mp=dbProducts.find(x=>x.name.trim().toLowerCase()===lp.name.trim().toLowerCase());
      if(!mp) throw new Error(`Product "${lp.name}" not found in database.`);
      return {product:mp._id,quantity:Number(cart[i])};
    });

    const res=await fetch(API_URL+"/orders",{
      method:"POST",
      headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},
      body:JSON.stringify({
        items:mongoItems,
        shippingAddress:{name:v("fname"),phone:v("phone"),street:v("addr"),city:v("city"),postalCode:v("pin")},
        paymentMethod
      })
    });
    const data=await res.json().catch(()=>({}));
    if(res.status===401) throw new Error("Session expired. Please log out and log in again.");
    if(!res.ok) throw new Error(data.message||"Could not place order.");

    const order={
      id:"DS"+String(data.order._id||Date.now()).slice(-8).toUpperCase(),
      mongoId:data.order._id,
      date:data.order.createdAt||new Date().toISOString(), status:"Placed",
      items:ids.map(i=>({id:+i,name:byId(i).name,price:byId(i).price,qty:cart[i]})),
      subtotal:sub, shipping:ship, total,
      pay:payLabel,
      address:{name:v("fname"),phone:v("phone"),line:v("addr"),city:v("city"),pin:v("pin")}
    };
    ids.forEach(i=>addStock(i,-cart[i]));
    Store.setOrders([order,...Store.getOrders()]);
    Store.setCart({});
    try{sessionStorage.removeItem(DK)}catch(e){}
    location.href="orders.html?new="+order.id;
  }catch(ex){
    err(ex.message||"Server error. Please try again.");
    btn.disabled=false;btn.textContent=btnText;
  }
};
})();