document.documentElement.lang='en';document.title="Municipalities of Brazil";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Map of Brazil divided into municipalities\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Municipalities of Brazil</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Games</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Brazil\"><select id=\"scope\" aria-label=\"Scope\"><option value=\"\">Brazil</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Type a municipality\" aria-label=\"Municipality name\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Paint</button></form>\n    <div id=\"msg\" role=\"status\">Loading the map…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Zoom in\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Zoom out\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"See all of Brazil\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Language\"><option value=\"pt\">PT</option><option value=\"en\" selected>EN</option><option value=\"es\">ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Open or close the list\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">of 5,570</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Share my map</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Sign in to save your progress</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Sign out</button><button class=\"lk\" id=\"c-del\">Delete account</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Painted</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">States</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Missing</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Undo</button><button class=\"btn\" id=\"reset\">Start over</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">Erase all your progress, in every state?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancel</button><button class=\"btn red\" id=\"yes\">Erase</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">Found a mistake?</button> <span id=\"saved\"></span> Simplified IBGE boundaries, population from the 2022 census. Inspired by <a href=\"https://cityquiz.io\">cityquiz.io</a>.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Sign in</h2>\n  <button id=\"l-google\" type=\"button\">Continue with Google</button>\n  <form id=\"l-form\"><label>Email<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Password<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Sign in</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Create account</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Forgot password</button><button class=\"lk\" id=\"l-close\" type=\"button\">Close</button></div>\n  <small>We only keep your sign-in data (email and, with Google, name and profile photo) and your answers in the games. You can delete your account whenever you want.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Report a mistake</h2><form id=\"e-form\"><label>What's wrong? If a name wasn't accepted, say which one.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Send</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancel</button></div><small>Only the game, the language and the last message on screen go with it. Nothing about you.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">Map complete!</h2><p id=\"f-q\"></p><p id=\"f-p\">You got them all.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Share</button><button class=\"btn\" type=\"button\" id=\"f-c\">Close</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">Delete account?</h2><p>Your account and your progress in every game will be erased. This can't be undone.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancel</button><button class=\"btn red\" id=\"d-yes\">Delete</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Share map</h2><button id=\"k-x\" aria-label=\"Close\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Card map\"></select><select id=\"k-fmt\" aria-label=\"Format\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Card preview\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Share</button><button class=\"btn\" id=\"k-down\">Download</button><button class=\"btn\" id=\"k-copy\" hidden>Copy</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="municipios";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["Thank you! Your report was sent.","Couldn't send it. Try again."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('municipios'),idioma:S('en'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("en-US"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const UF={AC:['Acre','N'],AM:['Amazonas','N'],AP:['Amapá','N'],PA:['Pará','N'],RO:['Rondônia','N'],RR:['Roraima','N'],TO:['Tocantins','N'],AL:['Alagoas','NE'],BA:['Bahia','NE'],CE:['Ceará','NE'],MA:['Maranhão','NE'],PB:['Paraíba','NE'],PE:['Pernambuco','NE'],PI:['Piauí','NE'],RN:['Rio Grande do Norte','NE'],SE:['Sergipe','NE'],DF:['Distrito Federal','CO'],GO:['Goiás','CO'],MS:['Mato Grosso do Sul','CO'],MT:['Mato Grosso','CO'],ES:['Espírito Santo','SE'],MG:['Minas Gerais','SE'],RJ:['Rio de Janeiro','SE'],SP:['São Paulo','SE'],PR:['Paraná','S'],RS:['Rio Grande do Sul','S'],SC:['Santa Catarina','S']};
// uma cor por região [matiz, saturação]; cada estado tem a sua luminosidade, diferente da dos vizinhos
const HUE={N:[146,45],NE:[41,86],CO:[13,76],SE:[266,52],S:[334,70]};
const LUM={AM:43,PA:60,RR:73,AP:41,TO:37,AC:70,RO:57,MA:50,PI:67,CE:47,RN:74,PB:60,PE:36,AL:70,SE:41,BA:54,MT:55,MS:69,GO:42,DF:76,MG:58,SP:73,RJ:44,ES:75,PR:75,SC:49,RS:63};
const tint=u=>{const[h,q]=HUE[UF[u][1]];return`hsl(${h} ${q}% ${LUM[u]}%)`};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'').replace(/dooeste/g,'doeste').replace(/daagua/g,'dagua');
const ABBR={s:'sao',sta:'santa',sto:'santo',gov:'governador',pres:'presidente',cel:'coronel',mal:'marechal',eng:'engenheiro',sen:'senador',dep:'deputado',dr:'doutor',pe:'padre',cap:'capitao',gen:'general',n:'nossa',sra:'senhora'};
const expand=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g,m=>m==='.'?' ':'').split(/\s+/).map(w=>ABBR[w]||w).join(' ');
const EXTRA={parati:'paraty',mojimirim:'mogimirim',mojidascruzes:'mogidascruzes',mojiguacu:'mogiguacu'};
let M=[],byId=new Map(),names=new Map(),states={};
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
// Monte Negro x Montenegro, Goianá x Goiana: grafia exata vale; sem acento, entram os dois
const exact=(l,q)=>{const lo=s=>s.toLowerCase().normalize('NFC').trim(),a=l.filter(m=>fold(m.n)===fold(q)),b=lo(q)!==fold(q)?a.filter(m=>lo(m.n)===lo(q)):[];return b.length?b:a.length?a:l};
const find=s=>{for(const x of [s,expand(s)]){const k=norm(x),l=names.get(k)||names.get(EXTRA[k]);if(l)return l}return null};
// "Bom Jesus PI", "Bom Jesus-PI", "Bom Jesus, Piauí", "Bom Jesus (Piauí)"...
const ENDS=Object.keys(UF).flatMap(u=>[u,UF[u][0]].map(t=>[u,new RegExp('^(.+?)[\\s,;/(\\u2010-\\u2015-]+'+fold(t).replace(/ /g,'\\s+')+'[\\s).]*$')]));
function split(q){const f=fold(q);let best=null;for(const[u,r]of ENDS){const m=f.match(r);if(m&&(!best||m[1].length<best.name.length||!find(best.name))&&(find(m[1])||!best))best={name:m[1],u}}return best}
// devolve {m: município, all: todos com o mesmo nome} ou {wrong: estado sem esse nome}
function look(q){
  const g=find(q),a=g&&scope?g.filter(m=>m.u===scope):g,l=a&&a.length?exact(a,q):null,s=split(q);
  const c=s&&find(s.name),m=c&&c.filter(x=>x.u===s.u).sort((a,b)=>b.p-a.p)[0];
  if(scope&&m&&m.u!==scope)return{out:m};
  if(l&&!m)return{m:[...l].sort((a,b)=>b.p-a.p)[0],all:l}; // com estado válido, ele manda: "Aracatu BA" não é Araçatuba
  if(scope&&!m&&(g||c))return{wrong:scope,name:exact(g||c,g?q:s.name)[0].n};
  if(!c)return null;
  return m?{m,all:scope?[m]:c}:{wrong:s.u,name:c[0].n};
}
function near(k){ // uma letra de diferença
  if(k.length<5)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const [n,l] of names)if(one(n,k)&&(!scope||l.some(m=>m.u===scope)))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='municipios-br-v1';
let scope='';
try{const u=localStorage.getItem(KEY+'-estado');if(UF[u])scope=u}catch{}
const inn=m=>!scope||m.u===scope;
let G={ids:[],epoch:0,gone:[]},has=new Set(),tab='list',sort='rec',sortUF='pct',spoil=false,store=null,synced=false,timer=0;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.ids))G={ids:s.ids,epoch:s.epoch|0,gone:s.gone||[],uid:s.uid,base:s.base}}catch{}
has=new Set(G.ids);
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}
  if(store&&synced){clearTimeout(timer);timer=setTimeout(push,3000)}
}
const saved=t=>$('saved').textContent=t;
let busy=null,off=null;
async function push(){
  clearTimeout(timer);timer=0;await busy;if(!store||!synced)return;
  busy=store.set({ids:G.ids,epoch:G.epoch}).then(()=>saved("Progress saved to your account."),()=>saved("Couldn't save to your account; your progress is in this browser."));
  await busy;
}
addEventListener('visibilitychange',()=>{if(document.hidden&&timer)push()});
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}};
const conta={
  colecao:'progresso',
  liga(uid,st){
    conta.para();store=st;saved("Loading your progress…");
    off=st.onSnapshot(s=>{
      if(store!==st||s.metadata.fromCache||s.metadata.hasPendingWrites)return;
      const d=s.exists()?s.data():null,first=!synced;let changed=false;
      if(first&&G.uid!==uid){ // primeiro login aqui: o que foi jogado sem conta entra nela; o de outra conta, não
        if(G.uid){G={ids:[],epoch:0,gone:[]};changed=true}
        G.uid=uid;G.epoch=d?d.epoch:0;G.gone=[];G.base=[];
      }
      if(d){
        const ids=d.ids.filter(i=>byId.has(i));
        if(d.epoch>G.epoch){G={ids,epoch:d.epoch,gone:[],uid,base:ids};changed=true}
        else if(d.epoch===G.epoch){ // base: o que a conta tinha da última vez; se sumiu de lá, foi removido em outro aparelho
          const la=new Set(ids),mine=new Set(G.ids),gone=new Set(G.gone),fora=new Set((G.base||[]).filter(i=>!la.has(i))),add=ids.filter(i=>!mine.has(i)&&!gone.has(i)),fica=G.ids.filter(i=>!fora.has(i));
          if(add.length||fica.length<G.ids.length){G.ids=[...add,...fica];changed=true}
          G.gone=G.gone.filter(i=>la.has(i));G.base=ids;
        }
      }
      has=new Set(G.ids);synced=true;local();
      if(changed){ui();draw()}
      if(first){if(!d||d.epoch!==G.epoch||[...d.ids].sort().join()!==[...G.ids].sort().join())push();else saved("Progress saved to your account.")}
    },()=>saved("Couldn't open your account; your progress is in this browser."));
  },
  para(){off?.();off=null;store=null;synced=false;clearTimeout(timer);timer=0;saved("Progress saved in this browser.")},
  descarrega:()=>timer?Promise.race([push(),new Promise(r=>setTimeout(r,4000))]):busy,
  solta(){conta.para();G={ids:[],epoch:0,gone:[]};has.clear();local();ui();draw()}
};
function connect(){saved("Progress saved in this browser.");import('../conta.en.js?v=784e1320').then(m=>m.iniciar(conta)).catch(()=>{})}

/* ---------- mapa ---------- */
const cv=$('map'),cx=cv.getContext('2d');
let W=0,H=0,D=1,V={k:1,x:0,y:0},land,viz,stateLines,col={},anim=null,pulses=[],queued=false;
const X=l=>(l+74)*10,Y=l=>-Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*1800/Math.PI;
function ring(p,r){r.forEach((c,i)=>i?p.lineTo(X(c[0]),Y(c[1])):p.moveTo(X(c[0]),Y(c[1])))}
function poly(g){const p=new Path2D();(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(a=>a.forEach(r=>{ring(p,r);p.closePath()}));return p}
function lines(g){const p=new Path2D();g.coordinates.forEach(r=>ring(p,r));return p}
function box(g){ // caixa e centro do maior polígono
  let best=-1,o;
  for(const a of g.type==='Polygon'?[g.coordinates]:g.coordinates){
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,s=0,sx=0,sy=0;const r=a[0];
    for(let i=0;i<r.length-1;i++){const x=X(r[i][0]),y=Y(r[i][1]),u=X(r[i+1][0]),v=Y(r[i+1][1]),c=x*v-u*y;s+=c;sx+=(x+u)*c;sy+=(y+v)*c;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    if(Math.abs(s)>best){best=Math.abs(s);o={x0,y0,x1,y1,cx:s?sx/(3*s):(x0+x1)/2,cy:s?sy/(3*s):(y0+y1)/2}}
  }
  return o;
}
function colors(){const e=document.createElement('i');document.body.append(e);for(const k of ['sea','sea2','land','viz','ink','inv','line','paint','flash','soft','glass','edge','rule']){e.style.color='var(--'+k+')';col[k]=getComputedStyle(e).color}e.remove()}
const BR={x0:0,x1:X(-34.6),y0:Y(5.4),y1:Y(-33.9)};
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),220);
  const l=[[0,Math.max(t.offsetTop+t.offsetHeight,TEC()?130:small()?196:0)]];if(!small())l.push([t.offsetLeft+t.offsetWidth,0]);
  const[k,x,y]=l.map(([x,y])=>[lim(Math.max(80,R-x-2*pad),Math.max(80,B-y-2*pad)),x,y]).sort((a,b)=>b[0]-a[0])[0];
  return{k,x:(x+R)/2-k*(b.x0+b.x1)/2,y:(y+B)/2-k*(b.y0+b.y1)/2};
}
const home=()=>target(scope?states[scope].b:BR,scope?24:14);
function fly(t){
  if(calm){V=t;draw();return}
  const a={...V},t0=performance.now();anim=n=>{const f=Math.min(1,(n-t0)/550),e=1-(1-f)**3,k=a.k*(t.k/a.k)**e,cxw=(W/2-a.x)/a.k,cyw=(H/2-a.y)/a.k,dx=(W/2-t.x)/t.k,dy=(H/2-t.y)/t.k,q=Math.abs(t.k-a.k)<1e-6?e:(1/a.k-1/k)/(1/a.k-1/t.k),wx=cxw+(dx-cxw)*q,wy=cyw+(dy-cyw)*q;V={k,x:W/2-k*wx,y:H/2-k*wy};if(f>=1){V=t;anim=null}};draw();
}
function draw(){if(!queued){queued=true;requestAnimationFrame(paint)}}
function paint(now){
  queued=false;if(!land)return;if(anim)anim(now);
  const c=cx,k=V.k,vis=b=>b.x1*k+V.x>0&&b.x0*k+V.x<W&&b.y1*k+V.y>0&&b.y0*k+V.y<H;
  c.setTransform(D,0,0,D,0,0);const G0=c.createRadialGradient(W*.75,H*.2,0,W*.75,H*.2,Math.hypot(W,H)*.8);G0.addColorStop(0,col.sea2);G0.addColorStop(1,col.sea);c.fillStyle=G0;c.fillRect(0,0,W,H);
  c.setTransform(D*k,0,0,D*k,D*V.x,D*V.y);c.lineJoin='round';
  c.fillStyle=col.viz;c.fill(viz);c.strokeStyle=col.sea;c.lineWidth=1.2/k;c.stroke(viz);
  c.fillStyle=col.land;if(scope)c.globalAlpha=.35;c.fill(land,'evenodd');c.globalAlpha=1;if(scope)c.fill(states[scope].path);
  pulses=pulses.filter(p=>now-p.t<1500);
  const P=new Map(pulses.map(p=>[p.m,Math.max(0,(now-p.t)/1500)]));
  for(const m of M)if(has.has(m.id)&&(vis(m.b)||m.far)){c.globalAlpha=inn(m)?1:.22;c.fillStyle=tint(m.u);c.fill(m.path,'evenodd');c.globalAlpha=1;const f=P.get(m);if(f!==undefined){c.globalAlpha=1-f;c.fillStyle=col.ink;c.fill(m.path,'evenodd');c.globalAlpha=1}}
  c.strokeStyle=col.line;c.lineWidth=Math.min(1,.28+k/40)/k;
  for(const u in states)if(vis(states[u].b)){c.globalAlpha=scope&&u!==scope?.2:1;c.stroke(states[u].lines)}
  c.globalAlpha=scope?.35:1;
  c.strokeStyle=col.ink;c.lineWidth=Math.min(2,.8+k/30)/k;c.stroke(stateLines);c.globalAlpha=1;if(scope){c.lineWidth=2/k;c.stroke(states[scope].path)}
  c.setTransform(D,0,0,D,0,0);
  for(const p of pulses){const f=Math.max(0,(now-p.t)/1500);c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineWidth=3;c.beginPath();c.arc(p.m.b.cx*k+V.x,p.m.b.cy*k+V.y,8+44*(1-(1-f)**2),0,7);c.stroke();c.globalAlpha=1}
  if(anim||pulses.length)draw();
}
function size(){
  if(scope&&!states[scope])return void(W=0);
  const o=W&&{x:(W/2-V.x)/V.k,y:(H/2-V.y)/V.k,fit:V.k/home().k};
  W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;
  if(!o||o.fit<1.02)V=home();else{V.x=W/2-V.k*o.x;V.y=H/2-V.k*o.y}
  draw();
}
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.7,Math.min(400,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
const go=m=>{const b=m.b,p=Math.max(1.5*Math.max(b.x1-b.x0,b.y1-b.y0),5);fly(target({x0:b.cx-p,x1:b.cx+p,y0:b.cy-p,y1:b.cy+p},14));pulses.push({m,t:performance.now()+300})};
function at(x,y){const u=(x-V.x)/V.k,v=(y-V.y)/V.k;cx.setTransform(1,0,0,1,0,0);return M.find(m=>inn(m)&&u>=m.b.x0&&u<=m.b.x1&&v>=m.b.y0&&v<=m.b.y1&&cx.isPointInPath(m.path,u,v,'evenodd'))}
const hab=n=>n>=1e6?(n/1e6).toLocaleString("en-US",{maximumFractionDigits:1})+"M people":n>=1e4?fmt(Math.round(n/1e3)*1e3)+' people':fmt(n)+' people';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  const f=has.has(m.id);t.innerHTML=f?`<b>${esc(m.n)}, ${m.u}</b>${hab(m.p)}`:`<b>Not found yet</b>${UF[m.u][0]}, ${hab(m.p)}`;t.hidden=false;
  t.style.left=Math.max(6,Math.min(W-t.offsetWidth-6,x+14))+'px';t.style.top=(y+t.offsetHeight+20>H?y-t.offsetHeight-10:y+16)+'px';
}
const pts=new Map();let moved=0,gap=0;
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,xy(e));moved=pts.size>1?99:0;gap=0;anim=null});
cv.addEventListener('pointermove',e=>{
  const p=xy(e),o=pts.get(e.pointerId);
  if(!o){if(e.pointerType==='mouse')tip(...p);return}
  if(pts.size===1){moved+=Math.hypot(p[0]-o[0],p[1]-o[1]);V.x+=p[0]-o[0];V.y+=p[1]-o[1];if(moved>5)$('tip').hidden=true;draw()}
  pts.set(e.pointerId,p);
  if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(d/gap,(a[0]+b[0])/2,(a[1]+b[1])/2);gap=d}
});
const up=e=>{if(pts.delete(e.pointerId)&&moved<6&&e.type==='pointerup')tip(...xy(e));gap=0};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerleave',()=>{if(!pts.size)$('tip').hidden=true});
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:e.deltaMode?.05:.0016)),...xy(e))},{passive:false});
$('zin').onclick=()=>zoom(1.7);$('zout').onclick=()=>zoom(1/1.7);$('zfit').onclick=()=>fly(home());

/* ---------- painel ---------- */
const puxa=v=>{const a=document.querySelector('aside');a.classList.toggle('aberto',v);a.scrollTop=0;$('puxa').setAttribute('aria-expanded',a.classList.contains('aberto'))};
$('puxa').onclick=()=>puxa();$('body').addEventListener('click',e=>{if(e.target.closest('[data-go]'))puxa(false)});

const row=(id,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${tint(UF[id]?id:byId.get(id).u)}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=(a,b)=>b.p-a.p;
let totP=1,totK=1;
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(inn),pool=M.filter(inn),totP=pool.reduce((s,m)=>s+m.p,1),totK=pool.reduce((s,m)=>s+m.k,1),P=got.reduce((s,m)=>s+m.p,0),K=got.reduce((s,m)=>s+m.k,0),pc=(a,b)=>(100*a/b).toLocaleString("en-US",{maximumFractionDigits:a/b<.1?2:1})+'%';
  $('cnt').textContent=fmt(got.length);$('tot').textContent="of "+fmt(pool.length)+(scope?" in "+scope:'');
  $('pct').innerHTML=`<b>${pc(P,totP)}</b> of the population, <b>${pc(K,totK)}</b> of the territory`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=`<p class="note">${scope?UF[scope][0]+" is blank. Which one do you know there?":"Your map is blank. Start with a Brazilian city you know."}</p>`+"<p class=\"note\">Accents and hyphens are optional. If the name repeats, the most populous municipality counts; for the others, add the state, by its abbreviation or name.</p>";
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"en"));
      h='<div class="bar">'+[['rec',"Recent"],['pop',"Population"],['az',"A to Z"]].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,esc(m.n)+', '+m.u,hab(m.p))).join('');
    }
  }else if(tab==='uf'){
    const n={};all.forEach(m=>n[m.u]=(n[m.u]||0)+1);
    const pct=(a,b)=>(n[b]||0)/states[b].n-(n[a]||0)/states[a].n,qtd=(a,b)=>(n[b]||0)-(n[a]||0);
    h='<div class="bar">'+[['pct','%'],['qtd',"Number"],['az',"A to Z"]].map(([k,t])=>`<button class="btn ${sortUF===k?'on':''}" data-sortuf="${k}">${t}</button>`).join('')+'</div>'+Object.keys(UF).sort((a,b)=>(sortUF==='pct'?pct(a,b)||qtd(a,b):sortUF==='qtd'?qtd(a,b)||pct(a,b):0)||UF[a][0].localeCompare(UF[b][0],"en")).map(u=>row(u,n[u]===states[u].n,UF[u][0],`${n[u]||0} of ${states[u].n}`,`<u><s style="width:${100*(n[u]||0)/states[u].n}%"></s></u>`)).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by).slice(0,40);
    h=l.length?`<p class="note">The largest ones still missing, with the first letter.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Hide names":"Show names"}</button></div>`+l.map(m=>row(m.id,0,(spoil?esc(m.n):esc(m.n[0])+'…')+', '+m.u,hab(m.p))).join(''):"<p class=\"note\">None missing. You completed the map.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}else if(b.dataset.sortuf){sortUF=b.dataset.sortuf;ui();$('body').scrollTop=0}
  else if(UF[b.dataset.go])setScope(b.dataset.go);else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(`${m.n}, ${m.u}`);tell(m)}}
};

const pick=$('scope');
pick.insertAdjacentHTML('beforeend',Object.keys(UF).sort((a,b)=>UF[a][0].localeCompare(UF[b][0],"en")).map(u=>`<option value="${u}">${UF[u][0]}</option>`).join(''));
const hint=()=>{pick.value=scope;$('sc').dataset.s=scope||"Brazil";$('guess').placeholder=scope?"Municipality in "+scope:"Type a municipality"};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-estado',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u&&tab==='uf')tab='list';
  ui();fly(home());say(u?`Only ${UF[u][0]}: ${fmt(states[u].n)} ${states[u].n>1?"municipalities":"municipality"}.`:"All of Brazil.");
}
pick.onchange=()=>{setScope(pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
let known={},turn=new Map();
const CAP={AC:'Rio Branco',AL:'Maceió',AM:'Manaus',AP:'Macapá',BA:'Salvador',CE:'Fortaleza',DF:'Brasília',ES:'Vitória',GO:'Goiânia',MA:'São Luís',MG:'Belo Horizonte',MS:'Campo Grande',MT:'Cuiabá',PA:'Belém',PB:'João Pessoa',PE:'Recife',PI:'Teresina',PR:'Curitiba',RJ:'Rio de Janeiro',RN:'Natal',RO:'Porto Velho',RR:'Boa Vista',RS:'Porto Alegre',SC:'Florianópolis',SE:'Aracaju',SP:'São Paulo',TO:'Palmas'};
const LANDS=[['Portugal',92200],["Ireland",70300],["the Netherlands",41900],["Belgium",30700],["the state of Alagoas",27800],["the state of Sergipe",21900]];
// população de países e territórios (Wikipédia, 2026)
const NATIONS=[["Luxembourg",690959],['Suriname',616500],["the Maldives",515132],['Belize',418982],["the Bahamas",398165],["Iceland",396500],['Vanuatu',321409],["French Polynesia",279500],['Barbados',261692],['Samoa',205557],['Curaçao',158006],["Seychelles",123565],['Aruba',110625],["Grenada",109021],['Tonga',100179],['Andorra',90105],["the Cayman Islands",88833],['Dominica',65431],["Bermuda",64055],["Greenland",56945],["the Faroe Islands",55726],["the Marshall Islands",42418],['Liechtenstein',41228],["Monaco",38857],['Gibraltar',38196],['San Marino',34167],['Palau',16733],['Nauru',11680],['Tuvalu',10643],["the Falkland Islands",3662],["Vatican City",882]];
// área de cidades famosas, em km²
const CITIES=[['Manhattan',59],['Paris',105],["Lisbon",100],["Berlin",891],["Madrid",604],["New York",780],["London",1572]];
// estádios por estado, capacidade aproximada
const ARENAS={AC:[['a Arena da Floresta',20000]],AL:[['o Rei Pelé',17100]],AM:[['a Arena da Amazônia',42900]],AP:[['o Zerão',13700]],BA:[['a Fonte Nova',50000],['o Barradão',35000]],CE:[['a Arena Castelão',58000]],ES:[['o Kleber Andrade',21000]],MA:[['o Castelão',40000]],MG:[['a Arena MRV',44900]],MS:[['o Morenão',29700]],MT:[['a Arena Pantanal',42800]],PA:[['o Mangueirão',53600],['a Curuzu',16200]],PB:[['o Almeidão',19000]],PE:[['o Arruda',60000],['a Ilha do Retiro',33000]],PI:[['o Albertão',44200]],PR:[['a Arena da Baixada',42300],['o Couto Pereira',40500]],RJ:[['o Nilton Santos',45000],['São Januário',24500]],RN:[['a Arena das Dunas',32000]],RS:[['a Arena do Grêmio',55500],['o Beira-Rio',50000]],SC:[['o Heriberto Hülse',19900],['o Orlando Scarpelli',19500]],SE:[['o Batistão',15600]],SP:[['o Morumbi',66000],['a Neo Química Arena',47000]]};
const about=n=>fmt(n>=1e4?Math.round(n/1e3):n)+(n>=1e4?' mil':'');
function arena(m){
  const l=ARENAS[m.u];if(!l)return;
  const[n0,c]=l.reduce((a,b)=>Math.abs(Math.log(m.p/b[1]))<Math.abs(Math.log(m.p/a[1]))?b:a),r=m.p/c,n=(/^[ao] /.test(n0)?'the ':'')+n0.replace(/^[ao] /,'')+(/Arena/.test(n0)?'':' stadium');
  if(r>12||r<.15)return;
  if(r>=1.6)return`Its residents would fill ${n} ${Math.floor(r)===1?'one and a half times':Math.floor(r)===2?'twice':fmt(Math.floor(r))+' times'}.`;
  if(r>=1.02)return`Its residents would fill ${n}, with some left outside.`;
  if(r>=.85)return`The whole city would almost fill ${n}, which holds about ${fmt(Math.round(c/1e3)*1e3)} people.`;
  const w=r>=.7?'three quarters':r>=.58?'just over half':r>=.41?'about half':r>=.29?'about a third':r>=.22?'about a quarter':'only '+Math.max(1,Math.round(r*100))+'%';
  return`With all its residents in ${n}, ${w} of the seats would be taken.`;
}
function ship(m){
  if(m.p<=3300)return"All residents would fit on the Titanic, which carried about 3,300 people, crew included.";
  if(m.p<=7600)return"All residents would fit on the Icon of the Seas, the world's largest cruise ship, which carries up to 7,600 passengers.";
  const n=Math.ceil(m.p/7600);if(n<=12)return`A cruise for all its residents would take ${n} ships the size of the Icon of the Seas, the largest in the world.`;
}
function plane(m){
  const n=Math.ceil(m.p/853);
  if(n===1)return"All residents would fit in a single Airbus A380, the world's largest passenger plane.";
  if(n<=60)return`Flying everyone out would take ${n} full flights of the Airbus A380, the world's largest passenger plane.`;
}
function nation(m){
  const t=NATIONS.map(x=>[x[0],m.p/x[1]]),c=t.reduce((a,b)=>Math.abs(Math.log(b[1]))<Math.abs(Math.log(a[1]))?b:a);
  if(Math.abs(c[1]-1)<.05)return`It has almost the same population as ${c[0]}.`;
  if(m.p<3000)return m.p<882*1.5?undefined:`It has ${(m.p/882).toLocaleString("en-US",{maximumFractionDigits:0})} times the population of Vatican City.`;
  const lo=t.filter(x=>x[1]>1).sort((a,b)=>a[1]-b[1])[0];if(lo&&lo[1]<1.7)return`It has more residents than ${lo[0]}.`;
}
function city(m){
  const l=CITIES.filter(c=>m.k/c[1]>=.9&&m.k/c[1]<=20);if(!l.length)return;
  const[n,a]=l[m.id%l.length],r=m.k/a;
  return r<1.15?`It is almost the same size as ${n} by area.`:r<1.75?`By area, it is larger than ${n}.`:`Its territory would fit ${Math.floor(r)===1?'almost 2':Math.floor(r)} cities the size of ${n}.`.replace('cities the size of Manhattan','islands the size of Manhattan');
}
const geo=m=>[m.b.cx/10-74,(2*Math.atan(Math.exp(-m.b.cy*Math.PI/1800))-Math.PI/2)*180/Math.PI];
function km(a,b){const[x,y]=geo(a),[u,v]=geo(b),r=Math.PI/180,h=Math.sin((v-y)*r/2)**2+Math.cos(y*r)*Math.cos(v*r)*Math.sin((u-x)*r/2)**2;return 12742*Math.asin(Math.sqrt(h))}
let caps,byP;
function prepFacts(T){ // posições calculadas uma vez, com os dados do Censo e do mapa
  topojson.neighbors(T).forEach((l,i)=>M[i].nb=l.map(j=>M[j]));
  byP=[...M].sort(by);byP.forEach((m,i)=>m.rp=i+1);
  [...M].sort((a,b)=>b.k-a.k).forEach((m,i)=>m.rk=i+1);
  for(const u in UF){const l=byP.filter(m=>m.u===u);l.forEach((m,i)=>m.sp=i+1);[...l].sort((a,b)=>b.k-a.k).forEach((m,i)=>m.sk=i+1);
    if(l.length>10)for(const[d,k,g]of[['northernmost','y0',-1],['southernmost','y1',1],['westernmost','x0',-1],['easternmost','x1',1]]){const o=[...l].filter(m=>!m.far).sort((a,b)=>g*(b.b[k]-a.b[k]));if(Math.abs(o[0].b[k]-o[1].b[k])>.6&&!l.some(m=>m.far&&g*(m.b[k]-o[0].b[k])>-.6))o[0].dir=d}}
  caps=Object.keys(CAP).map(u=>M.find(m=>m.u===u&&m.n===CAP[u]));
}
const ord=(n,t)=>n===1?`the ${t}`:`the ${n}${n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th'} ${t}`;
function facts(m){
  const o=[],U=UF[m.u][0],S=states[m.u].n,N=M.length,den=m.p/m.k,k=norm(m.n),out=[...new Set(m.nb.map(x=>x.u))].filter(u=>u!==m.u);
  if(known[m.id])o.push(...known[m.id]);
  if(m.rp<=20)o.push(`It is ${ord(m.rp,"most populous municipality")} in Brazil.`);
  if(N-m.rp<20)o.push(`It is ${ord(N-m.rp+1,"least populous municipality")} in Brazil: ${fmt(m.p)} residents in the 2022 census.`);
  if(m.rk<=20)o.push(`It is ${ord(m.rk,"largest municipality")} in Brazil by area.`);
  if(N-m.rk<10)o.push("It is one of Brazil's ten smallest municipalities by area.");
  const L=LANDS.find(l=>m.k>l[1]*1.05);if(L)o.push(`By area, it is larger than ${L[0]}.`);
  if(S>10){
    if(m.sp===2||m.sp===3)o.push(`It is ${ord(m.sp,"most populous municipality")} in the state.`);
    if(m.sp===S)o.push(`It is the least populous municipality in the state, with ${fmt(m.p)} residents.`);
    if(m.sk===1)o.push("It is the largest municipality in the state by area.");
    if(m.dir)o.push(`It is the ${m.dir} municipality in the state.`);
  }
  if(k.length>4&&k===[...k].reverse().join(''))o.push("The name is a palindrome: it reads the same backward.");
  if(k.length<=3)o.push(`It has one of the country's shortest names, with ${k.length} letters.`);
  if(m.n.length>=28)o.push(`It has one of the country's longest names, with ${m.n.replace(/[^\p{L}]/gu,'').length} letters.`);
  if(m.nb.length===1)o.push("It borders a single municipality.");
  if(m.nb.length>=14)o.push(`It borders ${m.nb.length} municipalities, far more than average.`);
  const more=[];
  const own=caps.find(c=>c.u===m.u),d=km(m,own),n1=caps.filter(c=>c.u!==m.u).map(c=>[km(m,c),c]).sort((a,b)=>a[0]-b[0])[0];
  if(own!==m&&n1[0]<d*.85)more.push(`The closest capital, in a straight line, is another state's (${n1[1].u}).`);
  if(den>3000)o.push(`It is among the country's most crowded: ${fmt(Math.round(den))} people per km².`);
  if(den<1)o.push(`It has less than one person per km²: ${den.toLocaleString("en-US",{maximumFractionDigits:2})}.`);
  if(out.length>1)more.push(`It borders ${out.length} other states: ${out.map(u=>UF[u][0]).join(' and ')}.`.replace(/ and (?=.* and )/g,', '));
  else if(out.length)more.push(`It borders another state: ${UF[out[0]][0]}.`);
  const h=names.get(k).filter(x=>x.n===m.n).length;if(h>1)more.push(`Brazil has ${h} municipalities with that name.`);
  for(const f of [nation,arena,ship,plane,city]){const x=f(m);if(x)more.push(x)}
  const i=(m.id/10|0)%Math.max(1,more.length),fim=[]; // cada município começa por um tipo diferente
  if(own!==m&&d>30)fim.push(`It is about ${fmt(Math.round(d/10)*10)} km from the state capital, in a straight line.`);
  fim.push(`It has ${den<10?den.toLocaleString("en-US",{maximumFractionDigits:1}):fmt(Math.round(den))} ${den<2?'person':'people'} per km².`);
  return[...o,...more.slice(i),...more.slice(0,i),...fim];
}
function tell(m){
  const l=facts(m),i=turn.get(m.id)||0;turn.set(m.id,i+1);
  const e=$('fact'),a=document.createElement('a');a.href='https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(m.n+' '+UF[m.u][0]);a.target='_blank';a.rel='noopener';a.textContent="Wikipedia";
  e.replaceChildren(l[i%l.length]+' ',a);e.hidden=false;
}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  const k=norm(q);if(!k)return false;
  const hit=look(q);$('fact').hidden=true;
  if(!hit){const s=split(q);say(k==='boaesperancadonorte'?"Right, but that municipality in MT dates from 2025 and isn't on this map yet.":near(s?norm(s.name):k)?`Almost! Check the spelling of “${q}”.`:`“${q}” isn't a municipality${scope?" in this state":''}.`,k!=='boaesperancadonorte');return k==='boaesperancadonorte'}
  if(hit.out){say(`${hit.out.n} is in another state. You're playing only ${UF[scope][0]}.`,true);return false}
  if(hit.wrong){say(scope?`${hit.name} doesn't count: you're playing only ${UF[scope][0]}.`:`There is no ${hit.name} in this state: ${UF[hit.wrong][0]}.`,true);return false}
  tell(hit.m);
  const m=hit.m,left=hit.all.filter(x=>x!==m&&!has.has(x.id)).length;
  const more=left?left>1?` There are ${left} more with that name: add the state.`:" There is one more with that name: add the state.":'';
  pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n}, ${m.u} is already on the map.${more}`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();say(`${m.n}, ${m.u}${more&&'.'+more}`)}
  draw();return true;
}
$('form').onsubmit=e=>{e.preventDefault();if(!M.length)return;const i=$('guess');if(guess(i.value.trim()))i.value='';else i.select();i.focus({preventScroll:true})};
// remover um acerto pela lista
const rotulo=m=>m.n+', '+m.u;
function comX(h){return h.replace(/<button class="row" data-go="(\d+)"[^]*?<\/button>/g,(t,i)=>`<div class="item">${t}<button class="tira" data-tira="${i}" title="Remove" aria-label="Remove ${esc(rotulo(byId.get(+i)))}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div>`)}
function tira(i){
  const m=byId.get(i),n=[...$('body').querySelectorAll('.tira')].findIndex(b=>+b.dataset.tira===i),t=rotulo(m);
  if(!has.has(i))return;
  G.ids=G.ids.filter(x=>x!==i);has.delete(i);G.gone.push(i);pulses=pulses.filter(p=>p.m!==m);$('fact').hidden=true;
  save();ui();draw();say(`${t} was removed from the map.`);
  const l=$('body').querySelectorAll('.tira');l[Math.min(n,l.length-1)]?.focus({preventScroll:true});
}
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();ui();draw();say(`${byId.get(i).n}, ${byId.get(i).u} was undone.`)};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();ask(false);say("Blank map again.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop';
let shot=null,shotUrl='',shotN=0,saver=null;
async function makeCard(u,hgt){
  await Promise.all(['700 80px "Barlow Condensed"','600 40px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f,'ãç0').catch(()=>{})));
  const w=1080,q=70,e=document.createElement('canvas'),c=e.getContext('2d');e.width=w;e.height=hgt;
  const pool=M.filter(m=>!u||m.u===u),got=pool.filter(m=>has.has(m.id)),sum=(l,k)=>l.reduce((t,m)=>t+m[k],0);
  const pc=k=>{const x=sum(got,k)/sum(pool,k);return(100*x).toLocaleString("en-US",{maximumFractionDigits:got.length===pool.length?0:x<.1?2:1})+'%'},part=k=>sum(got,k)/sum(pool,k);
  const cond=(z,b=700)=>`${b} ${z}px "Barlow Condensed","Arial Narrow",sans-serif`,body=(z,b=500)=>`${b} ${z}px Barlow,system-ui,sans-serif`;
  const say=(t,x,y,f,k='ink',al='left')=>{c.font=f;c.fillStyle=col[k];c.textAlign=al;c.fillText(t,x,y);return c.measureText(t).width};
  // fundo
  const g=c.createRadialGradient(w*.8,hgt*.15,0,w*.8,hgt*.15,hgt);g.addColorStop(0,col.sea2);g.addColorStop(1,col.sea);c.fillStyle=g;c.fillRect(0,0,w,hgt);
  const story=hgt>1500,top=story?230:112;
  c.textBaseline='alphabetic';
  say("Municipalities of Brazil",q,top,body(34,600),'soft');
  const name=u?UF[u][0]:"Brazil";let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say("of "+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say(pool.length>1?"municipalities":"municipality",q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u?states[u].b:BR,k=Math.min((w-2*q)/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.rect(q-20,y0-12,w-2*q+40,y1-y0+24);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.fillStyle=col.land;c.fill(u?states[u].path:land,'evenodd');
  for(const m of got){c.fillStyle=tint(m.u);c.fill(m.path,'evenodd')}
  c.strokeStyle=col.line;c.lineWidth=(u?1.1:.45)/k;for(const x in states)if(!u||x===u)c.stroke(states[x].lines);
  c.strokeStyle=col.ink;c.lineWidth=(u?3:1.6)/k;c.stroke(u?states[u].path:stateLines);
  c.restore();
  // números em vidro
  const bw=(w-2*q-24)/2;
  [['p',"of the population"],['k',"of the territory"]].forEach(([key,t],i)=>{
    const x=q+i*(bw+24);c.beginPath();c.roundRect(x,sy,bw,172,28);c.fillStyle=col.glass;c.fill();c.strokeStyle=col.edge;c.lineWidth=2;c.stroke();
    say(pc(key),x+30,sy+76,cond(80));say(t,x+30,sy+116,body(30,600),'soft');
    c.beginPath();c.roundRect(x+30,sy+136,bw-60,18,9);c.fillStyle=col.rule;c.fill();
    const v=part(key);if(v>0){c.save();c.clip();c.fillStyle=u?tint(u):col.ink;c.fillRect(x+30,sy+136,Math.max(6,(bw-60)*v),18);c.restore()}
  });
  say(LINK,w/2,by+22,body(31,600),'soft','center');
  return new Promise((ok,no)=>e.toBlob(x=>x?ok(x):no(Error('imagem')),'image/png'));
}
const kSay=t=>$('k-msg').textContent=t,kName=()=>`municipios-${($('k-uf').value||'brasil').toLowerCase()}.png`;
const kFile=()=>new File([shot],kName(),{type:'image/png'});
async function preview(){
  const n=++shotN;kSay('');shot=null;
  try{const b=await makeCard($('k-uf').value,+$('k-fmt').value);if(n!==shotN)return;shot=b}catch{kSay("Couldn't create the image.");return}
  URL.revokeObjectURL(shotUrl);$('k-img').src=shotUrl=URL.createObjectURL(shot);
  let can=false;try{can=!!navigator.canShare?.({files:[kFile()]})}catch{}
  $('k-send').hidden=!can;$('k-copy').hidden=!(window.ClipboardItem&&navigator.clipboard?.write);
}
$('share').onclick=()=>{if(!M.length)return;$('k-uf').innerHTML=pick.innerHTML;$('k-uf').value=scope;$('card').showModal();preview()};
$('k-uf').onchange=$('k-fmt').onchange=preview;
$('k-x').onclick=()=>$('card').close();
$('card').onclick=e=>{if(e.target===$('card')){const r=$('card').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card').close()}};
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Municipalities of Brazil",text:"How many municipalities can you name? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("Couldn't share from here. Use Download.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Image saved.")}catch{kSay("The image wasn't saved.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Image downloaded.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Image copied. Just paste it.")}catch{kSay("The browser didn't allow copying. Use Download.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('municipios.json?v=3');if(!r.ok)throw 0;
  const rd=r.body.getReader(),ch=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;say(`Loading the map… ${(n/1e6).toLocaleString("en-US",{maximumFractionDigits:1})} MB`)}
  const t=JSON.parse(await new Blob(ch).text()),o=t.objects.m;
  await document.fonts.load('600 15px "Barlow Condensed"').catch(()=>{});
  cx.font='600 15px "Barlow Condensed","Arial Narrow",sans-serif';
  const T=o.geometries.filter(g=>g.type);
  M=T.map(g=>{const f=topojson.feature(t,g),p=g.properties;return{id:+g.id,n:p.n,u:p.u,p:p.p,k:p.k,a:p.a||[],path:poly(f.geometry),b:box(f.geometry),far:f.geometry.type==='MultiPolygon',w:cx.measureText(p.n).width}});
  for(const m of M){byId.set(m.id,m);totP+=m.p;totK+=m.k;for(const s of [m.n,...m.a]){const k=norm(s),l=names.get(k)||[];if(!l.includes(m))l.push(m);names.set(k,l)}}
  for(const u in UF){const gs=T.filter(g=>g.properties.u===u),l=M.filter(m=>m.u===u),b={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const m of l){if(m.n==='Fernando de Noronha')continue;b.x0=Math.min(b.x0,m.b.x0);b.y0=Math.min(b.y0,m.b.y0);b.x1=Math.max(b.x1,m.b.x1);b.y1=Math.max(b.y1,m.b.y1)}states[u]={n:l.length,b,path:poly(topojson.merge(t,gs)),lines:lines(topojson.mesh(t,{type:'GeometryCollection',geometries:gs},(a,c)=>a!==c))}}
  stateLines=lines(topojson.mesh(t,{type:'GeometryCollection',geometries:T},(a,c)=>a===c||a.properties.u!==c.properties.u));
  viz=poly({type:'MultiPolygon',coordinates:topojson.feature(t,t.objects.viz).features.flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates)});
  land=poly(topojson.merge(t,T));
  prepFacts(T);fetch('curiosidades.en.json?v=a4e95442').then(r=>r.json()).then(j=>known=j).catch(()=>{});
  G.ids=G.ids.filter(i=>byId.has(i));has=new Set(G.ids);
  say(G.ids.length?"Welcome back. What's the next one?":"What's the first one?");ui();size();draw();connect();
  if(matchMedia('(hover:hover)').matches)$('guess').focus({preventScroll:true});
}
const ro=new ResizeObserver(size);ro.observe(cv);colors();
const re=()=>{colors();draw()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',re);
const mo=new MutationObserver(re);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
load().catch(()=>say("Couldn't load the map. Reload the page.",true));
{const q=i=>document.getElementById(i),tudo=()=>{const l=M.filter(m=>inn(m));return l.length>0&&l.every(m=>has.has(m.id))},cheio=()=>M.length>0&&M.every(m=>has.has(m.id)),TT=["Best time","Your time","New record!","The previous one was"];let antes=false,inteiro=false,t0=0,z=0,n=0,visto=false,feito=0,velho=0;
const recs=()=>{try{const l=JSON.parse(localStorage.getItem('tempos'));return l&&l.t?l:{t:{}}}catch{return{t:{}}}};
const tempo=d=>{const h=Math.floor(d/36e3),m=Math.floor(d/600)%60;return(h?h+' h ':'')+(h||m?m+' min ':'')+(d%600/10).toLocaleString('en-US',{minimumFractionDigits:1})+' s'};
const mostra=()=>{const v=recs().t['municipios'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['municipios']||0;if(!velho||feito<velho){l.t['municipios']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
