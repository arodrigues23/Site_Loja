{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));

/* mesmas preferências do site: tema, tamanho do texto e contraste */
const FS=[87.5,100,112.5,125,150],root=document.documentElement;
try{
  const t=localStorage.getItem("vazio-theme");if(t)root.dataset.theme=t;
  const a=JSON.parse(localStorage.getItem("vazio-a11y"))||{};
  root.style.setProperty("--fsPct",(FS[a.fs]||100)+"%");
  root.dataset.contrast=a.hc?"high":"";
}catch(e){}

/* contas e sessão (demonstração: ficam no navegador) */
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
async function hash(email,senha){
  const txt=email+"|"+senha;
  try{
    const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(txt));
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
  }catch(e){return btoa(unescape(encodeURIComponent(txt)))}
}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/* abas */
const views={login:$("#formLogin"),reg:$("#formReg")};
function show(which){
  $("#msg").hidden=true;
  views.login.hidden=which!=="login";views.reg.hidden=which!=="reg";
  $("#tabLogin").setAttribute("aria-selected",which==="login");$("#tabLogin").tabIndex=which==="login"?0:-1;
  $("#tabReg").setAttribute("aria-selected",which==="reg");$("#tabReg").tabIndex=which==="reg"?0:-1;
  $("#authTitle").textContent=which==="login"?"Entrar":"Criar conta";
  document.title=(which==="login"?"Entrar":"Criar conta")+" · VAZIO";
}
$("#tabLogin").addEventListener("click",()=>show("login"));
$("#tabReg").addEventListener("click",()=>show("reg"));
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){show(b.dataset.go);views[b.dataset.go].querySelector("input").focus()}});
$(".tabs").addEventListener("keydown",e=>{
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const w=$("#tabLogin").getAttribute("aria-selected")==="true"?"reg":"login";show(w);$(w==="login"?"#tabLogin":"#tabReg").focus()}
});

/* mostra o erro e marca o campo */
function fail(form,errEl,text,field){
  errEl.textContent=text;
  form.querySelectorAll("input").forEach(i=>i.setAttribute("aria-invalid",String(i===field)));
  field&&field.focus();
}

/* criar conta */
views.reg.addEventListener("submit",async e=>{
  e.preventDefault();
  const f=e.target,x=f.elements,err=$("#errReg");
  const nome=x.nome.value.trim(),email=x.email.value.trim().toLowerCase();
  if(!nome)return fail(f,err,"Informe seu nome.",x.nome);
  if(!emailOk(email))return fail(f,err,"Informe um e-mail válido, como nome@email.com.",x.email);
  if(x.senha.value.length<6)return fail(f,err,"A senha precisa ter pelo menos 6 caracteres.",x.senha);
  if(x.senha.value!==x.conf.value)return fail(f,err,"As senhas não são iguais.",x.conf);
  const users=read("vazio-users",[]);
  if(users.some(u=>u.email===email))return fail(f,err,"Este e-mail já tem conta. Use a aba Entrar.",x.email);
  users.push({nome,email,h:await hash(email,x.senha.value)});
  if(!write("vazio-users",users))return fail(f,err,"Não foi possível salvar a conta neste navegador.",null);
  err.textContent="";f.reset();
  show("login");
  views.login.elements.email.value=email;
  $("#msg").textContent="Conta criada com sucesso. Agora entre com a sua senha.";$("#msg").hidden=false;
  views.login.elements.senha.focus();
});

/* entrar */
views.login.addEventListener("submit",async e=>{
  e.preventDefault();
  const f=e.target,x=f.elements,err=$("#errLogin"),email=x.email.value.trim().toLowerCase();
  if(!emailOk(email))return fail(f,err,"Informe um e-mail válido, como nome@email.com.",x.email);
  if(!x.senha.value)return fail(f,err,"Informe sua senha.",x.senha);
  const u=read("vazio-users",[]).find(u=>u.email===email);
  if(!u||u.h!==await hash(email,x.senha.value))return fail(f,err,"E-mail ou senha incorretos. Confira os dados ou crie uma conta.",x.senha);
  write("vazio-session",{nome:u.nome,email:u.email});
  err.textContent="";f.reset();
  showSuccess(u);
});

/* tela de sucesso */
function showSuccess(u){
  views.login.hidden=views.reg.hidden=true;$(".tabs").hidden=true;$(".simNote").hidden=true;$("#msg").hidden=true;
  $("#authTitle").hidden=true;
  document.title="Login realizado · VAZIO";
  $("#welcome").innerHTML=`Olá, <strong>${esc(u.nome.split(" ")[0])}</strong>. Você já pode voltar à loja e comprar.`;
  $("#success").hidden=false;
  $("#success h2").setAttribute("tabindex","-1");$("#success h2").focus();
}
$("#logout").addEventListener("click",()=>{
  try{localStorage.removeItem("vazio-session")}catch(e){}
  $("#success").hidden=true;$("#authTitle").hidden=false;$(".tabs").hidden=false;$(".simNote").hidden=false;
  show("login");$("#formLogin").elements.email.focus();
});

/* quem já está logado vê direto a tela de sucesso */
const s=read("vazio-session",null);
if(s&&s.email)showSuccess(s);
}
