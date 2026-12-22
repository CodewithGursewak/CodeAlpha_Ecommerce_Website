// Login / register page (first page)
let mode="login";
if(Auth.me()) location.replace("index.html");

function setMode(m){
  mode=m;const isLogin=m==="login";
  $("#tabLogin").setAttribute("aria-selected",isLogin);
  $("#tabRegister").setAttribute("aria-selected",!isLogin);
  $("#nameRow").hidden=isLogin;
  $("#submit").textContent=isLogin?"Log in":"Create account";
  $("#pw").autocomplete=isLogin?"current-password":"new-password";
  $("#switch").innerHTML=isLogin
    ?'New here? <button type="button" id="goRegister">Create an account</button>'
    :'Already have an account? <button type="button" id="goLogin">Log in</button>';
  $("#err").textContent="";
}
$("#tabLogin").onclick=()=>setMode("login");
$("#tabRegister").onclick=()=>setMode("register");
$("#switch").onclick=e=>{if(e.target.id==="goRegister")setMode("register");if(e.target.id==="goLogin")setMode("login")};
$("#eye").onclick=()=>{const show=$("#pw").type==="password";$("#pw").type=show?"text":"password";$("#eye").textContent=show?"Hide":"Show"};

$("#form").onsubmit=async e=>{
  e.preventDefault();
  const email=$("#email").value.trim(),pw=$("#pw").value,name=$("#name").value.trim(),err=m=>{$("#err").textContent=m;const f=$("#form");f.classList.remove("shake");void f.offsetWidth;f.classList.add("shake")};
  if(mode==="register"&&!name) return err("Enter your name.");
  if(!/^\S+@\S+\.\S+$/.test(email)) return err("Enter a valid email.");
  if(pw.length<6) return err("Password needs at least 6 characters.");
  $("#submit").disabled=true;
  const r=mode==="login"?await Auth.login(email,pw):await Auth.register(name,email,pw);
  if(r.ok) location.href="index.html"; else err(r.error);
  $("#submit").disabled=false;
};
