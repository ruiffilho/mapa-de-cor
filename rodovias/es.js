document.documentElement.lang='es';document.title="Carreteras de Brasil";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Mapa de Brasil\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Carreteras de Brasil</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Juegos</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Brasil\"><select id=\"scope\" aria-label=\"Alcance\"><option value=\"\">Brasil</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Escribe el número de la BR\" aria-label=\"Escribe el número de la BR\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Pintar</button></form>\n    <div id=\"msg\" role=\"status\">Cargando el mapa…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Acercar\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Alejar\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"Ver el mapa entero\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Idioma\"><option value=\"pt\">PT</option><option value=\"en\">EN</option><option value=\"es\" selected>ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Abrir o cerrar la lista\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">de 161 carreteras</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Compartir mi mapa</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Entrar para guardar en la cuenta</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Salir</button><button class=\"lk\" id=\"c-del\">Eliminar cuenta</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Pintados</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Grupos</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Faltan</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Deshacer</button><button class=\"btn\" id=\"reset\">Reiniciar</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">¿Borrar todo tu progreso, en todos los mapas de este juego?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancelar</button><button class=\"btn red\" id=\"yes\">Borrar</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">¿Encontraste un error?</button> <span id=\"saved\"></span> Carreteras: DNIT, SNV de abril de 2026. Estados: IBGE. Inspirado en <a href=\"https://cityquiz.io\">cityquiz.io</a>.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Entrar</h2>\n  <button id=\"l-google\" type=\"button\">Continuar con Google</button>\n  <form id=\"l-form\"><label>Correo electrónico<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Contraseña<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Entrar</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Crear cuenta</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Olvidé la contraseña</button><button class=\"lk\" id=\"l-close\" type=\"button\">Cerrar</button></div>\n  <small>Guardamos solo los datos de tu inicio de sesión (correo y, con Google, nombre y foto de perfil) y tus aciertos en los juegos. Puedes eliminar la cuenta cuando quieras.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Avisar de un error</h2><form id=\"e-form\"><label>¿Qué está mal? Si es un nombre que no se aceptó, escribe cuál.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Enviar</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancelar</button></div><small>Solo se envían el juego, el idioma y el último mensaje de la pantalla. Nada sobre ti.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">¡Mapa completo!</h2><p id=\"f-q\"></p><p id=\"f-p\">Acertaste todo.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Compartir</button><button class=\"btn\" type=\"button\" id=\"f-c\">Cerrar</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">¿Eliminar cuenta?</h2><p>Tu cuenta y tu progreso en todos los juegos se borrarán. No se puede deshacer.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancelar</button><button class=\"btn red\" id=\"d-yes\">Eliminar</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Compartir mapa</h2><button id=\"k-x\" aria-label=\"Cerrar\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Mapa de la tarjeta\"></select><select id=\"k-fmt\" aria-label=\"Formato\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Vista previa de la tarjeta\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Compartir</button><button class=\"btn\" id=\"k-down\">Descargar</button><button class=\"btn\" id=\"k-copy\" hidden>Copiar</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="rodovias";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["¡Gracias! El aviso se envió.","No pude enviarlo. Inténtalo de nuevo."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('rodovias'),idioma:S('es'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"365433":[0,"Va de Mâncio Lima, AC, a Cordeirópolis, SP.","MT, RO, AC, GO, SP y MG","4.243 km construidos y 79 solo en el plan"],"1569666":[0,"Va de Carazinho, RS, a Quaraí, RS.",0,"470 km construidos y 60 solo en el plan"],"6928147":[0,"Va de Nhandeara, SP, a Matão, SP.",0,"218 km"],"14822228":[0,"Va de Congonhas, MG, a Ubatuba, SP.","MG y SP","509 km construidos y 73 solo en el plan"],"18891107":[0,"Va de Campos Novos, SC, a Itapiranga, SC.",0,"308 km construidos y 36 solo en el plan"],"20062616":[0,"Va de Osório, RS, a Uruguaiana, RS.",0,"726 km"],"30775733":[0,"Va de Paranaguá, PR, a Foz do Iguaçu, PR.",0,"734 km"],"36127205":[0,"Va de Lambari, MG, a Pouso Alto, MG.",0,"79 km"],"37036318":[0,"Va de São Gabriel, RS, a Rio Grande, RS.",0,"306 km construidos y 85 solo en el plan"],"38495631":[0,"Va de Goiânia, GO, a Pará de Minas, MG.","MG y GO","760 km construidos y 37 solo en el plan"],"46201288":[0,"Va de Itaquiraí, MS, a Ponta Grossa, PR.","PR y MS","571 km construidos y 8 solo en el plan"],"47356211":[0,"Va de Nova Serrana, MG, a Angra dos Reis, RJ.","MG y RJ","446 km construidos y 80 solo en el plan"],"62742288":[0,"Va de Caravelas, BA, a Teófilo Otoni, MG.","MG y BA","303 km"],"86417814":[0,"Va de Belo Horizonte, MG, a São João da Barra, RJ.","MG y RJ","437 km construidos y 40 solo en el plan"],"86960441":[0,"Va de Brasília, DF, a Bela Vista, MS.","MS, GO y DF","1.367 km"],"88770044":[0,"Va de Ituiutaba, MG, a São João Batista do Glória, MG.",0,"302 km construidos y 189 solo en el plan"],"89711879":[0,"Va de Canoinhas, SC, a Blumenau, SC.",0,"210 km"],"95239633":[0,"Va de Itumbiara, GO, a Paranaíba, MS.","GO y MS","335 km"],"96427306":[0,"Va de Campo Alegre de Goiás, GO, a Morrinhos, GO.",0,"174 km construidos y 1 solo en el plan"],"105743738":[0,"Va de Montenegro, RS, a São Borja, RS.",0,"535 km"],"109841668":[0,"Va de Mucuri, BA, a Pedro Canário, ES.",0,"42 km construidos y 36 solo en el plan"],"111310328":[0,"Va de Oiapoque, AP, a Laranjal do Jari, AP.",0,"790 km construidos y 312 solo en el plan"],"117732106":[0,"Va de Rio Verde, GO, a Araxá, MG.","MG y GO","510 km construidos y 2 solo en el plan"],"125450139":[0,"Va de Limeira, SP, a Barracão, PR.","PR y SP","733 km construidos y 231 solo en el plan"],"138798541":[0,"Va de Limoeiro do Ajuru, PA, a Novo Repartimento, PA.",0,"333 km"],"139953462":[0,"Está en Rorainópolis, RR.",0,"46 km construidos y 79 solo en el plan"],"166439824":[0,"Va de Macapá, AP, a São Gabriel da Cachoeira, AM.","RR, AP, PA y AM","812 km construidos y 1.655 solo en el plan"],"166822852":[0,"Va de São Luís, MA, a Belo Horizonte, MG.","MG, PI, MA y BA","2.510 km construidos y 5 solo en el plan"],"168497979":[0,"Va de Porangatu, GO, a Anápolis, GO.",0,"345 km construidos y 94 solo en el plan"],"169440192":[0,"Va de Piripiri, PI, a Vitória da Conquista, BA.","BA, PI y PE","1.367 km construidos y 175 solo en el plan"],"175079422":[0,"Va de Brasília, DF, a Marituba, PA.","TO, PA, MA, GO y DF","1.817 km construidos y 222 solo en el plan"],"191157528":[0,"Va de Porto Seguro, BA, a Itamaraju, BA.",0,"14 km"],"195386726":[0,"Va de Natal, RN, a Wanderlândia, TO.","MA, RN, CE, PI y TO","1.571 km construidos y 192 solo en el plan"],"195892681":[0,"Va de Areia Branca, RN, a São Sebastião do Passé, BA.","BA, PE, PB, RN y AL","1.010 km construidos y 58 solo en el plan"],"196558237":[0,"Va de Aracaju, SE, a São Félix do Xingu, PA.","BA, PI, TO, SE, PE y PA","1.392 km construidos y 914 solo en el plan"],"209882438":[0,"Va de Marechal Deodoro, AL, a Posse, GO.","BA, SE, AL y GO","1.081 km construidos y 431 solo en el plan"],"214473087":[0,"Va de Caucaia, CE, a Marabá, PA.","MA, CE, PA y PI","1.526 km construidos y 292 solo en el plan"],"217893335":[0,"Va de Tiradentes do Sul, RS, a Palmeira das Missões, RS.",0,"142 km"],"224843554":[0,"Va de Ribeira do Pombal, BA, a Tucano, BA.",0,"36 km"],"225753049":[0,"Va de Acaraú, CE, a Crateús, CE.",0,"328 km"],"244197158":[0,"Va de Chorozinho, CE, a Montes Claros, MG.","BA, CE, PE y MG","1.638 km construidos y 279 solo en el plan"],"254288340":[0,"Va de São Bentinho, PB, a Flores, PE.","PB y PE","198 km"],"255476015":[0,"Va de Vilhena, RO, a Pimenteiras do Oeste, RO.",0,"161 km"],"257320261":[0,"Va de São Gabriel da Cachoeira, AM, a Cruzeiro do Sul, AC.","AM y AC","307 km construidos y 1.443 solo en el plan"],"282503810":[0,"Va de Poços de Caldas, MG, a Angra dos Reis, RJ.","MG, SP y RJ","393 km"],"290239607":[0,"Va de Ariquemes, RO, a Buritis, RO.",0,"116 km construidos y 180 solo en el plan"],"291427468":[0,"Va de Cantá, RR, a Caracaraí, RR.",0,"213 km"],"310371417":[0,"Está en Aparecida, SP.",0,"6 km"],"319824506":[0,"Va de Piripiri, PI, a Icó, CE.","CE y PI","353 km construidos y 157 solo en el plan"],"341562928":[0,"Va de João Neiva, ES, a Felixlândia, MG.","MG y ES","697 km"],"362396679":[0,"Va de Mineiros, GO, a Corumbá, MS.","MS y GO","374 km construidos y 282 solo en el plan"],"366192702":[0,"Va de Recife, PE, a Parnamirim, PE.",0,"559 km"],"366731409":[0,"Va de Macau, RN, a Maceió, AL.","PB, PE, RN y AL","592 km construidos y 79 solo en el plan"],"367523990":[0,"Va de Santa Bárbara d'Oeste, SP, a Cananéia, SP.",0,"298 km construidos y 35 solo en el plan"],"371290222":[0,"Va de Porto Velho, RO, a Guajará-Mirim, RO.",0,"130 km"],"372445333":[0,"Va de Aparecida do Taboado, MS, a Rubinéia, SP.",0,"18 km"],"374166532":[0,"Va de Boca do Acre, AM, a Assis Brasil, AC.","AC y AM","511 km construidos y 424 solo en el plan"],"375338239":[0,"Va de Beberibe, CE, a Natal, RN.","RN y CE","418 km"],"405344473":[0,"Va de São Francisco do Sul, SC, a Barracão, PR.","PR y SC","636 km"],"406548514":[0,"Va de Pelotas, RS, a Uruguaiana, RS.",0,"470 km construidos y 63 solo en el plan"],"416196852":[0,"Va de Leopoldina, MG, a Porto Murtinho, MS.","MS, MG y SP","1.653 km construidos y 282 solo en el plan"],"420266691":[0,"Va de Santa Cruz Cabrália, BA, a Gouveia, MG.","MG y BA","812 km"],"421438008":[0,"Va de Presidente Venceslau, SP, a São Paulo, SP.",0,"504 km construidos y 96 solo en el plan"],"425780905":[0,"Va de Uberlândia, MG, a Planura, MG.",0,"141 km construidos y 25 solo en el plan"],"435755541":[0,"Va de Cachoeiro de Itapemirim, ES, a Barra Mansa, RJ.","RJ, ES y MG","402 km construidos y 27 solo en el plan"],"444620290":[0,"Va de Ilhéus, BA, a Cuiabá, MT.","MG, GO, MT, BA y DF","1.911 km construidos y 576 solo en el plan"],"445791993":[0,"Va de Jaguaripe, BA, a Sorriso, MT.","BA, MT y TO","2.148 km construidos y 250 solo en el plan"],"446330454":[0,"Va de Pacaraima, RR, a Cáceres, MT.","MT, AM, RR y RO","2.365 km construidos y 803 solo en el plan"],"447114833":[0,"Va de Campina Grande, PB, a Jaboatão dos Guararapes, PE.","PE y PB","117 km construidos y 56 solo en el plan"],"456003679":[0,"Va de Dourados, MS, a Ponta Porã, MS.",0,"112 km"],"456945828":[0,"Va de Navegantes, SC, a São Jerônimo, RS.","RS y SC","721 km"],"458249422":[0,"Va de Carinhanha, BA, a Linhares, ES.","MG, ES y BA","725 km construidos y 236 solo en el plan"],"464372919":[0,"Va de Brasília, DF, a Cocalinho, MT.","GO y DF","427 km construidos y 245 solo en el plan"],"466200690":[0,"Va de Colatina, ES, a Itaperuna, RJ.","ES y RJ","208 km construidos y 132 solo en el plan"],"467388553":[0,"Va de Uberlândia, MG, a Paranaíba, MS.","MG y MS","360 km"],"473290872":[0,"Va de Brasília, DF, a Cáceres, MT.","MT, GO y DF","1.324 km construidos y 6 solo en el plan"],"474207302":[0,"Va de Marechal Cândido Rondon, PR, a Cascavel, PR.",0,"117 km"],"475116733":[0,"Va de Aimorés, MG, a Caratinga, MG.",0,"160 km"],"480537707":[0,"Va de Vitorino, PR, a Erechim, RS.","SC, RS y PR","259 km"],"481692816":[0,"Va de Itaboraí, RJ, a Itaguaí, RJ.",0,"124 km"],"501600948":[0,"Va de Oriximiná, PA, a Tenente Portela, RS.","PA, MT, MS, PR, SC y RS","3.708 km construidos y 763 solo en el plan"],"504177328":[0,"Va de Bocaiúva, MG, a Governador Valadares, MG.",0,"297 km construidos y 137 solo en el plan"],"509675226":[0,"Está en Fernando de Noronha, PE.",0,"7 km construidos y 7 solo en el plan"],"530005061":[0,"Va de Presidente Médici, RO, a Costa Marques, RO.",0,"339 km"],"531309634":[0,"Va de Marabá, PA, a Redenção, PA.",0,"344 km"],"532235449":[0,"Va de Patos de Minas, MG, a Bragança Paulista, SP.","MG y SP","581 km construidos y 77 solo en el plan"],"535394516":[0,"Va de Ananindeua, PA, a Alcântara, MA.","PA y MA","480 km construidos y 155 solo en el plan"],"545277450":[0,"Va de Capelinha, MG, a Arraial do Cabo, RJ.","MG y RJ","697 km construidos y 297 solo en el plan"],"555374847":[0,"Va de Altamira, PA, a Sant'Ana do Livramento, RS.","MT, RS, GO, PR, MS, PA, SP y SC","3.193 km construidos y 767 solo en el plan"],"556155128":[0,"Va de Arcoverde, PE, a Maceió, AL.","PE y AL","249 km construidos y 13 solo en el plan"],"557064195":[0,"Va de Mossoró, RN, a Tabuleiro do Norte, CE.","CE y RN","80 km"],"557984829":[0,"Va de Brasília, DF, a Caucaia, CE.","BA, CE, PI, GO y DF","1.524 km construidos y 406 solo en el plan"],"558523538":[0,"Va de Ananindeua, PA, a Maceió, AL.","MA, PI, PE, AL y PA","1.973 km construidos y 70 solo en el plan"],"583971068":[0,"Va de Fortaleza, CE, a Jaguarão, RS.","BA, MG, RS, SP, CE, RJ, SC, PR, PE y PB","4.481 km construidos y 21 solo en el plan"],"585156608":[0,"Va de Januária, MG, a Brasília, DF.","MG, GO y DF","470 km"],"594064910":[0,"Va de Pocinhos, PB, a Monteiro, PB.",0,"146 km"],"595252981":[0,"Va de Normandia, RR, a Boa Vista, RR.",0,"185 km construidos y 15 solo en el plan"],"604336663":[0,"Va de Novo Lino, AL, a São José da Laje, AL.",0,"49 km"],"605491948":[0,"Va de Mossoró, RN, a Marizópolis, PB.","RN y PB","247 km"],"610883197":[0,"Va de Balsas, MA, a Salvador, BA.","PI, BA y MA","1.163 km construidos y 107 solo en el plan"],"628675791":[0,"Va de Itamaraju, BA, a Prado, BA.",0,"52 km"],"632362014":[0,"Va de Touros, RN, a Rio Grande, RS.","BA, RJ, SP, SC, ES, RS, AL, PE, SE, RN y PB","4.359 km construidos y 219 solo en el plan"],"642483425":[0,"Va de Pojuca, BA, a Jaguaquara, BA.",0,"355 km construidos y 1 solo en el plan"],"643425306":[0,"Va de Pacaraima, RR, a Normandia, RR.",0,"180 km"],"668047892":[0,"Va de Conselheiro Pena, MG, a Ipatinga, MG.",0,"118 km construidos y 34 solo en el plan"],"675538006":[0,"Va de Araranguá, SC, a São Borja, RS.","RS y SC","730 km"],"680529107":[0,"Va de Belém do São Francisco, PE, a Juazeiro, BA.",0,"197 km"],"681860219":[0,"Va de Vitória, ES, a Corumbá, MS.","MG, MS, SP y ES","2.166 km construidos y 131 solo en el plan"],"682366164":[0,"Va de Itumbiara, GO, a Lins, SP.","MG, SP y GO","432 km construidos y 86 solo en el plan"],"688525862":[0,"Está en Brasília, DF.",0,"37 km"],"724091066":[0,"Va de Guarda-Mor, MG, a Resende, RJ.","MG y RJ","676 km construidos y 188 solo en el plan"],"725935312":[0,"Va de Apucarana, PR, a União da Vitória, PR.",0,"268 km construidos y 169 solo en el plan"],"727090219":[0,"Va de Lages, SC, a Tubarão, SC.",0,"199 km"],"732126461":[0,"Va de Cruz Alta, RS, a Novo Cabrais, RS.",0,"169 km"],"733035526":[0,"Va de Campos dos Goytacazes, RJ, a Vassouras, RJ.",0,"390 km"],"740892873":[0,"Va de Patrocínio, MG, a Perdizes, MG.",0,"97 km"],"742080562":[0,"Va de Soledade, RS, a Chuí, RS.",0,"680 km"],"743924824":[0,"Va de Luís Correia, PI, a Bertolínia, PI.",0,"738 km"],"751737060":[0,"Va de Resende, RJ, a Itatiaia, RJ.","RJ y MG","27 km construidos y 20 solo en el plan"],"752678943":[0,"Va de Pirapora, MG, a Corinto, MG.",0,"136 km"],"771996410":[0,"Va de Brasília, DF, a Santos, SP.","SP, GO, MG y DF","1.023 km construidos y 1 solo en el plan"],"778556991":[0,"Está en Corumbá, MS.",0,"24 km construidos y 46 solo en el plan"],"779466436":[0,"Va de Vila Velha, ES, a Cariacica, ES.",0,"16 km"],"787237496":[0,"Va de São Mateus, ES, a São Paulo, SP.","MG, ES y SP","1.186 km"],"788408963":[0,"Va de Porto Xavier, RS, a Rio Grande, RS.",0,"446 km construidos y 223 solo en el plan"],"805520284":[0,"Va de Torres, RS, a Venâncio Aires, RS.",0,"261 km construidos y 48 solo en el plan"],"806429543":[0,"Está en Juiz de Fora, MG.",0,"6 km construidos y 4 solo en el plan"],"812607478":[0,"Va de Patos, PB, a Santa Inês, PB.",0,"194 km construidos y 67 solo en el plan"],"814276571":[0,"Va de São Miguel do Oeste, SC, a Porto Alegre, RS.","RS y SC","510 km construidos y 22 solo en el plan"],"834628922":[0,"Va de São Paulo, SP, a Guaíra, PR.","PR y SP","516 km construidos y 404 solo en el plan"],"838170883":[0,"Va de Manaus, AM, a Porto Velho, RO.","AM y RO","886 km"],"843953514":[0,"Va de Seropédica, RJ, a Rio de Janeiro, RJ.",0,"32 km"],"845141393":[0,"Va de Apiaí, SP, a União da Vitória, PR.","PR y SP","400 km"],"850005319":[0,"Va de Conselheiro Lafaiete, MG, a Itapemirim, ES.","MG y ES","324 km construidos y 93 solo en el plan"],"850947516":[0,"Va de São Sebastião do Paraíso, MG, a Três Corações, MG.",0,"255 km"],"884633478":[0,"Va de Rio Verde de Mato Grosso, MS, a Jardim, MS.",0,"387 km"],"891318643":[0,"Va de Santa Vitória, MG, a Iturama, MG.",0,"28 km construidos y 81 solo en el plan"],"892473736":[0,"Va de Frederico Westphalen, RS, a Barra do Quaraí, RS.",0,"502 km construidos y 155 solo en el plan"],"902285662":[0,"Va de Itajaí, SC, a Imbuia, SC.",0,"126 km construidos y 41 solo en el plan"],"903195045":[0,"Va de Petrópolis, RJ, a Teresópolis, RJ.",0,"34 km"],"908554741":[0,"Va de Florianópolis, SC, a Paraíso, SC.",0,"681 km"],"918604248":[0,"Va de Muriaé, MG, a São José do Rio Preto, SP.","MG y SP","790 km construidos y 128 solo en el plan"],"919110007":[0,"Va de Marabá, PA, a Aceguá, RS.","TO, GO, RS, PR, SP, MG, PA y SC","3.528 km construidos y 62 solo en el plan"],"922919919":[0,"Va de Montes Claros, MG, a Santa Vitória, MG.",0,"868 km"],"923845396":[0,"Va de Dourados, MS, a Garuva, SC.","PR, MS y SC","870 km construidos y 40 solo en el plan"],"924355515":[0,"Va de Brasília, DF, a Rio de Janeiro, RJ.","MG, GO, RJ y DF","1.136 km construidos y 3 solo en el plan"],"929990533":[0,"Va de Silvânia, GO, a Vianópolis, GO.",0,"72 km construidos y 112 solo en el plan"],"942608706":[0,"Va de Currais Novos, RN, a Pombal, PB.","RN y PB","203 km"],"943550905":[0,"Va de Poço Dantas, PB, a Uiraúna, PB.",0,"19 km construidos y 53 solo en el plan"],"945364348":[0,"Va de Brasília, DF, a Maraú, BA.","BA, GO y DF","1.220 km construidos y 4 solo en el plan"],"975151909":[0,"Va de Balsas, MA, a Ubaitaba, BA.","BA, PI y MA","887 km construidos y 605 solo en el plan"],"980649807":[0,"Va de Bacabeira, MA, a Umirim, CE.","CE, MA y PI","523 km construidos y 182 solo en el plan"],"1004390674":[0,"Va de Cabedelo, PB, a Lábrea, AM.","PA, AM, MA, PB, PI, CE y TO","4.203 km construidos y 787 solo en el plan"],"1006369089":[0,"Está en Foz do Iguaçu, PR.",0,"31 km"],"1013179790":[0,"Está en Santos Dumont, MG.",0,"18 km"],"1024205741":[0,"Va de Ilhéus, BA, a Vitória da Conquista, BA.",0,"107 km construidos y 108 solo en el plan"],"1025393494":[0,"Va de Macau, RN, a Natal, RN.",0,"176 km"],"1052045252":[0,"Va de Oliveira, MG, a Cascavel, PR.","PR, SP y MG","1.054 km construidos y 170 solo en el plan"],"1053469525":[0,"Va de Sapucaia do Sul, RS, a Porto Alegre, RS.",0,"22 km"],"1061344603":[0,"Va de Caruaru, PE, a Paulo Afonso, BA.","PE, AL y BA","304 km construidos y 252 solo en el plan"],"1062253984":[0,"Va de Barreiras, BA, a Caetité, BA.",0,"426 km"]};
const trad=(l,k='i')=>{for(const m of l){const t=TR[m[k]];if(!t)continue;if(t[0]){m.al=[m.n,...m.al||[]];m.n=t[0]}if(t[1])m.f=t[1];if(t[2])m.e=t[2];if(t[3])m.g=t[3]}};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("es-AR"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MODO="rodovias",CFG={"todo":"Brasil","stat":[["n","de las carreteras"],["k","de la extensión"]],"ordem":"Extensión","falta":"de la más larga a la más corta","borda":0,"pin":0,"pergunta":0,"ufs":1,"mundo":0,"topo":0,"zmax":300,"esc":10000.0};
const UF={__proto__:null,"R":"Radiales","L":"Longitudinales","T":"Transversales","D":"Diagonales","G":"De enlace","AC":"Acre","AL":"Alagoas","AP":"Amapá","AM":"Amazonas","BA":"Bahia","CE":"Ceará","DF":"Distrito Federal","ES":"Espírito Santo","GO":"Goiás","MA":"Maranhão","MT":"Mato Grosso","MS":"Mato Grosso do Sul","MG":"Minas Gerais","PA":"Pará","PB":"Paraíba","PR":"Paraná","PE":"Pernambuco","PI":"Piauí","RN":"Rio Grande do Norte","RS":"Rio Grande do Sul","RJ":"Rio de Janeiro","RO":"Rondônia","RR":"Roraima","SC":"Santa Catarina","SP":"São Paulo","SE":"Sergipe","TO":"Tocantins"},ORD=["R","L","T","D","G","AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RN","RS","RJ","RO","RR","SC","SP","SE","TO"]; // recortes do seletor
const HE={"R":[41,86],"L":[205,72],"T":[13,76],"D":[146,45],"G":[300,42],"AC":[220,4],"AL":[220,4],"AP":[220,4],"AM":[220,4],"BA":[220,4],"CE":[220,4],"DF":[220,4],"ES":[220,4],"GO":[220,4],"MA":[220,4],"MT":[220,4],"MS":[220,4],"MG":[220,4],"PA":[220,4],"PB":[220,4],"PR":[220,4],"PE":[220,4],"PI":[220,4],"RJ":[220,4],"RN":[220,4],"RS":[220,4],"RO":[220,4],"RR":[220,4],"SC":[220,4],"SP":[220,4],"SE":[220,4],"TO":[220,4]};
const cor=m=>m.v||(m.v=`hsl(${m.h[0]} ${m.h[1]}% ${m.h[2]}%)`);
const tint=c=>HE[c][1]<9?col.ink:`hsl(${HE[c][0]} ${HE[c][1]}% 56%)`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const ABBR={s:'sao',sta:'santa',st:'saint'};
const words=s=>fold(s).replace(/&/g,' e ').replace(/['’ʻ.]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').filter(Boolean).map(w=>ABBR[w]||w);
const norm=s=>words(s).join('');
// sem o artigo ou a palavra genérica da frente
const limpa=s=>s.replace(/^\s*(o|a|os|as|the)\s+(?=\S{2})/i,'').replace(/^\s*(br|rodovia|estrada|via|highway|road|ruta|carretera)\s+(d[aeo]s?\s+|of\s+)?(?=\S)/i,'');
let AV={},M=[],P=[],PC=new Map(),byId=new Map(),names=new Map(),outros=new Map();
function find(q){const f=limpa(q);for(const s of [q,f]){const l=names.get(norm(s));if(l){const d=l.filter(m=>inn(m));return d.length?d:l}}return null}
function parte(q){const W=words(limpa(q));return W.join('').length<3?0:M.filter(m=>inn(m)&&m.w.some(t=>t.some((_,i)=>W.every((x,j)=>x===t[i+j])))).length}
function comeco(q){const W=words(limpa(q));return W.join('').length<3?[]:M.filter(m=>inn(m)&&m.w.some(t=>t.length>W.length&&W.every((x,i)=>x===t[i])))}
function near(q){ // uma letra de diferença
  const k=norm(limpa(q));if(k.length<4)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const [n,l] of names)if(n.length>3&&one(n,k)&&l.some(inn))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='rodovias-v1';
let scope='';
try{const u=localStorage.getItem(KEY+'-area');if(UF[u])scope=u}catch{}
if(!CFG.todo&&!scope)scope=ORD[0];
const inn=(m,s=scope)=>!s||m.s.includes(s);
const inP=(p,s=scope)=>p.R.length&&(!s||p.R.some(m=>inn(m,s)));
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
  busy=store.set({ids:G.ids,epoch:G.epoch}).then(()=>saved("Progreso guardado en tu cuenta."),()=>saved("No pude guardar en tu cuenta; el progreso está en este navegador."));
  await busy;
}
addEventListener('visibilitychange',()=>{if(document.hidden&&timer)push()});
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}};
const conta={
  colecao:'jogos/rodovias/pessoas',
  liga(uid,st){
    conta.para();store=st;saved("Buscando tu progreso…");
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
      if(first){if(!d||d.epoch!==G.epoch||[...d.ids].sort().join()!==[...G.ids].sort().join())push();else saved("Progreso guardado en tu cuenta.")}
    },()=>saved("No pude abrir tu cuenta; el progreso está en este navegador."));
  },
  para(){off?.();off=null;store=null;synced=false;clearTimeout(timer);timer=0;saved("Progreso guardado en este navegador.")},
  descarrega:()=>timer?Promise.race([push(),new Promise(r=>setTimeout(r,4000))]):busy,
  solta(){conta.para();G={ids:[],epoch:0,gone:[]};has.clear();local();ui();draw()}
};
function connect(){saved("Progreso guardado en este navegador.");import('../conta.es.js?v=2bf568e2').then(m=>m.iniciar(conta)).catch(()=>{})}

/* ---------- mapa ---------- */
const cv=$('map'),cx=cv.getContext('2d');
let W=0,H=0,D=1,V={k:1,x:0,y:0},land=false,CAM=[],globo,BR={x0:0,x1:1,y0:0,y1:1},CX={},col={},anim=null,pulses=[],queued=false;
// projeção Equal Earth centrada em 11° L: mantém as áreas em proporção
const X=x=>x/CFG.esc,Y=y=>-y/CFG.esc;
function proj(lo,la){const R=637.1007,t=Math.asin(Math.sqrt(3)/2*Math.sin(la*Math.PI/180)),a=t*t,b=a*a*a,l=((lo-11+540)%360-180)*Math.PI/180;return[R*2*Math.sqrt(3)*l*Math.cos(t)/(3*(9*.003796*a*b+7*.000893*b-3*.081106*a+1.340264)),-R*t*(.003796*a*b+.000893*b-.081106*a+1.340264)]}
function ring(p,r){r.forEach((c,i)=>i?p.lineTo(X(c[0]),Y(c[1])):p.moveTo(X(c[0]),Y(c[1])))}
function poly(g){const p=new Path2D();(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(a=>a.forEach(r=>{ring(p,r);p.closePath()}));return p}
function lines(g){const p=new Path2D();(g.type==='LineString'?[g.coordinates]:g.coordinates).forEach(r=>ring(p,r));return p}
function box(g){ // caixa e centro do maior polígono
  let best=-1,o;
  for(const a of g.type==='Polygon'?[g.coordinates]:g.coordinates){
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,s=0,sx=0,sy=0;const r=a[0],ox=X(r[0][0]),oy=Y(r[0][1]);
    for(let i=0;i<r.length-1;i++){const x=X(r[i][0])-ox,y=Y(r[i][1])-oy,u=X(r[i+1][0])-ox,v=Y(r[i+1][1])-oy,c=x*v-u*y;s+=c;sx+=(x+u)*c;sy+=(y+v)*c;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    if(Math.abs(s)>best){best=Math.abs(s);o={x0:x0+ox,y0:y0+oy,x1:x1+ox,y1:y1+oy,cx:ox+(s?sx/(3*s):(x0+x1)/2),cy:oy+(s?sy/(3*s):(y0+y1)/2)}}
  }
  return o;
}
function colors(){const e=document.createElement('i');document.body.append(e);for(const k of ['sea','sea2','land','viz','ink','inv','line','paint','flash','soft','glass','edge','rule']){e.style.color='var(--'+k+')';col[k]=getComputedStyle(e).color}e.remove()}
const junta=l=>{const b={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const q of l){b.x0=Math.min(b.x0,q.x0);b.y0=Math.min(b.y0,q.y0);b.x1=Math.max(b.x1,q.x1);b.y1=Math.max(b.y1,q.y1)}return b};
const caixa=c=>CX[c]||BR;
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),CFG.zmax*.4);
  const l=[[0,Math.max(t.offsetTop+t.offsetHeight,TEC()?130:small()?196:0)]];if(!small())l.push([t.offsetLeft+t.offsetWidth,0]);
  const[k,x,y]=l.map(([x,y])=>[lim(Math.max(80,R-x-2*pad),Math.max(80,B-y-2*pad)),x,y]).sort((a,b)=>b[0]-a[0])[0];
  return{k,x:(x+R)/2-k*(b.x0+b.x1)/2,y:(y+B)/2-k*(b.y0+b.y1)/2};
}
const home=()=>target(scope?caixa(scope):BR,14);
function fly(t){
  if(calm){V=t;draw();return}
  const a={...V},t0=performance.now();anim=n=>{const f=Math.min(1,(n-t0)/550),e=1-(1-f)**3,k=a.k*(t.k/a.k)**e,cxw=(W/2-a.x)/a.k,cyw=(H/2-a.y)/a.k,dx=(W/2-t.x)/t.k,dy=(H/2-t.y)/t.k,q=Math.abs(t.k-a.k)<1e-6?e:(1/a.k-1/k)/(1/a.k-1/t.k),wx=cxw+(dx-cxw)*q,wy=cyw+(dy-cyw)*q;V={k,x:W/2-k*wx,y:H/2-k*wy};if(f>=1){V=t;anim=null}};draw();
}
function draw(){if(!queued){queued=true;requestAnimationFrame(paint)}}
// cada lugar tem um tipo: área, linha (rio), ponto (universidade); as áreas pequenas demais viram ponto
const certas=(p,s=scope)=>p.R.filter(m=>has.has(m.id)&&(s===null||inn(m,s)));
const pinta=(p,k)=>p.t==='o'||p.t!=='l'&&Math.max(p.b.x1-p.b.x0,p.b.y1-p.b.y0)*k<(p.t==='p'?13:k<.2?3.5:7);
const raio=k=>Math.max(k<.2?1.4:2.2,Math.min(6,1.7+k*1.5)),raioO=k=>Math.max(3.4,Math.min(7.5,2.6+k*1.4));
const TIPO={R:'Radial',L:'Longitudinal',T:'Transversal',D:'Diagonal',G:"De enlace"};
const leque=(p,k)=>{if(p.t!=='o'||p.R[0].t<2)return[0,0];const a=p.R[0].o/p.R[0].t*2*Math.PI-1.57,r=raioO(k)*(p.R[0].t>4?1.7:p.R[0].t>2?1.35:1.1)/k;return[Math.cos(a)*r,Math.sin(a)*r]}; // várias na mesma cidade
const some=(p,s)=>!!(p.s&&s&&p.s!==s); // camada de outra época
function mapa(c,k,s,vis,f=1){
  const P1=P.filter(p=>!some(p,s)&&vis(p)),fio=f*Math.min(1.4,.45+k/5)/k;
  c.lineJoin=c.lineCap='round';c.globalAlpha=1;
  for(const x of CAM){if(some(x,s))continue;
    if(x.t==='viz'){c.globalAlpha=.55;c.fillStyle=col.viz;c.fill(x.p,'evenodd')}
    if(x.t==='neutro'){c.globalAlpha=CFG.borda?.45:.55;c.fillStyle=col.land;c.fill(x.p,'evenodd')}
    if(x.t==='base'){c.globalAlpha=1;c.fillStyle=col.land;c.fill(x.p,'evenodd')}
  }
  const fora=p=>s&&!p.s&&!inP(p,s);
  for(const p of P1){if(p.t==='l'||p.t==='o'||p.t==='p')continue;
    const l=certas(p,s);c.globalAlpha=fora(p)?.3:1;
    if(p.t==='g'&&!l.length){if(fora(p))continue;c.globalAlpha=.8;c.fillStyle=col.viz;c.fill(p.path,'evenodd');c.globalAlpha=.7;c.strokeStyle=col.line;c.lineWidth=.7*fio;c.stroke(p.path);continue}
    if(p.t==='d'&&!l.length){if(fora(p))continue;c.globalAlpha=.7;c.fillStyle=col.viz;c.fill(p.path,'evenodd');c.globalAlpha=1;c.strokeStyle=col.line;c.lineWidth=.8*fio;c.stroke(p.path);continue}
    c.fillStyle=l.length?cor(l[0]):col.land;c.fill(p.path,'evenodd');
  }
  if(CFG.topo)for(const x of CAM)if(x.t==='base'){c.globalAlpha=.8;c.strokeStyle=col.line;c.lineWidth=fio*.8;c.stroke(x.p)}
  for(const x of CAM){if(some(x,s)||x.t!=='malha'&&x.t!=='estados')continue;c.globalAlpha=x.t==='estados'&&CFG.borda?.9:s&&!x.s?.6:1;c.strokeStyle=x.t==='estados'?col.flash:col.line;c.lineWidth=fio*(x.t==='estados'?(CFG.borda?1.5:1):1);c.stroke(x.p)}
  for(const t of [0,1])for(const p of P1){if(p.t!=='l')continue;const l=certas(p,s);if(!!l.length!==!!t||!t&&fora(p))continue;c.globalAlpha=fora(p)?.3:t?1:.8;c.setLineDash(p.pl?[5*f/k,4*f/k]:[]);c.lineCap=p.pl?'butt':'round';c.strokeStyle=t?cor(l[0]):col.flash;c.lineWidth=f*(t?Math.max(1.6,Math.min(5,1.6+k*1.1)):Math.max(.7,Math.min(2,.7+k*.4)))/k;c.stroke(p.path)}c.setLineDash([]);
  for(const p of P1)if(p.t==='p'&&!pinta(p,k/f)){const l=certas(p,s);if(!l.length&&fora(p))continue;c.globalAlpha=fora(p)?.3:1;if(l.length){c.fillStyle=cor(l[0]);c.fill(p.path,'evenodd');c.strokeStyle='#fff'}else c.strokeStyle=col.flash;c.lineWidth=1.1*f/k;c.stroke(p.path)}
  c.globalAlpha=1;
  for(const t of [0,1])for(const p of P1){
    if(!pinta(p,k/f))continue;const l=certas(p,s);if(!!l.length!==!!t||!t&&fora(p))continue;
    const r=f*(p.t==='o'?raioO(k/f):p.t==='p'?raioO(k/f)*.85:raio(k/f))/k,[dx,dy]=leque(p,k/f),x=p.b.cx+dx,y=p.b.cy+dy;
    c.globalAlpha=fora(p)?.25:1;c.beginPath();c.arc(x,y,t?r:r*.8,0,7);c.fillStyle=t?cor(l[0]):col.land;c.fill();c.strokeStyle=t?(p.t==='a'?col.sea:'#fff'):p.t==='a'?col.line:col.flash;c.lineWidth=(t&&p.t!=='a'?1.4:1)*f/k;c.stroke();
  }
  if(CFG.pin)for(const p of P1){const l=certas(p,s);if(!l.length||p.x||k/f<.55)continue;const d=l[0].d;c.globalAlpha=fora(p)?.25:1;c.beginPath();c.arc(X(d[0]),Y(d[1]),Math.min(3.4,1+k/f)*f/k,0,7);c.fillStyle='#111';c.fill();c.strokeStyle='#fff';c.lineWidth=1.2*f/k;c.stroke()}
  c.globalAlpha=1;
}
let alvo=null;
function paint(now){
  queued=false;if(!land)return;if(anim)anim(now);
  const c=cx,k=V.k,vis=p=>{const b=p.q;return b.x1*k+V.x>-19&&b.x0*k+V.x<W+19&&b.y1*k+V.y>-19&&b.y0*k+V.y<H+19};
  c.setTransform(D,0,0,D,0,0);const G0=c.createRadialGradient(W*.75,H*.2,0,W*.75,H*.2,Math.hypot(W,H)*.8);G0.addColorStop(0,col.sea2);G0.addColorStop(1,col.sea);c.fillStyle=G0;c.fillRect(0,0,W,H);
  c.setTransform(D*k,0,0,D*k,D*V.x,D*V.y);
  if(globo){c.globalAlpha=.45;c.fillStyle=col.viz;c.fill(globo);c.globalAlpha=1}
  mapa(c,k,scope,vis);
  if(alvo){const e=calm?.75:.62+.25*Math.sin(now/330);for(const p of alvo.l){c.globalAlpha=e;c.fillStyle=col.ink;c.fill(p.path,'evenodd');c.globalAlpha=1;c.strokeStyle=col.ink;c.lineWidth=2.5/k;c.stroke(p.path)}}
  pulses=pulses.filter(p=>now-p.t<1500);
  for(const u of pulses){const f=Math.max(0,(now-u.t)/1500);c.globalAlpha=1-f;c.fillStyle=c.strokeStyle=col.ink;for(const p of u.m.l)if(!some(p,scope)&&p.path&&vis(p))if(p.t==='l'){c.lineWidth=6/k;c.stroke(p.path)}else c.fill(p.path,'evenodd')}
  c.globalAlpha=1;c.setTransform(D,0,0,D,0,0);
  for(const u of pulses){const f=Math.max(0,(now-u.t)/1500);c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineWidth=2.5;for(const p of u.m.l){if(some(p,scope)||p.t==='l')continue;const[dx,dy]=leque(p,k);c.beginPath();c.arc((p.b.cx+dx)*k+V.x,(p.b.cy+dy)*k+V.y,8+44*(1-(1-f)**2),0,7);c.stroke();if(!p.x)break}}
  c.globalAlpha=1;
  if(anim||pulses.length||alvo&&!calm&&!document.hidden)draw();
}
function size(){
  if(!M.length)return void(W=0);
  const o=W&&{x:(W/2-V.x)/V.k,y:(H/2-V.y)/V.k,fit:V.k/home().k};
  W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;
  if(!o||o.fit<1.02)V=home();else{V.x=W/2-V.k*o.x;V.y=H/2-V.k*o.y}
  draw();
}
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.7,Math.min(CFG.zmax,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
const go=m=>{const b=junta(m.l.filter(p=>!p.x).map(p=>p.b)),q=Math.max(CFG.mundo?30:12,(b.x1-b.x0)*.25,(b.y1-b.y0)*.25);fly(target({x0:b.x0-q,x1:b.x1+q,y0:b.y0-q,y1:b.y1+q},14));pulses.push({m,t:performance.now()+300})};
function at(x,y){ // pontos primeiro, depois rios, depois a menor área
  const k=V.k,u=(x-V.x)/k,v=(y-V.y)/k,ok=p=>!some(p,scope)&&inP(p),dentro=p=>u>=p.q.x0-4/k&&u<=p.q.x1+4/k&&v>=p.q.y0-4/k&&v<=p.q.y1+4/k;let best=null,bd=1e9;
  for(const p of P)if(ok(p)&&pinta(p,k)){const[dx,dy]=leque(p,k),e=Math.hypot(u-p.b.cx-dx,v-p.b.cy-dy);if(e<bd&&e<((p.t==='a'?raio(k):raioO(k))+4)/k){bd=e;best=p}}
  if(best)return best;cx.setTransform(1,0,0,1,0,0);cx.lineWidth=11/k;
  const ln=P.filter(p=>p.t==='l'&&ok(p)&&dentro(p)&&cx.isPointInStroke(p.path,u,v));if(ln.length){const e=[...new Set(ln.map(p=>p.R[0]))],d=e.filter(m=>has.has(m.id));best=ln.find(p=>p.R[0]===(d[0]||e[0]));best.mais=[d,e.length-d.length];return best}
  const l=P.filter(p=>p.t!=='l'&&p.path&&ok(p)&&dentro(p)&&cx.isPointInPath(p.path,u,v,'evenodd'));
  return l.sort((a,b)=>(b.t==='p')-(a.t==='p')||(a.q.x1-a.q.x0)*(a.q.y1-a.q.y0)-(b.q.x1-b.q.x0)*(b.q.y1-b.q.y0))[0];
}
const km=k=>k<100&&!Number.isInteger(k)?k.toLocaleString("es-AR",{maximumFractionDigits:1}):k<1e6?fmt(Math.round(k)):(k/1e6).toLocaleString("es-AR",{maximumFractionDigits:1})+" M";
const hab=n=>n>=1e6?(n/1e6).toLocaleString("es-AR",{maximumFractionDigits:1})+" M hab.":n>=1e4?fmt(Math.round(n/1e3))+' mil hab.':fmt(n)+' hab.';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  const a=m.R[0],[D,N]=m.mais||[[],0];t.innerHTML=D.length>1||D.length&&N?D.slice(0,4).map(x=>`<b>${esc(x.n)}</b>${esc(x.g)}`).join('<br>')+(N?`<br>+ ${N} por descubrir`:''):has.has(a.id)?`<b>${esc(a.n)}</b>${esc(a.g)+'<br>'+esc(a.e)}`:`<b>Falta descubrir</b>${TIPO[a.s[0]]+'<br>'+esc(a.e)}`;
  t.hidden=false;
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
const ART='las',UM="carretera",UNS="carreteras",NOTA=["Tu mapa está en blanco. Empieza por la BR que pasa más cerca de ti.","Son las 161 BR con algún tramo construido. También cuentan los tramos en que la BR usa una carretera estatal.","Vale el número o el nombre. El color muestra el tipo, y lo punteado solo existe en el plan."];
const puxa=v=>{const a=document.querySelector('aside');a.classList.toggle('aberto',v);a.scrollTop=0;$('puxa').setAttribute('aria-expanded',a.classList.contains('aberto'))};
$('puxa').onclick=()=>puxa();$('body').addEventListener('click',e=>{if(e.target.closest('[data-go]'))puxa(false)});

const row=(id,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${UF[id]&&!byId.has(+id)?tint(id):cor(byId.get(+id))}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=(a,b)=>b.k-a.k||a.n.localeCompare(b.n),lado=m=>m.s.slice(1,4).join(', ')+(m.s.length>4?'…':'');
const inicial=s=>s.replace(/^((?:Territorio de(?: la|Chapada d[aeo]s?|Canal de(?: la)?|Estreito d[aeo]|Deserto d[aeo]|Serra d[aeo]s?|Óblast(?: de)?|Canato d[aeo]|Cidade d[aeo]|Laguna de los|Desierto del?|Mar d[aeo]s?|Golfo d[aeo]|Canal d[aeo]|Lagoa d[ao]s|Reino d[aeo]|Nascentes do|Praça d[aeo]|Barra d[aeo]|Cristianismo|Rio d[ao]s?|Baía d[aeo]|Vila d[aeo]|Río de las?|Estrecho de|Territorios|Engenheiro|Golfo del?|Reino del?|Pastizales|Religiones|Kanato de|Isla del?|Ciudad de|República|Estado de|Macedonia|Floresta|Marechal|Mar del?|Bahía de|Iglesias|Costa de|Alemania|Carolina|Virginia|Império|Estados|Senador|Imperio|Criollo|Krai de|Vietnam|Oceano|Grande|Reinos|Campos|Parque|Cidade|Jardim|Océano|Laguna|Bosque|Ciudad|Países|Franco|Corona|Chelín|Florín|Dírham|Kuacha|Guinea|Dakota|Serra|Santa|Santo|Porto|Campo|Praça|Selva|Islas|Nuevo|Nueva|Dólar|Libra|Dinar|Rupia|Rublo|Manat|Islam|Papúa|Corea|Lago|Vila|Nova|Port|Alto|Gran|Isla|Baja|Alta|Peso|Rial|Rio|Mar|São|Bom|Boa|Río|San|Sri|Won|Som|Leu|l)?|El) )?(.).*/,'$1$2…');
// população e área dos lugares já pintados, e do total em jogo
function soma(s){const pool=M.filter(m=>inn(m,s)),got=pool.filter(m=>has.has(m.id)),f=k=>{const t=l=>l.reduce((t,m)=>t+(m[k]||0),0);return pool.length&&t(pool)?t(got)/t(pool):0};return{p:f('p'),k:f('k'),n:pool.length?got.length/pool.length:0}}
const ESTAT=s=>CFG.stat.filter(([k])=>k==='n'||M.some(m=>inn(m,s)&&m[k]));
const pcm=x=>x?(100*x).toLocaleString("es-AR",{maximumFractionDigits:x<.1?2:1})+'%':'0%';
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(m=>inn(m)),pool=M.filter(m=>inn(m)),t=soma(scope);
  $('cnt').textContent=got.length;$('tot').textContent='de '+pool.length+' '+(pool.length>1?UNS:UM);
  $('pct').innerHTML=ESTAT(scope).map(([k,x])=>`<b>${pcm(t[k])}</b> ${x}`).join(', ');
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=NOTA.map(x=>`<p class="note">${x}</p>`).join('');
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"es"));
      h='<div class="bar">'+[['rec',"Recientes"],['pop',CFG.ordem],['az','A a Z']].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,esc(m.n),lado(m))).join('');
    }
  }else if(tab==='uf'){
    h=ORD.map(u=>{const t=M.filter(m=>inn(m,u)),n=t.filter(m=>has.has(m.id)).length;return row(u,n===t.length,UF[u],`${n} de ${t.length}`,`<u><s style="width:${100*n/t.length}%"></s></u>`)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by);
    h=l.length?`<p class="note">Lo que todavía falta, ${CFG.falta}, con la primera cifra.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Ocultar nombres":"Mostrar nombres"}</button></div>`+l.map(m=>row(m.id,0,esc(spoil?m.n:m.n.slice(0,4)+'…'),lado(m))).join(''):"<p class=\"note\">No falta nada. Completaste el mapa.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}else if(b.dataset.sortuf){sortUF=b.dataset.sortuf;ui();$('body').scrollTop=0}
  else if(UF[b.dataset.go]&&!byId.has(+b.dataset.go))setScope(b.dataset.go);else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(m.n);tell(m)}}
};

const pick=$('scope');
pick.insertAdjacentHTML('beforeend',ORD.map(u=>`<option value="${u}">${UF[u]}</option>`).join(''));
const hint=()=>{pick.value=scope;$('sc').dataset.s=(x=>({'Todo el país':'Todo','Toda la ciudad':'Todo','Todo el mundo':'Mundo','América del Norte':'A. Norte','América del Sur':'A. Sur','Mares y océanos':'Mares','Parques nacionales':'Parques','Centro-Oeste':'C.-Oeste','Entre el centro y el oeste':'Medio','Islas y distritos':'Distritos','Centro y sur':'Centro','Centro y oeste':'Centro','Sur e islas':'Sur','Irlanda del Norte':'Irl. Norte','Avenida Itália':"Italia",'Medio Oeste':'M. Oeste','Extremo Oriente':'Ext. Or.'}[x]||x.replace(/^(Zona|Año) /,'')))(scope?UF[scope]:CFG.todo)};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u&&tab==='uf')tab='list';
  ui();fly(home());{const n=M.filter(m=>inn(m)).length;say(`${u?UF[u]:CFG.todo}: ${n} ${n>1?UNS:UM}.`)}
}
pick.onchange=()=>{setScope(pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
function tell(m){const t=(`${m.f} ${m.g}. ${m.e}.`).trim();$('fact').textContent=t;$('fact').hidden=!t}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  if(!norm(q))return false;
  $('fact').hidden=true;
  let hit=find(q),l=comeco(q);const k=norm(limpa(q)),fr=hit&&hit.filter(m=>inn(m));
  if(!hit&&AV[k]){say(`BR-${AV[k]}: solo existe en el plan, sin ningún tramo construido.`,true);return false}
  if(fr&&fr.length>1){say(`“${q}” sirve para más de uno. Escribe el nombre completo.`,true);return false}
  if(!hit&&l.length===1&&k.length>3)hit=l;
  if(!hit){
    if(parte(q)>1)say(`${parte(q)} ${UNS} tienen “${q}” en el nombre. Escribe el nombre completo.`,true);
    else say(!/\d/.test(q)&&(l.length||near(q))?`¡Casi! ${l.length?"Escribe el nombre completo":`Revisa la ortografía de “${q}”`}.`:`No encontré “${q}” entre ${ART} ${UNS} de este mapa.`,true);
    return false;
  }
  const m=(fr&&fr[0])||hit[0];
  if(!inn(m)){say(CFG.todo?`${m.n} queda fuera de aquí. Estás jugando solo: ${UF[scope]}.`:`${m.n} no está en el mapa de ${UF[scope].replace('Año ','')}, solo en el de ${hit.map(x=>UF[x.s[0]].replace('Año ','')).join(' y en el de ')}`.replace(/\.?$/,'.'),true);return false}
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n} ya está en el mapa.`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();const tudo=M.filter(x=>inn(x)).every(x=>has.has(x.id));say(tudo?`${m.n}. ¡Completaste el mapa!`:m.n)}
  draw();return true;
}
$('form').onsubmit=e=>{e.preventDefault();if(!M.length)return;const i=$('guess');if(guess(i.value.trim()))i.value='';else i.select();i.focus({preventScroll:true})};
// remover um acerto pela lista
const rotulo=m=>m.n;
function comX(h){return h.replace(/<button class="row" data-go="(\d+)"[^]*?<\/button>/g,(t,i)=>`<div class="item">${t}<button class="tira" data-tira="${i}" title="Quitar" aria-label="Quitar ${esc(rotulo(byId.get(+i)))}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div>`)}
function tira(i){
  const m=byId.get(i),n=[...$('body').querySelectorAll('.tira')].findIndex(b=>+b.dataset.tira===i),t=rotulo(m);
  if(!has.has(i))return;
  G.ids=G.ids.filter(x=>x!==i);has.delete(i);G.gone.push(i);pulses=pulses.filter(p=>p.m!==m);$('fact').hidden=true;
  save();ui();draw();say(`${t} salió del mapa.`);
  const l=$('body').querySelectorAll('.tira');l[Math.min(n,l.length-1)]?.focus({preventScroll:true});
}
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();ui();draw();say(`${byId.get(i).n} salió del mapa.`)};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();ask(false);say("Mapa en blanco otra vez.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop/rodovias';
let shot=null,shotUrl='',shotN=0,saver=null;
async function makeCard(u,hgt){
  await Promise.all(['700 80px "Barlow Condensed"','600 40px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f,'ãç0').catch(()=>{})));
  const w=1080,q=70,e=document.createElement('canvas'),c=e.getContext('2d');e.width=w;e.height=hgt;
  const pool=M.filter(m=>inn(m,u)),got=pool.filter(m=>has.has(m.id)),tt=soma(u),pc=k=>pcm(tt[k]),part=k=>tt[k];
  const cond=(z,b=700)=>`${b} ${z}px "Barlow Condensed","Arial Narrow",sans-serif`,body=(z,b=500)=>`${b} ${z}px Barlow,system-ui,sans-serif`;
  const say=(t,x,y,f,k='ink',al='left')=>{c.font=f;c.fillStyle=col[k];c.textAlign=al;c.fillText(t,x,y);return c.measureText(t).width};
  // fundo
  const g=c.createRadialGradient(w*.8,hgt*.15,0,w*.8,hgt*.15,hgt);g.addColorStop(0,col.sea2);g.addColorStop(1,col.sea);c.fillStyle=g;c.fillRect(0,0,w,hgt);
  const story=hgt>1500,top=story?230:112;
  c.textBaseline='alphabetic';
  say("Carreteras de Brasil",q,top,body(34,600),'soft');
  const name=u?UF[u]:CFG.todo;let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say('de '+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say(pool.length>1?UNS:UM,q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u?caixa(u):BR,k=Math.min((w-2*q+(CFG.mundo&&b===BR?80:0))/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.rect(b===BR?0:q-20,y0-12,b===BR?w:w-2*q+40,y1-y0+24);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  if(globo){c.globalAlpha=.45;c.fillStyle=col.viz;c.fill(globo);c.globalAlpha=1}mapa(c,k,u,()=>true,b===BR?1.5:1.7);
  c.restore();
  // números em vidro
  const EC=ESTAT(u),bw=EC.length>1?(w-2*q-24)/2:w-2*q;
  EC.forEach(([key,t],i)=>{
    const x=q+i*(bw+24);c.beginPath();c.roundRect(x,sy,bw,172,28);c.fillStyle=col.glass;c.fill();c.strokeStyle=col.edge;c.lineWidth=2;c.stroke();
    say(pc(key),x+30,sy+76,cond(80));say(t,x+30,sy+116,body(30,600),'soft');
    c.beginPath();c.roundRect(x+30,sy+136,bw-60,18,9);c.fillStyle=col.rule;c.fill();
    const v=part(key);if(v>0){c.save();c.clip();c.fillStyle=u?tint(u):col.ink;c.fillRect(x+30,sy+136,Math.max(6,(bw-60)*v),18);c.restore()}
  });
  say(LINK,w/2,by+22,body(31,600),'soft','center');
  return new Promise((ok,no)=>e.toBlob(x=>x?ok(x):no(Error('imagem')),'image/png'));
}
const kSay=t=>$('k-msg').textContent=t,kName=()=>`rodovias${$('k-uf').value?'-'+fold(UF[$('k-uf').value]).replace(/ /g,'-'):''}.png`;
const kFile=()=>new File([shot],kName(),{type:'image/png'});
async function preview(){
  const n=++shotN;kSay('');shot=null;
  try{const b=await makeCard($('k-uf').value,+$('k-fmt').value);if(n!==shotN)return;shot=b}catch{kSay("No pude generar la imagen.");return}
  URL.revokeObjectURL(shotUrl);$('k-img').src=shotUrl=URL.createObjectURL(shot);
  let can=false;try{can=!!navigator.canShare?.({files:[kFile()]})}catch{}
  $('k-send').hidden=!can;$('k-copy').hidden=!(window.ClipboardItem&&navigator.clipboard?.write);
}
$('share').onclick=()=>{if(!M.length)return;$('k-uf').innerHTML=pick.innerHTML;$('k-uf').value=scope;$('card').showModal();preview()};
$('k-uf').onchange=$('k-fmt').onchange=preview;
$('k-x').onclick=()=>$('card').close();
$('card').onclick=e=>{if(e.target===$('card')){const r=$('card').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card').close()}};
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Carreteras de Brasil",text:"¿Cuántas carreteras sabes de memoria? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("No pude compartir desde aquí. Usa Descargar.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Imagen guardada.")}catch{kSay("La imagen no se guardó.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Imagen descargada.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Imagen copiada. Solo pégala.")}catch{kSay("El navegador no dejó copiar. Usa Descargar.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('dados.json?v=9e884cd4');if(!r.ok)throw 0;
  const d=await r.json(),t=d.t;trad(d.M);AV=d.avisos||{};for(const k in AV)AV[k]=AV[k].replace(/^.*Foi criado em (\d+)\.$/,"Este barrio es nuevo y todavía no está en el mapa del Censo de 2022. Se creó en $1.");
  for(const x of d.M)M.push({...x,id:x.i,l:[]});
  const ext=f=>{const q={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9},v=c=>{if(typeof c[0]==='number'){q.x0=Math.min(q.x0,X(c[0]));q.x1=Math.max(q.x1,X(c[0]));q.y0=Math.min(q.y0,Y(c[1]));q.y1=Math.max(q.y1,Y(c[1]))}else c.forEach(v)};v(f.coordinates);return q};
  for(const n of ['viz','b','m','a','r','p',...Object.keys(t.objects).filter(n=>/^m./.test(n))]){
    const O=t.objects[n];if(!O)continue;const gs=(O.geometries||[O]).filter(g=>g.type),s=gs[0]?.properties?.s;
    if(n==='viz'||n==='b'){const p=new Path2D();for(const g of gs)p.addPath(poly(topojson.feature(t,g).geometry));CAM.push({t:n==='b'?'base':'viz',p});if(n==='b'&&CFG.ufs)CAM.push({t:'estados',p:lines(topojson.mesh(t,O))});continue}
    for(const g of gs){const f=topojson.feature(t,g).geometry,j=g.properties.j;
      if(j<0){CAM.push({t:'neutro',s:g.properties.s,p:poly(f)});continue}
      const li=/Line/.test(f.type),q=ext(f),b=li?{...q,cx:(q.x0+q.x1)/2,cy:(q.y0+q.y1)/2}:box(f),p={t:g.properties.t||'a',pl:g.properties.pl,s:g.properties.s,x:g.properties.x,path:li?lines(f):poly(f),b,q,R:g.properties.js?g.properties.js.split(',').map(i=>M[i]):[M[j]]};
      for(const m of p.R)if(p.x)m.l.push(p);else m.l.unshift(p);P.push(p)}
    if(!['r','a','p'].includes(n))CAM.push({t:'malha',s,p:lines(topojson.mesh(t,O))});
  }
  for(const m of M)if(!m.l.length){const x=X(m.d[0]),y=Y(m.d[1]),q={x0:x,x1:x,y0:y,y1:y},p={t:'o',path:null,b:{...q,cx:x,cy:y},q,R:[m]};m.l.push(p);P.push(p)}
  for(const m of M){byId.set(m.id,m);m.w=[m.n,...m.al].map(words);for(const s of new Set([m.n,...m.al].flatMap(s=>[norm(s),norm(limpa(s))]))){if(!s)continue;const l=names.get(s)||[];if(!l.includes(m))l.push(m);names.set(s,l)}}
  // o nome exato vence o apelido sem a palavra da frente
  for(const m of M)for(const s of [m.n,...m.al]){const k=norm(s),l=names.get(k),e=l.filter(x=>[x.n,...x.al].some(y=>norm(y)===k));names.set(k,e)}
  {const A=p=>(p.q.x1-p.q.x0)*(p.q.y1-p.q.y0);P.sort((a,b)=>A(b)-A(a))} // o menor fica por cima
  if(CFG.mundo){BR={x0:-1700,x1:1700,y0:-815,y1:650};globo=new Path2D();
    for(let i=0;i<=180;i+=2){const[x,y]=proj(-168.9999,i-90);i?globo.lineTo(x,y):globo.moveTo(x,y)}for(let i=180;i>=0;i-=2)globo.lineTo(...proj(190.9999,i-90));globo.closePath()}
  for(const k in d.cx||{}){const[a,b,c,e]=d.cx[k],q={x0:X(a),x1:X(c),y0:Y(e),y1:Y(b)};if(k)CX[k]=q;else BR=q}
  land=true;
  G.ids=G.ids.filter(i=>byId.has(i));has=new Set(G.ids);
  say(G.ids.length?"Hola de nuevo. ¿Cuál es la próxima?":"¿Cuál es la primera?");ui();size();draw();connect();
  if(matchMedia('(hover:hover)').matches)$('guess').focus({preventScroll:true});
}
const ro=new ResizeObserver(size);ro.observe(cv);colors();
const re=()=>{colors();draw()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',re);
const mo=new MutationObserver(re);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
load().catch(()=>say("No pude cargar el mapa. Recarga la página.",true));
{const q=i=>document.getElementById(i),tudo=()=>{const l=M.filter(m=>inn(m));return l.length>0&&l.every(m=>has.has(m.id))},cheio=()=>M.length>0&&M.every(m=>has.has(m.id)),TT=["Mejor tiempo","Tu tiempo","¡Nuevo récord!","El anterior era"];let antes=false,inteiro=false,t0=0,z=0,n=0,visto=false,feito=0,velho=0;
const recs=()=>{try{const l=JSON.parse(localStorage.getItem('tempos'));return l&&l.t?l:{t:{}}}catch{return{t:{}}}};
const tempo=d=>{const h=Math.floor(d/36e3),m=Math.floor(d/600)%60;return(h?h+' h ':'')+(h||m?m+' min ':'')+(d%600/10).toLocaleString('es-AR',{minimumFractionDigits:1})+' s'};
const mostra=()=>{const v=recs().t['rodovias'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['rodovias']||0;if(!velho||feito<velho){l.t['rodovias']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
