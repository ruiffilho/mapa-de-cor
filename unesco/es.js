document.documentElement.lang='es';document.title="Patrimonios de la Unesco";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Mapa del mundo\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Patrimonios de la Unesco</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Juegos</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Todo el mundo\"><select id=\"scope\" aria-label=\"Alcance\"><option value=\"\">Todo el mundo</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Escribe un patrimonio\" aria-label=\"Escribe un patrimonio\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Pintar</button></form>\n    <div id=\"msg\" role=\"status\">Cargando el mapa…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Acercar\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Alejar\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"Ver el mundo entero\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Idioma\"><option value=\"pt\">PT</option><option value=\"en\">EN</option><option value=\"es\" selected>ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Abrir o cerrar la lista\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">de 332 lugares</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Compartir mi mapa</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Entrar para guardar en la cuenta</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Salir</button><button class=\"lk\" id=\"c-del\">Eliminar cuenta</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Pintados</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Continentes</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Faltan</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Deshacer</button><button class=\"btn\" id=\"reset\">Reiniciar</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">¿Borrar todo tu progreso, en todos los mapas de este juego?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancelar</button><button class=\"btn red\" id=\"yes\">Borrar</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">¿Encontraste un error?</button> <span id=\"saved\"></span> Lista de la Unesco hasta la sesión de julio de 2026. Mapa: Natural Earth. Inspirado en <a href=\"https://cityquiz.io\">cityquiz.io</a>.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Entrar</h2>\n  <button id=\"l-google\" type=\"button\">Continuar con Google</button>\n  <form id=\"l-form\"><label>Correo electrónico<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Contraseña<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Entrar</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Crear cuenta</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Olvidé la contraseña</button><button class=\"lk\" id=\"l-close\" type=\"button\">Cerrar</button></div>\n  <small>Guardamos solo los datos de tu inicio de sesión (correo y, con Google, nombre y foto de perfil) y tus aciertos en los juegos. Puedes eliminar la cuenta cuando quieras.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Avisar de un error</h2><form id=\"e-form\"><label>¿Qué está mal? Si es un nombre que no se aceptó, escribe cuál.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Enviar</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancelar</button></div><small>Solo se envían el juego, el idioma y el último mensaje de la pantalla. Nada sobre ti.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">¡Mapa completo!</h2><p id=\"f-q\"></p><p id=\"f-p\">Acertaste todo.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Compartir</button><button class=\"btn\" type=\"button\" id=\"f-c\">Cerrar</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">¿Eliminar cuenta?</h2><p>Tu cuenta y tu progreso en todos los juegos se borrarán. No se puede deshacer.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancelar</button><button class=\"btn red\" id=\"d-yes\">Eliminar</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Compartir mapa</h2><button id=\"k-x\" aria-label=\"Cerrar\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Mapa de la tarjeta\"></select><select id=\"k-fmt\" aria-label=\"Formato\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Vista previa de la tarjeta\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Compartir</button><button class=\"btn\" id=\"k-down\">Descargar</button><button class=\"btn\" id=\"k-copy\" hidden>Copiar</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="unesco";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["¡Gracias! El aviso se envió.","No pude enviarlo. Inténtalo de nuevo."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('unesco'),idioma:S('es'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"3636197":["Ciudad Vieja de Jerusalén"],"4304218":[0,0,"Australia"],"15961254":[0,0,"Polonia"],"20391792":["Misiones Jesuíticas Guaraníes",0,"Brasil y Argentina"],"22283862":[0,0,"Nueva Zelanda"],"26490940":[0,0,"Italia"],"27024966":["Brujas"],"43594118":["Gran Muralla China"],"45854360":["Santa Sofía de Kiev",0,"Ucrania"],"54146309":["Delta del Danubio",0,"Rumania"],"58186288":[0,0,"Alemania"],"58784797":["Laura de la Trinidad y San Sergio",0,"Rusia"],"59170010":[0,0,"Marruecos"],"64246224":["Playas del Desembarco",0,"Francia"],"65379116":["Ciudad de México"],"80586125":[0,0,"Perú"],"92524558":[0,0,"Vietnam"],"94095569":["Río de Janeiro"],"106144912":[0,0,"Siria"],"107988674":["Región Floral del Cabo",0,"Sudáfrica"],"109152641":[0,0,"Uzbekistán"],"109347353":[0,0,"Italia"],"117305781":["Santa Catalina",0,"Egipto"],"118195835":[0,0,"España"],"119802711":[0,0,"Austria"],"132601419":[0,0,"Indonesia"],"132749088":["Castillo de Mir",0,"Bielorrusia"],"142209741":[0,0,"Perú"],"143824091":[0,0,"Italia"],"146987209":[0,0,"Alemania"],"148289524":["Montañas Azules",0,"Australia"],"153882973":[0,0,"Croacia"],"158317205":["Valle de Katmandú"],"161414040":[0,0,"Irán"],"167638023":["Babilonia",0,"Irak"],"183518686":[0,0,"Jordania"],"184019789":["Serengueti",0,"Tanzania"],"184073863":[0,0,"Japón"],"192509109":[0,0,"España"],"201772086":[0,0,"Turquía"],"210678825":["Parque Nacional Iguazú"],"223687901":[0,0,"Perú"],"224879385":[0,0,"Marruecos"],"225790664":[0,0,"India"],"233500211":[0,0,"España"],"236314631":[0,0,"Austria"],"237452099":[0,0,"Chequia"],"243571427":[0,0,"Japón"],"244200373":["Tumba de Humayun",0,"India"],"248398680":[0,0,"España"],"252879016":[0,0,"Croacia"],"254989673":[0,0,"España"],"264299076":["Valle del Côa",0,"España y Portugal"],"273082072":[0,0,"Siria"],"274126466":[0,0,"Etiopía"],"280235496":[0,0,"Austria"],"282981930":["Teatros de la Amazonia"],"288474249":["Iglesias de Chiloé"],"290524790":["Ciudadela de Haití",0,"Haití"],"291943420":["Cuevas de Škocjan",0,"Eslovenia"],"293094786":[0,0,"Yemen"],"296870076":[0,0,"Siria"],"298621490":[0,0,"Egipto"],"298858048":["Rodas",0,"Grecia"],"303222415":["Capadocia",0,"Turquía"],"304477264":[0,0,"Turquía"],"312262906":["Cañón del Río Peruaçu"],"322334783":["El Cairo histórico",0,"Egipto"],"322530401":[0,0,"Grecia"],"329293706":["Goiás"],"335182401":["Palacio de Potala"],"337265592":["Fiordos noruegos"],"337794202":["La Última Cena",0,"Italia"],"339358919":[0,0,"España"],"342631827":["Parque Nacional del Iguazú (Brasil)"],"348373365":[0,0,"Myanmar"],"353583712":["Canales de Ámsterdam",0,"Países Bajos"],"359863204":["Pompeya",0,"Italia"],"374444992":["Cartagena de Indias",0,"Colombia"],"376125159":[0,0,"Suiza"],"376568686":[0,0,"India"],"379524770":["Fuertes de Ghana",0,"Ghana"],"380191421":[0,0,"Polonia"],"387016855":["Jardín Botánico de Singapur",0,"Singapur"],"391995494":["Catedral de Colonia",0,"Alemania"],"393087165":[0,0,"Francia"],"395477145":["Tombuctú"],"400235215":["Santuario de Congonhas"],"400314702":[0,0,"Francia"],"400815417":["Terrazas de arroz de Filipinas"],"401831220":[0,0,"Italia y Ciudad del Vaticano"],"402307109":["Carcasona",0,"Francia"],"403231534":[0,0,"Croacia"],"405568021":[0,0,"Ecuador"],"408191640":[0,0,"Italia"],"409593056":[0,0,"Bolivia"],"413371823":[0,0,"Japón"],"416709074":["Florencia",0,"Italia"],"418936361":["Castillo de Kronborg"],"420506118":[0,0,"Francia"],"423031597":["Ópera de Sídney",0,"Australia"],"425753593":[0,0,"India"],"428067276":["Asís",0,"Italia"],"429489381":[0,0,"Turquía"],"439678876":["Estambul",0,"Turquía"],"441575059":[0,0,"Corea del Sur"],"445138708":[0,0,"Italia"],"445715453":["Volcanes de Kamchatka",0,"Rusia"],"448785876":["Cuevas de Aggtelek",0,"Hungría y Eslovaquia"],"456402320":["Budas de Bamiyán",0,"Afganistán"],"458680813":["Isla de Mozambique",0,"Mozambique"],"459190697":["Palacio de Verano"],"461535716":[0,0,"Seychelles"],"466267785":["La Habana Vieja"],"469710740":["Macao"],"470235547":[0,0,"Perú"],"476601820":["Monasterio de Batalha"],"477503828":["Universidad de Coímbra"],"477614558":[0,0,"Grecia"],"481896462":["Fuerte Rojo",0,"India"],"482997889":[0,0,"Suecia"],"484261772":["Hue",0,"Vietnam"],"486205447":[0,0,"Camboya"],"487223266":["Redwood"],"487414996":["Castillo de Himeji",0,"Japón"],"490793074":[0,0,"Perú"],"495784891":["Catedral de Espira",0,"Alemania"],"497232020":[0,0,"España"],"498398339":["Mantua",0,"Italia"],"502446408":[0,0,"Perú"],"503506414":["Puente del Forth"],"509209265":[0,0,"India"],"510687406":["Cracovia",0,"Polonia"],"511023044":["Alto Duero"],"526649833":[0,0,"Rusia"],"529302359":[0,0,"Japón"],"533732503":["Estatua de la Libertad"],"536071568":["Varsovia",0,"Polonia"],"541135488":[0,0,"Arabia Saudita"],"544083135":["Mohenjo-Daro",0,"Pakistán"],"548899768":[0,0,"Tailandia"],"549586212":[0,0,"Tanzania"],"555875860":["Choga Zanbil",0,"Irán"],"562258645":["Olimpia",0,"Grecia"],"565508947":[0,0,"España"],"568002926":["Palacio de Mafra"],"570808161":["Susa",0,"Túnez"],"572866032":[0,0,"Turquía"],"580764877":["Catedral de Aquisgrán",0,"Alemania"],"581263662":["Río Abiseo",0,"Perú"],"594650275":[0,0,"Chequia"],"596708392":[0,0,"India"],"599271722":[0,0,"Perú"],"611738252":["Rávena",0,"Italia"],"618158741":["Monasterio de Rila",0,"Bulgaria"],"620193833":["Plaza Roja",0,"Rusia"],"622985035":["Isla de los Museos",0,"Alemania"],"635015469":[0,0,"Austria"],"635569557":[0,0,"España"],"637154467":["Kioto",0,"Japón"],"641212405":["Ait Ben Hadu",0,"Marruecos"],"651433831":[0,0,"Ecuador"],"652023405":["Versalles",0,"Francia"],"653472676":[0,0,"España"],"655134537":[0,0,"Bolivia"],"659708340":[0,0,"India"],"659823517":["Lonja de la Seda",0,"España"],"670720211":["Molinos de Kinderdijk",0,"Países Bajos"],"674343893":["Costa del Descubrimiento"],"675749755":[0,0,"Indonesia"],"676984024":[0,0,"Perú"],"684093877":[0,0,"Perú"],"684478283":["Riberas del Sena",0,"Francia"],"697426188":[0,0,"Letonia"],"699940919":[0,0,"Uruguay"],"702311748":[0,0,"Pakistán"],"703307287":["Sevilla",0,"España"],"712893794":["Tallin",0,"Estonia"],"716164054":[0,0,"Túnez"],"717413906":["Ciudad de Piedra de Zanzíbar",0,"Tanzania"],"719388890":[0,0,"Grecia"],"721219464":["Volcanes de Hawái"],"727495321":["Isla de Gorea"],"730399666":[0,0,"Tanzania"],"732588156":["Brasilia"],"736263080":[0,0,"Turquía"],"736374628":["Castillo de Durham"],"740407127":[0,0,"Grecia"],"743137886":[0,0,"Indonesia"],"748583793":["Bahía de Ha Long",0,"Vietnam"],"756137093":[0,0,"Italia"],"758661495":["Ciudad del Vaticano",0,"Ciudad del Vaticano"],"771836056":[0,0,"Afganistán"],"774411578":["Islas Solovetsky",0,"Rusia"],"775838287":["Montañas Rocosas de Canadá"],"778609828":[0,0,"Bolivia"],"783406058":[0,0,"Jordania"],"785733522":["Pirámides de Guiza",0,"Egipto"],"800719227":["Medina de Marrakech",0,"Marruecos"],"800759047":["Troya",0,"Turquía"],"804015494":[0,0,"España"],"812543418":["La Valeta"],"815510382":["Monasterio de Alcobaça"],"818045730":["Fuerte de Lahore",0,"Pakistán"],"826615739":["Iglesias de Lalibela",0,"Etiopía"],"828283092":[0,0,"Perú"],"828649087":["Venecia",0,"Italia"],"831003118":["Vilna",0,"Lituania"],"856673770":["Gran Barrera de Coral",0,"Australia"],"861107664":[0,0,"Egipto"],"865741119":["Líneas de Nasca",0,"Perú"],"873949650":["Templo del Sol de Konark",0,"India"],"878257849":["Bosque Atlántico del Sudeste"],"878953917":["Oporto"],"880345977":["Bujará",0,"Uzbekistán"],"899525086":["Delta del Okavango"],"902118962":["Iglesias de Goa",0,"India"],"902970872":[0,0,"Islandia"],"917247287":["Budapest",0,"Hungría"],"920400994":[0,0,"Corea del Sur"],"931937926":[0,0,"España"],"935724400":[0,0,"Suecia"],"937851022":["Cuevas de Mogao"],"938210016":["Acrópolis de Atenas",0,"Grecia"],"943043619":[0,0,"Tailandia"],"944689369":["Gran Cañón"],"960232325":["Calzada del Gigante"],"962019357":["Ciudad Prohibida"],"962379988":[0,0,"Macedonia del Norte y Albania"],"963613865":["Janto",0,"Turquía"],"965094318":["Segovia",0,"España"],"969718574":["Templo del Cielo"],"970719776":["Puente de Mostar",0,"Bosnia y Herzegovina"],"971440539":[0,0,"Indonesia"],"972737092":["Sitio Burle Marx"],"981386511":[0,0,"Indonesia"],"989911140":["Ejército de Terracota"],"998330928":["Muelle de Valongo"],"998599760":[0,0,"Libia"],"1001930692":[0,0,"Sudán"],"1001957068":[0,0,"Italia"],"1006478555":[0,0,"España"],"1011675360":["Amazonía Central"],"1015528584":[0,0,"Serbia"],"1017844364":["Gran Zimbabue",0,"Zimbabue"],"1021236996":["Palacio de la Música Catalana",0,"España"],"1024172067":["Plaza de Isfahán",0,"Irán"],"1028236233":[0,0,"Argelia"],"1030331179":["San Petersburgo",0,"Rusia"],"1035390638":[0,0,"India"],"1043503182":["Salvador de Bahía"],"1044404149":["Cataratas Victoria",0,"Zambia y Zimbabue"],"1056773133":["Monte Saint-Michel",0,"Francia"],"1067263217":["Ciudad Universitaria de Caracas"],"1068128164":["Isla Robben",0,"Sudáfrica"],"1069475524":[0,0,"Francia"]};
const trad=(l,k='i')=>{for(const m of l){const t=TR[m[k]];if(!t)continue;if(t[0]){m.al=[m.n,...m.al||[]];m.n=t[0]}if(t[1])m.f=t[1];if(t[2])m.e=t[2];if(t[3])m.g=t[3]}};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("es-AR"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MODO="unesco",CFG={"todo":"Todo el mundo","stat":[["n","de los lugares"]],"ordem":"País","falta":"por país","borda":0,"pin":0,"pergunta":0,"ufs":1,"mundo":1,"topo":0,"zmax":300,"esc":10000.0};
const UF={__proto__:null,"A":"África","N":"América del Norte","S":"América del Sur","I":"Asia","E":"Europa","O":"Oceanía"},ORD=["A","N","S","I","E","O"]; // recortes do seletor
const HE={"A":[41,86],"N":[13,76],"S":[146,45],"I":[334,66],"E":[266,52],"O":[178,52]};
const cor=m=>m.v||(m.v=`hsl(${m.h[0]} ${m.h[1]}% ${m.h[2]}%)`);
const tint=c=>HE[c][1]<9?col.ink:`hsl(${HE[c][0]} ${HE[c][1]}% 56%)`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const ABBR={s:'sao',sta:'santa',st:'saint'};
const words=s=>fold(s).replace(/&/g,' e ').replace(/['’ʻ.]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').filter(Boolean).map(w=>ABBR[w]||w);
const norm=s=>words(s).join('');
// sem o artigo ou a palavra genérica da frente
const limpa=s=>s.replace(/^\s*(o|a|os|as|the)\s+(?=\S{2})/i,'').replace(/^\s*(centro hist[oó]rico|cidade hist[oó]rica|parque nacional|cidade velha|historic cent(?:er|re)|old town|old city|national park|ru[ií]nas)\s+(d[aeo]s?\s+|of\s+)?(?=\S)/i,'');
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
const KEY='unesco-v1';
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
  colecao:'jogos/unesco/pessoas',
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
function connect(){saved("Progreso guardado en este navegador.");import('../conta.es.js?v=0d44d68d').then(m=>m.iniciar(conta)).catch(()=>{})}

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
  for(const t of [0,1])for(const p of P1){if(p.t!=='l')continue;const l=certas(p,s);if(!!l.length!==!!t||!t&&fora(p))continue;c.globalAlpha=fora(p)?.3:1;c.strokeStyle=t?cor(l[0]):col.line;c.lineWidth=f*(t?Math.max(1.6,Math.min(5,1.6+k*1.1)):Math.max(.7,Math.min(2,.7+k*.4)))/k;c.stroke(p.path)}
  for(const p of P1)if(p.t==='p'&&!pinta(p,k/f)){const l=certas(p,s);if(!l.length&&fora(p))continue;c.globalAlpha=fora(p)?.3:1;if(l.length){c.fillStyle=cor(l[0]);c.fill(p.path,'evenodd');c.strokeStyle='#fff'}else c.strokeStyle=col.flash;c.lineWidth=1.1*f/k;c.stroke(p.path)}
  c.globalAlpha=1;
  for(const t of [0,1])for(const p of P1){
    if(!pinta(p,k/f))continue;const l=certas(p,s);if(!!l.length!==!!t||!t&&fora(p))continue;
    const r=f*(p.t==='o'?raioO(k/f)*(k/f<.5?t?.9:.55:1):p.t==='p'?raioO(k/f)*.85:raio(k/f))/k,[dx,dy]=leque(p,k/f),x=p.b.cx+dx,y=p.b.cy+dy;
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
  best=P.find(p=>p.t==='l'&&ok(p)&&dentro(p)&&cx.isPointInStroke(p.path,u,v));if(best)return best;
  const l=P.filter(p=>p.t!=='l'&&p.path&&ok(p)&&dentro(p)&&cx.isPointInPath(p.path,u,v,'evenodd'));
  return l.sort((a,b)=>(b.t==='p')-(a.t==='p')||(a.q.x1-a.q.x0)*(a.q.y1-a.q.y0)-(b.q.x1-b.q.x0)*(b.q.y1-b.q.y0))[0];
}
const km=k=>k<100&&!Number.isInteger(k)?k.toLocaleString("es-AR",{maximumFractionDigits:1}):k<1e6?fmt(Math.round(k)):(k/1e6).toLocaleString("es-AR",{maximumFractionDigits:1})+" M";
const hab=n=>n>=1e6?(n/1e6).toLocaleString("es-AR",{maximumFractionDigits:1})+" M hab.":n>=1e4?fmt(Math.round(n/1e3))+' mil hab.':fmt(n)+' hab.';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  const a=m.R[0];t.innerHTML=has.has(a.id)?`<b>${esc(a.n)}</b>${esc(a.e)+'<br>'+a.q}`:`<b>Falta descubrir</b>${a.z?'':esc(a.e)}`;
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
const ART='los',UM="lugar",UNS="lugares",NOTA=["Tu mapa está en blanco. Empieza por el patrimonio más cercano a ti.","Son 332 de los 1.273 de la lista: los más conocidos, con todos los de Brasil.","Vale el nombre popular o el de la ciudad, sin necesidad del nombre oficial.","Valen los nombres en español, inglés, portugués y en la lengua del lugar, con o sin acento."];
const puxa=v=>{const a=document.querySelector('aside');a.classList.toggle('aberto',v);a.scrollTop=0;$('puxa').setAttribute('aria-expanded',a.classList.contains('aberto'))};
$('puxa').onclick=()=>puxa();$('body').addEventListener('click',e=>{if(e.target.closest('[data-go]'))puxa(false)});

const row=(id,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${UF[id]&&!byId.has(+id)?tint(id):cor(byId.get(+id))}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=(a,b)=>a.e.localeCompare(b.e)||a.n.localeCompare(b.n),lado=m=>m.z&&!has.has(m.id)&&!spoil?'':esc(m.e);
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
    h=l.length?`<p class="note">Lo que todavía falta, ${CFG.falta}, con la primera letra.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Ocultar nombres":"Mostrar nombres"}</button></div>`+l.map(m=>row(m.id,0,esc(spoil?m.n:inicial(m.n)),lado(m))).join(''):"<p class=\"note\">No falta nada. Completaste el mapa.</p>";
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
function tell(m){const t=(`${m.e?m.e+'. ':''}En la lista desde ${m.q}.`).trim();$('fact').textContent=t;$('fact').hidden=!t}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  if(!norm(q))return false;
  $('fact').hidden=true;
  let hit=find(q),l=comeco(q);const k=norm(limpa(q)),fr=hit&&hit.filter(m=>inn(m));
  if(!hit&&AV[k]){say(AV[k],true);return false}
  if(fr&&fr.length>1){say(`“${q}” sirve para más de uno. Escribe el nombre completo.`,true);return false}
  if(!hit&&l.length===1&&k.length>3)hit=l;
  if(!hit){
    if(parte(q)>1)say(`${parte(q)} ${UNS} tienen “${q}” en el nombre. Escribe el nombre completo.`,true);
    else say(l.length||near(q)?`¡Casi! ${l.length?"Escribe el nombre completo":`Revisa la ortografía de “${q}”`}.`:`No encontré “${q}” entre ${ART} ${UNS} de este mapa.`,true);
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
const LINK='ruiffilho.github.io/namedrop/unesco';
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
  say("Patrimonios de la Unesco",q,top,body(34,600),'soft');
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
const kSay=t=>$('k-msg').textContent=t,kName=()=>`unesco${$('k-uf').value?'-'+fold(UF[$('k-uf').value]).replace(/ /g,'-'):''}.png`;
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
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Patrimonios de la Unesco",text:"¿Cuántos lugares sabes de memoria? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("No pude compartir desde aquí. Usa Descargar.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Imagen guardada.")}catch{kSay("La imagen no se guardó.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Imagen descargada.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Imagen copiada. Solo pégala.")}catch{kSay("El navegador no dejó copiar. Usa Descargar.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('dados.json?v=d630b890');if(!r.ok)throw 0;
  const d=await r.json(),t=d.t;trad(d.M);AV=d.avisos||{};for(const k in AV)AV[k]=AV[k].replace(/^.*Foi criado em (\d+)\.$/,"Este barrio es nuevo y todavía no está en el mapa del Censo de 2022. Se creó en $1.");
  for(const x of d.M)M.push({...x,id:x.i,l:[]});
  const ext=f=>{const q={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9},v=c=>{if(typeof c[0]==='number'){q.x0=Math.min(q.x0,X(c[0]));q.x1=Math.max(q.x1,X(c[0]));q.y0=Math.min(q.y0,Y(c[1]));q.y1=Math.max(q.y1,Y(c[1]))}else c.forEach(v)};v(f.coordinates);return q};
  for(const n of ['viz','b','m','a','r','p',...Object.keys(t.objects).filter(n=>/^m./.test(n))]){
    const O=t.objects[n];if(!O)continue;const gs=(O.geometries||[O]).filter(g=>g.type),s=gs[0]?.properties?.s;
    if(n==='viz'||n==='b'){const p=new Path2D();for(const g of gs)p.addPath(poly(topojson.feature(t,g).geometry));CAM.push({t:n==='b'?'base':'viz',p});if(n==='b'&&CFG.ufs)CAM.push({t:'estados',p:lines(topojson.mesh(t,O))});continue}
    for(const g of gs){const f=topojson.feature(t,g).geometry,j=g.properties.j;
      if(j<0){CAM.push({t:'neutro',s:g.properties.s,p:poly(f)});continue}
      const li=/Line/.test(f.type),q=ext(f),b=li?{...q,cx:(q.x0+q.x1)/2,cy:(q.y0+q.y1)/2}:box(f),p={t:g.properties.t||'a',s:g.properties.s,x:g.properties.x,path:li?lines(f):poly(f),b,q,R:g.properties.js?g.properties.js.split(',').map(i=>M[i]):[M[j]]};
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
  say(G.ids.length?"Hola de nuevo. ¿Cuál es el próximo?":"¿Cuál es el primero?");ui();size();draw();connect();
  if(matchMedia('(hover:hover)').matches)$('guess').focus({preventScroll:true});
}
const ro=new ResizeObserver(size);ro.observe(cv);colors();
const re=()=>{colors();draw()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',re);
const mo=new MutationObserver(re);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
load().catch(()=>say("No pude cargar el mapa. Recarga la página.",true));
{const q=i=>document.getElementById(i),tudo=()=>{const l=M.filter(m=>inn(m));return l.length>0&&l.every(m=>has.has(m.id))},cheio=()=>M.length>0&&M.every(m=>has.has(m.id)),TT=["Mejor tiempo","Tu tiempo","¡Nuevo récord!","El anterior era"];let antes=false,inteiro=false,t0=0,z=0,n=0,visto=false,feito=0,velho=0;
const recs=()=>{try{const l=JSON.parse(localStorage.getItem('tempos'));return l&&l.t?l:{t:{}}}catch{return{t:{}}}};
const tempo=d=>{const h=Math.floor(d/36e3),m=Math.floor(d/600)%60;return(h?h+' h ':'')+(h||m?m+' min ':'')+(d%600/10).toLocaleString('es-AR',{minimumFractionDigits:1})+' s'};
const mostra=()=>{const v=recs().t['unesco'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['unesco']||0;if(!velho||feito<velho){l.t['unesco']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
