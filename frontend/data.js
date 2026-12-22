const PRODUCTS=[
{id:1,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573236/product_img_1_code_alpha_kh3qkp.jpg",
 name:"Grid notebook",cat:"Paper",price:14,rating:4.8,emoji:"📓",color:"#cfe0ff",tag:"Bestseller",desc:"A5, 120 pages of dotted-grid paper that takes fountain pen ink without bleeding."},
{id:2,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573237/product_img_2_code_alpha_f4a7gf.jpg",
 name:"Sticky note set",cat:"Paper",price:6,rating:4.4,emoji:"🗒️",color:"#ffe9a0",desc:"Six pastel pads, 50 sheets each, with a low-tack adhesive that lifts clean."},
{id:3,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573236/product_img_3_code_alpha_rzpskl.webp",
 name:"Weekly planner",cat:"Paper",price:18,rating:4.6,emoji:"📅",color:"#d7f2e3",desc:"Undated weekly spreads with a goals column, so you can start any Monday."},
{id:4,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573236/product_img_4_code_alpha_enwj9k.webp",
 name:"Gel pen trio",cat:"Writing",price:9,rating:4.7,emoji:"🖊️",color:"#ffd6d6",tag:"New",desc:"Three 0.38 mm gel pens in black, blue and red. Quick-dry and smooth."},
{id:5,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573236/product_img_5_code_alpha_ozihcd.jpg",
 name:"Brass fountain pen",cat:"Writing",price:42,rating:4.9,emoji:"🖋️",color:"#f3e3c3",desc:"Solid brass body with a steel nib. It gets better looking the more you use it."},
{id:6,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573235/product_img_6_code_alpha_ucamwg.jpg",
 name:"Pencil case",cat:"Organize",price:16,rating:4.3,emoji:"🎒",color:"#e0d6ff",desc:"Water-resistant canvas with a wide opening, so everything is easy to find."},
{id:7,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797574818/images_3_atyhyd.jpg",
 name:"Desk lamp",cat:"Lighting",price:58,rating:4.8,emoji:"💡",color:"#fff1b8",tag:"Bestseller",desc:"Dimmable LED with three color temperatures and a weighted base."},
{id:8,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573235/product_img_8_code_alpha_piaso1.jpg",
 name:"Clip light",cat:"Lighting",price:24,rating:4.2,emoji:"🔦",color:"#cdeff5",desc:"Clamps to a shelf or monitor and charges over USB-C."},
{id:9,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573235/product_img_9_code_alpha_ijgyg7.jpg",
 name:"Desk mat",cat:"Organize",price:32,rating:4.6,emoji:"🟦",color:"#c9d6f5",desc:"80 × 40 cm felt mat that quiets your keyboard and protects the wood."},
{id:10,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573235/product_img_10_code_alpha_wnswbs.jpg",
 name:"Cable tidy",cat:"Organize",price:11,rating:4.5,emoji:"🔌",color:"#d9e8d0",desc:"Five silicone clips that keep charging cables where you left them."},
{id:11,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573235/product_img_11_code_alpha_vbxvfc.jpg",
 name:"Plant pot",cat:"Organize",price:19,rating:4.7,emoji:"🪴",color:"#cfeedd",tag:"New",desc:"Small glazed pot with drainage, sized for a succulent or a pencil cup."},
{id:12,
 img:"https://res.cloudinary.com/e8wyohlx/image/upload/v1797573310/product_img_12_code_alpha_v1hcht.avif",
 name:"Mini stapler",cat:"Paper",price:8,rating:4.1,emoji:"📎",color:"#ffdcc8",desc:"Pocket-sized stapler that holds 20 sheets and ships with 1,000 staples."}
];
const sh='<ellipse cx="50" cy="88" rx="32" ry="4" fill="#000" opacity=".15"/>';
const pen=(x,c)=>`<g transform="rotate(25 50 50)"><rect x="${x}" y="10" width="9" height="66" rx="4" fill="${c}"/><path d="M${x} 76h9l-4.5 12z" fill="#333"/><rect x="${x+2}" y="16" width="2" height="30" fill="#fff" opacity=".4"/></g>`;
const ART={
1:'<rect x="26" y="10" width="50" height="74" rx="4" fill="#1f3a8a"/><rect x="26" y="10" width="8" height="74" rx="3" fill="#162b66"/><rect x="58" y="10" width="5" height="74" fill="#ffd23f"/><rect x="40" y="22" width="14" height="14" rx="2" fill="#fff" opacity=".85"/>',
2:'<rect x="16" y="40" width="40" height="40" fill="#8fe3b5" transform="rotate(-8 36 60)"/><rect x="42" y="26" width="40" height="40" fill="#ff9fb8" transform="rotate(7 62 46)"/><rect x="32" y="42" width="42" height="42" fill="#ffd84d"/><path d="M40 56h26M40 65h20" stroke="#b58900" stroke-width="2.5" stroke-linecap="round"/>',
3:'<rect x="24" y="10" width="54" height="76" rx="4" fill="#2f8f6b"/><rect x="32" y="20" width="40" height="56" fill="#f5fbf8"/><path d="M37 32h30M37 42h30M37 52h30M37 62h20" stroke="#2f8f6b" stroke-width="2"/><g fill="#cfd8dc"><circle cx="24" cy="22" r="3"/><circle cx="24" cy="38" r="3"/><circle cx="24" cy="54" r="3"/><circle cx="24" cy="70" r="3"/></g>',
4:pen(28,'#222')+pen(42,'#2f5bff')+pen(56,'#e63946'),
5:'<g transform="rotate(35 50 50)"><rect x="43" y="8" width="14" height="52" rx="6" fill="#c9962f"/><rect x="45" y="12" width="3" height="40" fill="#fff" opacity=".4"/><rect x="43" y="52" width="14" height="10" fill="#8a6414"/><path d="M44 62h12l-3 20h-6z" fill="#e8e0c8"/><path d="M50 66v14" stroke="#555"/></g>',
6:'<rect x="10" y="34" width="80" height="42" rx="20" fill="#6b4fd8"/><path d="M22 54h56" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/><rect x="46" y="47" width="10" height="13" rx="3" fill="#ffd23f"/>',
7:'<ellipse cx="36" cy="82" rx="20" ry="5" fill="#333"/><path d="M36 80L52 42L66 24" stroke="#555" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 16l28 10-10 20z" fill="#ffd23f" stroke="#c99a00" stroke-width="2"/><circle cx="52" cy="42" r="4" fill="#333"/>',
8:'<path d="M22 84V62h28" stroke="#444" stroke-width="8" fill="none"/><path d="M38 62V36q0-16 20-16" stroke="#777" stroke-width="4" fill="none"/><rect x="52" y="12" width="32" height="16" rx="8" fill="#27a9c4"/><rect x="58" y="28" width="20" height="4" rx="2" fill="#fff3a0"/>',
9:'<path d="M10 34h80l-6 44H16z" fill="#3b4f8a"/><path d="M18 42h64l-4 28H22z" fill="none" stroke="#fff" stroke-width="1.5" opacity=".5" stroke-dasharray="3 3"/>',
10:'<path d="M8 70Q40 38 92 62" stroke="#333" stroke-width="3" fill="none"/><rect x="18" y="54" width="12" height="18" rx="4" fill="#5aa469"/><rect x="44" y="48" width="12" height="18" rx="4" fill="#e07a5f"/><rect x="70" y="52" width="12" height="18" rx="4" fill="#3d5a80"/>',
11:'<path d="M50 56C38 40 36 28 44 14c10 12 12 28 6 42z" fill="#3a9a5b"/><path d="M50 56C62 46 70 40 80 36c-2 16-12 24-30 20z" fill="#2c7a46"/><path d="M26 56h48l-7 30H33z" fill="#e8eef2" stroke="#9bb0bb" stroke-width="2"/>',
12:'<path d="M10 54h72l8 8v10H10z" fill="#e63946"/><path d="M10 54Q12 36 40 36h42v18z" fill="#c1121f"/><rect x="10" y="72" width="80" height="6" fill="#444"/>'};
const art=p=>p.img?`<img src="${p.img}" alt="${p.name}" onerror="this.outerHTML=drawn(${p.id})">`:drawn(p.id);
const drawn=id=>`<svg viewBox="0 0 100 100" role="img">${sh}${ART[id]}</svg>`;
const WAS={2:9,5:55,8:30};

// ===== stock + specs for the details page =====
const EXTRA={
1:{stock:24,specs:[["Size","A5"],["Pages","120"],["Paper","100 gsm dotted"]]},
2:{stock:60,specs:[["Pads","6"],["Sheets","50 each"],["Adhesive","Low-tack"]]},
3:{stock:18,specs:[["Format","Undated weekly"],["Binding","Spiral"],["Extras","Goals column"]]},
4:{stock:40,specs:[["Tip","0.38 mm"],["Colors","Black, blue, red"],["Ink","Quick-dry gel"]]},
5:{stock:6,specs:[["Body","Solid brass"],["Nib","Steel, medium"],["Fill","Cartridge or converter"]]},
6:{stock:30,specs:[["Material","Water-resistant canvas"],["Closure","Zip"],["Capacity","About 30 pens"]]},
7:{stock:14,specs:[["Light","Dimmable LED"],["Color temps","3"],["Base","Weighted"]]},
8:{stock:35,specs:[["Mount","Clamp"],["Charging","USB-C"],["Light","Warm and cool"]]},
9:{stock:22,specs:[["Size","80 × 40 cm"],["Material","Felt"],["Thickness","3 mm"]]},
10:{stock:80,specs:[["Pack","5 clips"],["Material","Silicone"],["Fits","Cables up to 6 mm"]]},
11:{stock:9,specs:[["Finish","Glazed ceramic"],["Drainage","Yes"],["Height","11 cm"]]},
12:{stock:45,specs:[["Capacity","20 sheets"],["Staples","1,000 included"],["Size","Pocket"]]}};
PRODUCTS.forEach(p=>Object.assign(p,EXTRA[p.id]));

// ===== helpers =====
const $=s=>document.querySelector(s);
const fmt=n=>"$"+n.toFixed(2);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId=id=>PRODUCTS.find(p=>p.id==id);
const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const SHIP_FREE=50,SHIP_FEE=4;
const shipping=sub=>(sub===0||sub>=SHIP_FREE)?0:SHIP_FEE;
const stockOf=p=>{const s=read("ds-stock",{});return s[p.id]!==undefined?s[p.id]:p.stock};
const addStock=(id,d)=>{const s=read("ds-stock",{});s[id]=stockOf(byId(id))+d;write("ds-stock",s)};

const API_URL=(location.hostname==="localhost"||location.hostname==="127.0.0.1"||location.protocol==="file:")?"http://localhost:5000/api":"/api";

// ===== accounts (backed by MongoDB API + local session cache) =====
const Auth={
  users(){return read("ds-users",{})},
  me(){return this.users()[read("ds-session","")]||null},
  token(){return read("ds-token","")},
  _save(data){
    const email=data.user.email.toLowerCase(),us=this.users();
    us[email]={id:data.user.id,name:data.user.name,email,role:data.user.role};
    write("ds-users",us);write("ds-session",email);write("ds-token",data.token);
  },
  async register(name,email,pw){
    email=email.trim().toLowerCase();
    try{
      const res=await fetch(API_URL+"/auth/register",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:name.trim(),email,password:pw})
      });
      const data=await res.json().catch(()=>({}));
      if(!res.ok)return{error:data.message||"Registration failed. Try again."};
      this._save(data);return{ok:true};
    }catch(e){return{error:"Server se connect nahi ho paya. Backend running hai?"}}
  },
  async login(email,pw){
    email=email.trim().toLowerCase();
    try{
      const res=await fetch(API_URL+"/auth/login",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email,password:pw})
      });
      const data=await res.json().catch(()=>({}));
      if(!res.ok)return{error:data.message||"Wrong email or password"};
      this._save(data);return{ok:true};
    }catch(e){return{error:"Server se connect nahi ho paya. Backend running hai?"}}
  },
  logout(){try{localStorage.removeItem("ds-session");localStorage.removeItem("ds-token")}catch(e){}location.href="login.html"},
  require(){const u=this.me();if(!u)location.replace("login.html");return u}
};

// ===== per-user cart, favorites, orders =====
const Store={
  k(n){return n+":"+read("ds-session","")},
  getCart(){return read(this.k("ds-cart"),{})},   setCart(v){write(this.k("ds-cart"),v)},
  getFavs(){return read(this.k("ds-favs"),{})},   setFavs(v){write(this.k("ds-favs"),v)},
  getOrders(){return read(this.k("ds-orders"),[])},setOrders(v){write(this.k("ds-orders"),v)}
};
