document.documentElement.lang='es';document.title="Países y territorios";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Mapa del mundo\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Países y territorios</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Juegos</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Mundo\"><select id=\"scope\" aria-label=\"Alcance\"><option value=\"\">Todo el mundo</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"País o territorio\" aria-label=\"País o territorio\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Pintar</button></form>\n    <div id=\"msg\" role=\"status\">Cargando el mapa…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Acercar\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Alejar\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"Ver el mundo entero\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Idioma\"><option value=\"pt\">PT</option><option value=\"en\">EN</option><option value=\"es\" selected>ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Abrir o cerrar la lista\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">de 243 lugares</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Compartir mi mapa</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Entrar para guardar en la cuenta</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Salir</button><button class=\"lk\" id=\"c-del\">Eliminar cuenta</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Pintados</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Continentes</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Faltan</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Deshacer</button><button class=\"btn\" id=\"reset\">Reiniciar</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">¿Borrar todo tu progreso, en todos los continentes?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancelar</button><button class=\"btn red\" id=\"yes\">Borrar</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">¿Encontraste un error?</button> <span id=\"saved\"></span> Mapa: Natural Earth. Población: Unicode CLDR. Inspirado en <a href=\"https://cityquiz.io\">cityquiz.io</a>.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Entrar</h2>\n  <button id=\"l-google\" type=\"button\">Continuar con Google</button>\n  <form id=\"l-form\"><label>Correo electrónico<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Contraseña<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Entrar</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Crear cuenta</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Olvidé la contraseña</button><button class=\"lk\" id=\"l-close\" type=\"button\">Cerrar</button></div>\n  <small>Guardamos solo los datos de tu inicio de sesión (correo y, con Google, nombre y foto de perfil) y tus aciertos en los juegos. Puedes eliminar la cuenta cuando quieras.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Avisar de un error</h2><form id=\"e-form\"><label>¿Qué está mal? Si es un nombre que no se aceptó, escribe cuál.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Enviar</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancelar</button></div><small>Solo se envían el juego, el idioma y el último mensaje de la pantalla. Nada sobre ti.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">¡Mapa completo!</h2><p id=\"f-q\"></p><p id=\"f-p\">Acertaste todo.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Compartir</button><button class=\"btn\" type=\"button\" id=\"f-c\">Cerrar</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">¿Eliminar cuenta?</h2><p>Tu cuenta y tu progreso en todos los juegos se borrarán. No se puede deshacer.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancelar</button><button class=\"btn red\" id=\"d-yes\">Eliminar</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Compartir mapa</h2><button id=\"k-x\" aria-label=\"Cerrar\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Mapa de la tarjeta\"></select><select id=\"k-fmt\" aria-label=\"Formato\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Vista previa de la tarjeta\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Compartir</button><button class=\"btn\" id=\"k-down\">Descargar</button><button class=\"btn\" id=\"k-copy\" hidden>Copiar</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="paises-e-territorios";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["¡Gracias! El aviso se envió.","No pude enviarlo. Inténtalo de nuevo."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('paises-e-territorios'),idioma:S('es'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"L683141269":["Sudáfrica","Tiene tres capitales, una para cada poder.","Pretoria, con el gobierno; el Parlamento está en Ciudad del Cabo"],"L390249254":[0,"El palanca negra gigante, un antílope raro, solo existe aquí."],"L157104342":["Argelia","Es el país más extenso de África."],"L271931243":["Benín","Es la cuna del vudú."],"L947796521":[0,"Tiene la mayor población de elefantes del mundo."],"L732371257":[0,"El nombre quiere decir “tierra de las personas íntegras”.","Uagadugú"],"L390787977":[0,"Los tambores reales del país son patrimonio de la Unesco."],"L892224286":[0,"Es la tierra de Cesária Évora, la cantante de los pies descalzos."],"L221244187":["Camerún","El nombre viene de verdad del crustáceo, que los portugueses hallaron a montones en un río.","Yaundé"],"L1041352241":["Chad","Lleva el nombre del lago, que se redujo cerca del 90% desde los años 1960.","Yamena"],"L840008812":["Comoras","Es el archipiélago del celacanto, pez que se creía extinto."],"L314862962":[0,"La capital mira a otra capital, en la orilla opuesta del río."],"L774826502":["Costa de Marfil","Es el mayor productor de cacao del mundo.","Yamusukro"],"L222601909":["Yibuti","Tiene el punto más bajo de África, el lago Assal, a 155 metros bajo el mar.","Yibuti"],"L614442667":["Egipto","La Gran Pirámide fue la construcción más alta del mundo por más de 3.800 años.","El Cairo"],"L245190875":["Eritrea","La capital es famosa por su arquitectura modernista de los años 1930."],"L805255810":["Esuatini","Es la última monarquía absoluta de África. Cambió de nombre en 2018."],"L801163211":["Etiopía","Tiene un calendario propio, unos siete años atrás del nuestro.","Adís Abeba"],"L992222383":["Gabón","Los bosques cubren casi el 90% del territorio."],"L395400099":["Gambia","Es el país más pequeño del África continental, una franja a orillas de un río."],"L871364188":["Ghana","Tiene uno de los mayores lagos artificiales del mundo, el Volta."],"L978049676":["Guinea","Tiene una de las mayores reservas de bauxita del mundo.","Conakri"],"L1018953824":["Guinea-Bisáu","Es un gran exportador de castañas de cajú.","Bisáu"],"L939671998":["Guinea Ecuatorial","Es el único país africano que tiene el español como lengua oficial.","Malabo, con un traslado en curso al continente"],"L825556768":[0,"Es el único país del mundo que está entero por encima de los 1.000 metros de altitud."],"L32223465":["Liberia","Fue fundada por negros libertos venidos del otro lado del Atlántico.","Monrovia"],"L372861281":["Libia","Tiene las mayores reservas de petróleo de África."],"L1001298355":[0,"Es la tierra de los lémures y de seis de las ocho especies de baobab."],"L1039791398":["Malaui","El lago que ocupa un quinto del país tiene más especies de peces que cualquier otro."],"L349126332":[0,"Tiene Tombuctú y la mayor construcción de barro del mundo, la mezquita de Djenné."],"L721717533":["Marruecos","Alberga una de las universidades más antiguas del mundo, en Fez, del año 859."],"L850226910":["Mauricio","Era el hogar del dodo, ave extinta en el siglo XVII.","Port-Louis"],"L596143546":["Mauritania","Tiene uno de los trenes más largos del mundo, con cerca de 2,5 km de vagones de mineral.","Nuakchot"],"L995896481":["Mozambique","Es la tierra del escritor Mia Couto."],"L608844465":["Namibia","Tiene uno de los desiertos más antiguos del mundo y dunas de más de 300 metros."],"L221180480":[0,"Más de tres cuartos del territorio están en el Sahara.","Niamey"],"L1000788252":["Nigeria","Es el país más poblado de África y tiene más de 500 lenguas.","Abuya"],"L535063780":["Kenia","Es potencia en las carreras de fondo y escenario de la migración de los ñus.","Nairobi"],"L994078826":["República Centroafricana","Es uno de los lugares con menos contaminación lumínica del planeta."],"L197999816":["República Democrática del Congo","Los bonobos solo viven en sus selvas."],"L609786201":[0,"Tiene la mayor proporción de mujeres en el parlamento del mundo."],"L604471391":["Santo Tomé y Príncipe","Fue el mayor productor de cacao del mundo, a inicios del siglo XX.","Santo Tomé"],"L231841324":[0,"Es la tierra de la teranga, la hospitalidad, y fue la meta del rally Dakar.","Dakar"],"L197262573":["Sierra Leona","El nombre viene del portugués: el contorno de las montañas recordaba a una leona."],"L353877964":["Seychelles","Es el hogar del coco de mar, la mayor semilla del mundo.","Victoria"],"L775366428":["Somalia","Tiene el litoral más largo del África continental.","Mogadiscio"],"L348827501":["Sudán","Tiene más pirámides que cualquier otro país, cerca de 200.","Jartum"],"L832357093":["Sudán del Sur","Es el país más nuevo de la ONU, independiente desde 2011.","Yuba"],"L360422310":["Tanzania","Tiene el punto más alto de África, el Kilimanjaro, con 5.895 metros."],"L229628605":[0,"Esta franja de tierra tiene solo unos 50 km de litoral."],"L39623416":["Túnez","Fue escenario del planeta Tatooine, de Star Wars. Allí estaba Cartago.","Túnez"],"L735419789":[0,"Alberga cerca de la mitad de los gorilas de montaña."],"L57631616":["Zambia","A las cataratas Victoria las llaman allí “el humo que truena”."],"L757468408":["Zimbabue","Tiene 16 lenguas oficiales, un récord mundial."],"L947286662":["Antigua y Barbuda","Dice tener 365 playas, una para cada día del año."],"L110970367":[0,"Es famoso por los cerdos que nadan en el mar. Colón llegó a América por aquí.","Nasáu"],"L469802966":[0,"Es la tierra de Rihanna y del ron más antiguo. Se volvió república en 2021."],"L455948383":["Belice","Tiene el Gran Agujero Azul, de más de 120 metros de profundidad."],"L899414104":[0,"Tiene más lagos que todos los otros países sumados y el litoral más largo del mundo."],"L168832105":[0,"No tiene ejército desde 1948."],"L310600486":[0,"Tiene uno de los mayores números de médicos por habitante del mundo.","La Habana"],"L215923776":[0,"Tiene un lago que hierve, calentado por un volcán."],"L260029747":[0,"Fue el primer país en adoptar el bitcoin como moneda legal, en 2021."],"L91966168":[0,"Creó el primer parque nacional del mundo, Yellowstone, en 1872.","Washington D. C."],"L866711560":[0,"Es la isla de las especias: tiene una nuez moscada en la bandera."],"L472835882":[0,"Fue el corazón de la civilización maya. Allí está Tikal.","Ciudad de Guatemala"],"L270492686":["Haití","Nació de una revuelta victoriosa de personas esclavizadas, en 1804.","Puerto Príncipe"],"L511959656":[0,"Tiene las ruinas mayas de Copán, famosas por la escalinata de jeroglíficos."],"L591630957":[0,"Es la tierra de Bob Marley y de Usain Bolt."],"L800957703":[0,"La capital se levantó sobre un lago y se hunde hasta 50 cm por año en algunos puntos.","Ciudad de México"],"L187407806":["Nicaragua","Tiene un lago de agua dulce donde viven tiburones.","Managua"],"L737928561":[0,"El canal les ahorra a los barcos cerca de 13 mil km de viaje.","Ciudad de Panamá"],"L928944873":[0,"Es la cuna del merengue y de la bachata."],"L474923126":["Santa Lucía","Es uno de los pocos países con nombre de mujer. Tiene dos premios Nobel."],"L749709502":["San Cristóbal y Nieves","Es el país más pequeño de América."],"L539099707":["San Vicente y las Granadinas","Fue escenario de “Piratas del Caribe”."],"L742431535":["Trinidad y Tobago","Inventó el steelpan, tambor hecho con barriles de petróleo.","Puerto España"],"L774690048":[0,"Tiene el punto más alto de América, el Aconcagua, con 6.961 metros."],"L81059533":["Bolivia","Tiene el mayor desierto de sal del mundo, el Salar de Uyuni.","Sucre; la sede del gobierno está en La Paz"],"L84528748":[0,"Es el único país atravesado al mismo tiempo por la línea que separa los hemisferios y por un trópico."],"L173482557":[0,"Tiene más de 4.200 km de largo y el desierto más seco del mundo."],"L85374202":["Colombia","Es el país con más especies de aves del mundo."],"L155529092":["Ecuador","Las Galápagos inspiraron a Darwin."],"L535757334":["Guyana","Tiene la catarata Kaieteur, con una caída libre de 226 metros."],"L164045092":["Paraguay","La bandera es distinta en cada lado.","Asunción"],"L462847034":["Perú","Tiene más de 3.000 variedades de papa y la ciudad inca de Machu Picchu."],"L320000050":["Surinam","Es el país más pequeño del continente y la selva cubre más del 90% de su área."],"L252502991":["Uruguay","Organizó y ganó el primer Mundial de fútbol, en 1930.","Montevideo"],"L186277063":[0,"Tiene la catarata más alta del mundo, el Salto Ángel, con 979 metros."],"L8520277":["Afganistán","El deporte nacional es el buzkashi, una disputa a caballo.","Kabul"],"L601395908":["Arabia Saudita","Es el país más grande del mundo sin ningún río permanente."],"L251214878":["Armenia","Fue el primer país en adoptar el cristianismo como religión oficial, en el año 301.","Ereván"],"L150683172":["Azerbaiyán","Es la tierra del fuego: el gas natural arde en el suelo desde hace milenios.","Bakú"],"L832206185":["Baréin","El nombre quiere decir “dos mares”."],"L47635703":[0,"Está en el mayor delta del mundo."],"L364303357":["Brunéi","El sultán vive en el mayor palacio residencial del mundo."],"L65827963":["Bután","Mide la Felicidad Nacional Bruta y absorbe más carbono del que emite.","Timbu"],"L860046099":["Camboya","Angkor Wat, el mayor monumento religioso del mundo, aparece en la bandera.","Nom Pen"],"L559054237":["Kazajistán","Es el país más grande sin salida al océano. Las manzanas surgieron allí.","Astaná"],"L609829649":[0,"Es enorme, pero adopta un solo huso horario.","Pekín"],"L99140045":["Singapur","La venta de chicle está prohibida.","Singapur"],"L981356652":["Corea del Norte","Tiene un hotel de 105 pisos que nunca abrió.","Pionyang"],"L822794273":["Corea del Sur","Es la tierra del K-pop y del alfabeto hangul, creado por un rey.","Seúl"],"L2274348":["Emiratos Árabes Unidos","Tiene el edificio más alto del mundo, con 828 metros."],"L339164948":[0,"Tiene más de 7.600 islas."],"L570008854":["Georgia","Tiene los vestigios de vino más antiguos del mundo, de 8.000 años.","Tiflis"],"L424626752":["Yemen","El café moca lleva el nombre de uno de sus puertos.","Saná"],"L524388447":["India","Es el país más poblado del mundo y la tierra del ajedrez.","Nueva Delhi"],"L91982283":["Indonesia","Tiene más de 17 mil islas y el lagarto más grande del mundo, el dragón de Komodo.","Yakarta, con un traslado en curso a Nusantara"],"L434322460":["Irán","Produce cerca del 90% del azafrán del mundo.","Teherán"],"L350958057":["Irak","Fue allí, en la antigua Mesopotamia, donde nació la escritura.","Bagdad"],"L351883538":[0,"Parte de la costa del mar Muerto, el punto más bajo en tierra firme, está allí.","Jerusalén, estatus que buena parte del mundo no reconoce"],"L697557191":["Japón","Tiene la monarquía hereditaria más antigua en actividad.","Tokio"],"L818459158":["Jordania","Petra, la ciudad tallada en la roca, está allí.","Amán"],"L443737421":[0,"Tiene la moneda de mayor valor del mundo.","Ciudad de Kuwait"],"L163614707":[0,"Es el país más bombardeado de la historia, por habitante.","Vientián"],"L367717542":[0,"Tiene un cedro en la bandera.","Beirut"],"L504898002":["Malasia","El trono cambia de manos cada cinco años, entre nueve sultanes."],"L287226177":[0,"Es el país más plano del mundo, con una altitud media de 1,5 metros."],"L21066041":["Mongolia","Es el país con menos gente por km². Tiene más caballos que habitantes.","Ulán Bator"],"L129091089":["Myanmar","Tiene más de 2.000 templos antiguos en la llanura de Bagan.","Naipyidó"],"L9709879":[0,"Tiene la única bandera nacional que no es rectangular ni cuadrada.","Katmandú"],"L271863344":["Omán","Es famoso por el olíbano, el incienso de los reyes magos."],"L462492158":["Pakistán","Cose buena parte de las pelotas de fútbol del mundo. Tiene el K2."],"L81611818":[0,"Jericó es una de las ciudades habitadas desde hace más tiempo en el mundo.","Jerusalén Este, reivindicada; el gobierno está en Ramala"],"L391870012":[0,"Organizó el Mundial de 2022, en noviembre y diciembre."],"L923327003":["Kirguistán","La epopeya de Manás tiene cerca de medio millón de versos.","Biskek"],"L1067949886":["Siria","La capital es una de las ciudades habitadas desde hace más tiempo en el mundo."],"L345459326":[0,"Es el mayor origen de la canela verdadera."],"L1064067305":["Tayikistán","Las montañas ocupan más del 90% del territorio.","Dusambé"],"L764406645":["Tailandia","La capital tiene el nombre de ciudad más largo del mundo, con 168 letras.","Bangkok"],"L812316794":["Taiwán","Es la tierra del té con perlas de tapioca y de los chips más avanzados.","Taipéi"],"L979001145":["Timor Oriental","Fue el primer país en nacer en el siglo XXI, en 2002.","Dili"],"L253031581":["Turkmenistán","Tiene un cráter de gas que arde desde los años 1970, la Puerta del Infierno.","Asjabad"],"L375244471":["Turquía","Su mayor ciudad está en dos continentes.","Ankara"],"L229679147":["Uzbekistán","Samarcanda fue parada de la Ruta de la Seda. Lo rodean solo países sin litoral.","Taskent"],"L837276854":["Vietnam","Tiene la cueva más grande del mundo, la Son Doong."],"L168238672":["Albania","Tiene más de 100 mil búnkeres esparcidos por el país."],"L517857845":["Alemania","Tiene más de 300 tipos de pan.","Berlín"],"L290642407":[0,"Tiene dos jefes de Estado, y ninguno es andorrano.","Andorra la Vieja"],"L634585625":["Austria","Es la tierra de Mozart y del cruasán, que nació como kipferl."],"L368488557":["Bielorrusia","Alberga buena parte del último bosque primitivo de las llanuras europeas."],"L1044067911":[0,"Es la tierra de Tintín, de los Pitufos y, dicen, de las papas fritas.","Bruselas"],"L367246674":["Bosnia y Herzegovina","El puente de Mostar se reconstruyó con piedras de la misma cantera del siglo XVI."],"L906127782":["Bulgaria","Mover la cabeza de lado a lado allí quiere decir sí. Es la cuna del alfabeto cirílico.","Sofía"],"L227499362":[0,"Es la isla donde, en la mitología, nació Afrodita.","Nicosia"],"L189648509":["Croacia","Es el origen de la corbata."],"L119932573":[0,"Es la tierra de Lego. La bandera es la más antigua todavía en uso."],"L475278129":["Eslovaquia","La capital hace frontera con dos países."],"L742318014":["Eslovenia","Es el único país con “love” en su nombre, en inglés. Los bosques cubren más de la mitad."],"L871221594":["España","El himno nacional no tiene letra.","Madrid"],"L880807235":["Estonia","Fue el primer país en votar por internet en una elección nacional.","Tallin"],"L998879419":["Finlandia","Tiene más de 2 millones de saunas para 5,6 millones de habitantes.","Helsinki"],"L33580720":["Francia","Es el país con más husos horarios, por sus territorios. Son 12.","París"],"L768372139":["Grecia","Es la cuna de los Juegos Olímpicos. Tiene cerca de 6.000 islas e islotes."],"L392216812":["Hungría","Es la tierra del cubo de Rubik.","Budapest"],"L938302768":[0,"Es el único país con un instrumento musical como símbolo nacional, el arpa.","Dublín"],"L787901553":["Islandia","La guía telefónica va por nombre de pila, ya que casi nadie tiene apellido de familia.","Reikiavik"],"L520521227":["Italia","Es el país con más sitios del patrimonio mundial de la Unesco."],"L101574839":[0,"Declaró su independencia en 2008, reconocida por cerca de la mitad del mundo."],"L737879650":["Letonia","El primer árbol de Navidad decorado, dicen, se armó en la capital, en 1510."],"L567078117":[0,"Es uno de los dos países rodeados solo por países sin litoral."],"L51875997":["Lituania","Fue la primera república soviética en declarar su independencia, en 1990.","Vilna"],"L616422753":[0,"Fue el primer país con transporte público gratuito, en 2020."],"L624940230":["Macedonia del Norte","Es la tierra natal de la Madre Teresa. Cambió de nombre en 2019.","Skopie"],"L935940709":[0,"Tiene templos de piedra más antiguos que las pirámides.","La Valeta"],"L315440262":["Moldavia","Tiene la bodega más grande del mundo, con 200 km de túneles.","Chisináu"],"L976521030":["Mónaco","Es más pequeño que muchos parques urbanos, con cerca de 2 km².","Mónaco"],"L793710613":[0,"El nombre quiere decir “monte negro”. Tiene uno de los cañones más profundos de Europa."],"L935402186":[0,"Es el país que ganó más medallas en los Juegos Olímpicos de Invierno."],"L674823256":["Países Bajos","Tiene más bicicletas que gente. Cerca de un cuarto está bajo el nivel del mar.","Ámsterdam, con el gobierno en La Haya"],"L460761555":["Polonia","Es la tierra de Marie Curie, de Chopin y de Copérnico.","Varsovia"],"L930504089":[0,"Es el mayor productor de corcho del mundo."],"L230579976":[0,"Los sellos no llevan el nombre del país: fue quien los inventó."],"L192932426":["Chequia","Es donde más cerveza se bebe por persona."],"L1016714621":["Rumania","El parlamento es el edificio más pesado del mundo.","Bucarest"],"L634882707":["Rusia","Tiene 11 husos horarios y el lago más profundo del mundo, el Baikal.","Moscú"],"L285821035":[0,"Se la considera la república más antigua del mundo, del año 301."],"L31741585":["Serbia","Es la tierra de Novak Djokovic y uno de los grandes productores de frambuesa."],"L586626935":["Suecia","Es el país con más islas del mundo, más de 220 mil."],"L864787097":["Suiza","Tiene refugios antinucleares para toda la población."],"L64918367":["Ucrania","Tiene la estación de metro más profunda de Europa, a 105 metros."],"L303325369":["Ciudad del Vaticano","Es el país más pequeño del mundo, con 0,44 km².","la propia Ciudad del Vaticano"],"L1001887674":["Australia","Es el único país que ocupa un continente entero. Tiene más canguros que gente.","Canberra"],"L247494363":["Fiyi","Ganó el primer oro olímpico de la historia en rugby siete, en Río, en 2016."],"L13176631":["Islas Marshall","El atolón de Bikini, que dio nombre al bikini, está allí."],"L363161934":["Islas Salomón","Parte de la población tiene piel oscura y cabello naturalmente rubio."],"L659586983":[0,"Es el único país presente en los cuatro hemisferios.","Tarawa Sur"],"L313334746":["Micronesia","En la isla de Yap, el dinero tradicional son discos de piedra de hasta 4 toneladas."],"L382329717":[0,"Es el país insular más pequeño del mundo, con 21 km².","!No tiene capital oficial; el gobierno está en Yaren."],"L981189053":["Nueva Zelanda","Fue el primer país en dar el voto a las mujeres, en 1893."],"L977155068":["Palaos","Tiene un lago lleno de medusas que no pican."],"L364855578":["Papúa Nueva Guinea","Es el país con más lenguas del mundo, más de 800.","Puerto Moresby"],"L256496285":[0,"Se saltó un día entero en 2011, al cambiar de lado en la línea de la fecha."],"L846290979":[0,"Es la única monarquía del Pacífico que nunca fue colonia."],"L288359086":[0,"Gana dinero con las direcciones de internet terminadas en .tv."],"L1018869740":[0,"Es una de las cunas del bungee: allí se salta de torres con lianas en los pies."],"L962189109":[0,"Sus árboles dividivi crecen inclinados por el viento."],"L779729839":["Anguila","Saca provecho de las direcciones de internet terminadas en .ai."],"L319705066":["Islas Åland","Está desmilitarizada desde el siglo XIX."],"L400690527":[0,"Quienes nacen allí son nacionales, pero no ciudadanos automáticos, del país al que pertenece."],"L419347864":["San Bartolomé","Tiene una de las pistas de aterrizaje más cortas y temidas del mundo."],"L310973583":[0,"Da nombre al triángulo de los misterios y a los pantalones cortos."],"L858995634":["Caribe Neerlandés","Reúne tres islas, una de ellas con la pista comercial más corta del mundo."],"L935816789":["Islas Cocos","Solo dos de sus 27 islas están habitadas."],"L460464473":["Islas Cook","Lleva el nombre del capitán que exploró el Pacífico."],"L1063159757":["Curazao","Da nombre al licor azul de naranja."],"L983174415":["Isla de Navidad","Millones de cangrejos rojos cruzan la isla rumbo al mar cada año."],"L780743099":["Islas Caimán","Tiene más empresas registradas que habitantes."],"L545345804":["Sáhara Occidental","Es la mayor área del mundo sin estatus político resuelto."],"L915714161":["Islas Malvinas","Tiene cerca de 100 ovejas por cada habitante, además de los pingüinos."],"L632834999":["Islas Feroe","Tiene más ovejas que gente y un túnel submarino con rotonda."],"L656110277":[0,"Victor Hugo terminó “Los miserables” en el exilio, allí."],"L872257191":[0,"Tiene los únicos monos salvajes de Europa."],"L1026757546":[0,"Las dos islas principales, juntas, parecen una mariposa."],"L1030975546":["Groenlandia","Es la isla más grande del mundo. El hielo cubre cerca del 80%."],"L317132771":["Guayana Francesa","De allí despegan los cohetes europeos, en Kourou.","Cayena"],"L87414379":[0,"Está cerca de la fosa de las Marianas, el punto más hondo de los océanos.","Agaña"],"L989677463":[0,"Tiene más rascacielos que cualquier otra ciudad."],"L347681410":["Isla de Man","Tiene gatos sin cola y la carrera de motos más peligrosa del mundo."],"L502629140":[0,"Es el origen de la vaca lechera del mismo nombre."],"L28617199":["Macao","Factura más con casinos que Las Vegas."],"L836656480":["San Martín","Comparte una isla pequeña con otro territorio, sin puesto de frontera."],"L43185406":["Islas Marianas del Norte","De Tinian despegaron los aviones de las bombas atómicas, en 1945."],"L334559694":[0,"Más de la mitad de la isla es zona de exclusión por el volcán.","Brades, de hecho; Plymouth quedó sepultada por un volcán"],"L95960755":[0,"Es la tierra natal de la emperatriz Josefina, mujer de Napoleón."],"L8172657":[0,"Tiene una de las mayores lagunas de arrecife del mundo."],"L561735845":["Nueva Caledonia","Tiene una de las mayores reservas de níquel y un manglar en forma de corazón."],"L40372547":["Isla Norfolk","Buena parte de los habitantes desciende de los amotinados del Bounty."],"L1073686767":[0,"Es uno de los mayores atolones de coral elevados del mundo."],"L432900083":["Islas Pitcairn","Tiene unos 50 habitantes, la menor población de un territorio."],"L342896960":["Puerto Rico","Es la tierra de la piña colada, de Ricky Martin y de Bad Bunny."],"L658240794":["Polinesia Francesa","Tiene Bora Bora y un área marítima del tamaño de Europa."],"L108412407":["Reunión","Tiene uno de los volcanes más activos del mundo."],"L947904609":["Santa Elena, Ascensión y Tristán de Acuña","Fue donde Napoleón murió exiliado, en 1821."],"L323015513":[0,"Guarda la bóveda mundial de semillas, dentro de una montaña helada."],"L594356610":["San Pedro y Miquelón","Fue depósito de licor durante la ley seca."],"L733258634":[0,"Los aviones pasan a pocos metros de los bañistas en la playa de Maho."],"L242954942":["Islas Turcas y Caicos","El nombre viene de un cactus que parece llevar un fez."],"L940819467":[0,"Genera casi toda su electricidad con el sol.","!No tiene capital: la sede del gobierno rota entre los tres atolones."],"L815428206":["Islas Vírgenes Británicas","Reúne cerca de 60 islas y es uno de los destinos preferidos de los veleros."],"L867061636":["Islas Vírgenes de los Estados Unidos","Es el único lugar bajo la bandera de su país donde se maneja por la izquierda."],"L364971403":["Wallis y Futuna","Tres reyes tradicionales todavía comparten el poder local."]};
const trad=(l,k)=>{for(const m of l){const t=TR[k+m.i];if(!t)continue;if(t[0]){m.al=[m.n,...m.al||[]];m.n=t[0]}if(t[1])m.f=t[1];if(t[2])m.cap=t[2];if(t[3])m.g=t[3]}};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("es-AR"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MODO='paises-e-territorios',LUGAR=true; // LUGAR: a resposta é o próprio país ou território
const UF={A:'África',N:"América del Norte",S:"América del Sur",I:"Asia",E:'Europa',O:"Oceanía"}; // continentes; Norte inclui Central e Caribe
const HUE={A:[41,86],N:[13,76],S:[146,45],I:[334,66],E:[266,52],O:[178,52]},TONS=[56,43,68,50,75,37,62];
const cor=m=>m.h?`hsl(${m.h[0]} ${m.h[1]}% ${m.h[2]}%)`:m.v||(m.v=`hsl(${HUE[m.c][0]} ${HUE[m.c][1]}% ${TONS[m.x%7]}%)`);
const tint=c=>`hsl(${HUE[c][0]} ${HUE[c][1]}% 56%)`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const ABBR={s:'sao',sta:'santa',st:'saint',rep:'republica',i:'ilha',is:'ilhas',us:'us',eua:'eua'};
const words=s=>fold(s).replace(/&/g,' e ').replace(/['’ʻ.]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').filter(Boolean).map(w=>ABBR[w]||w);
const norm=s=>words(s).join('');
// sem o artigo ou a palavra genérica da frente: "a China", "língua portuguesa" não, "idioma russo" sim
const limpa=s=>s.replace(/^\s*(o|a|os|as|the)\s+(?=\S{3})/i,'').replace(/^\s*(pa[ií]s|idioma|l[ií]ngua|moeda|religi[aã]o|igreja)\s+(d[aeo]s?\s+)?(?=\S{2})/i,'').replace(/\s+(language|currency|religion)\s*$/i,'');
let M=[],P=[],PC=new Map(),byId=new Map(),names=new Map(),outros=new Map();
function find(q){const f=limpa(q),v=/l[ií]ngua/i.test(q)?[f.replace(/esa$/i,'es'),f.replace(/a$/i,'o'),f.replace(/a$/i,'')]:[];for(const s of [q,f,...v]){const l=names.get(norm(s));if(l)return l}return null}
function parte(q){const W=words(limpa(q));return W.join('').length<3?0:M.filter(m=>m.w.some(t=>t.some((_,i)=>W.every((x,j)=>x===t[i+j])))).length}
function comeco(q){const W=words(limpa(q));return W.join('').length<3?[]:M.filter(m=>m.w.some(t=>t.length>W.length&&W.every((x,i)=>x===t[i])))}
const FORA=new Set('Inglaterra,England,Escócia,Scotland,País de Gales,Gales,Wales,Irlanda do Norte,Northern Ireland,Tibete,Tibet,Curdistão,Kurdistan,Catalunha,Catalonia,Havaí,Hawaii,Somalilândia,Somaliland,Transnístria,Transnistria,Abecásia,Abkhazia,Ossétia do Sul,South Ossetia,Chipre do Norte,Northern Cyprus,Antártida,Antarctica,Açores,Azores,Madeira,Canárias,Canary Islands,Sicília,Zanzibar,Chechênia,Crimeia,Alasca,Bali,Tasmânia,Córsega'.split(',').map(norm));
const RAMO=new Set('cristianismo,cristã,cristão,cristãos,christianity,christian,islamismo,islã,islam,islâmica,muçulmana,muçulmano,muçulmanos,muslim,ortodoxas'.split(',').map(norm));
function near(q){ // uma letra de diferença
  const k=norm(limpa(q));if(k.length<4)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const [n,l] of names)if(n.length>3&&one(n,k)&&l.some(inn))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='mundo-tudo-v1';
let scope='';
try{const u=localStorage.getItem(KEY+'-area');if(UF[u])scope=u}catch{}
const inn=(m,s=scope)=>!s||(LUGAR?m.c===s:m.l.some(p=>p.c===s)); // resposta dentro do continente escolhido
const inP=(p,s=scope)=>p.R.length&&(!s||(LUGAR?p.R[0].c===s:p.c===s));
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
  colecao:'jogos/paises-e-territorios/pessoas',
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
let W=0,H=0,D=1,V={k:1,x:0,y:0},land,neutro,litoral,globo,col={},anim=null,pulses=[],queued=false;
// projeção Equal Earth centrada em 11° L: mantém as áreas em proporção
const X=x=>x/1e4,Y=y=>-y/1e4;
function proj(lo,la){const R=637.1007,t=Math.asin(Math.sqrt(3)/2*Math.sin(la*Math.PI/180)),a=t*t,b=a*a*a,l=((lo-11+540)%360-180)*Math.PI/180;return[R*2*Math.sqrt(3)*l*Math.cos(t)/(3*(9*.003796*a*b+7*.000893*b-3*.081106*a+1.340264)),-R*t*(.003796*a*b+.000893*b-.081106*a+1.340264)]}
function ring(p,r){r.forEach((c,i)=>i?p.lineTo(X(c[0]),Y(c[1])):p.moveTo(X(c[0]),Y(c[1])))}
function poly(g){const p=new Path2D();(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(a=>a.forEach(r=>{ring(p,r);p.closePath()}));return p}
function lines(g){const p=new Path2D();g.coordinates.forEach(r=>ring(p,r));return p}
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
const BR={x0:-1700,x1:1700,y0:-815,y1:650};
const AREA={A:[-18,38,52,-35],N:[-128,62,-56,7],S:[-82,13,-34,-55],I:[27,54,146,-10],E:[-24,71,52,34],O:[113,20,186,-47]};
const caixa=c=>{const[a,b,d,e]=AREA[c],l=[];for(let i=0;i<=8;i++){l.push(proj(a,b+(e-b)*i/8),proj(d,b+(e-b)*i/8))}const x=l.map(p=>p[0]),y=l.map(p=>p[1]);return{x0:Math.min(...x),x1:Math.max(...x),y0:Math.min(...y),y1:Math.max(...y)}};
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),60);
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
// respostas acertadas de um lugar; com mais de uma, o lugar fica listrado
const certas=(p,s=scope)=>p.R.filter(m=>has.has(m.id)&&(s===null||inn(m,s)));
const listras=new Map();
function tinta(c,l,k){
  if(l.length===1)return cor(l[0]);
  const key=l.map(m=>m.id).join();let t=listras.get(key);
  if(!t){const e=document.createElement('canvas'),w=10;e.width=w*l.length;e.height=8;const g=e.getContext('2d');l.forEach((m,i)=>{g.fillStyle=cor(m);g.fillRect(i*w,0,w,8)});t=c.createPattern(e,'repeat');listras.set(key,t)}
  t.setTransform(new DOMMatrix().rotate(45).scale(.62/k));return t;
}
const pinta=(p,k)=>Math.max(p.b.x1-p.b.x0,p.b.y1-p.b.y0)*k<(k<.2?3.5:8),raio=k=>Math.max(k<.2?1.4:2,Math.min(6,1.7+k*1.5)); // lugar pequeno demais vira ponto
function mapa(c,k,s,vis,f=1){
  const P1=P.filter(p=>vis(p));
  c.lineJoin='round';
  c.fillStyle=col.land;for(const p of P1){c.globalAlpha=inP(p,s)?1:.3;c.fill(p.path,'evenodd')}
  c.globalAlpha=.3;c.fill(neutro,'evenodd');
  for(const p of P1){const l=certas(p,s);if(!l.length)continue;c.globalAlpha=inP(p,s)?1:.22;c.fillStyle=tinta(c,l,k/f);c.fill(p.path,'evenodd')}
  c.globalAlpha=s?.55:1;c.strokeStyle=col.line;c.lineWidth=f*Math.min(1.4,.45+k/5)/k;c.stroke(litoral);
  c.globalAlpha=1;const r=f*raio(k/f)/k;
  for(const t of [0,1])for(const p of P1){
    if(!pinta(p,k/f)||!p.R.length)continue;const l=certas(p,s);if(!!l.length!==!!t||(!t&&LUGAR&&p.R[0].l[0]!==p))continue;
    c.globalAlpha=inP(p,s)?1:.25;const x=p.b.cx,y=p.b.cy;
    if(!t){c.beginPath();c.arc(x,y,r*.8,0,7);c.fillStyle=col.land;c.fill();c.strokeStyle=col.line;c.lineWidth=f/k;c.stroke();continue}
    l.forEach((m,i)=>{c.beginPath();c.moveTo(x,y);c.arc(x,y,r,i/l.length*2*Math.PI-1.57,(i+1)/l.length*2*Math.PI-1.57);c.closePath();c.fillStyle=cor(m);c.fill()});
    c.beginPath();c.arc(x,y,r,0,7);c.strokeStyle=col.sea;c.lineWidth=.8*f/k;c.stroke();
  }
  c.globalAlpha=1;
}
function paint(now){
  queued=false;if(!land)return;if(anim)anim(now);
  const c=cx,k=V.k,vis=p=>{const b=p.q;return b.x1*k+V.x>-9&&b.x0*k+V.x<W+9&&b.y1*k+V.y>-9&&b.y0*k+V.y<H+9};
  c.setTransform(D,0,0,D,0,0);const G0=c.createRadialGradient(W*.75,H*.2,0,W*.75,H*.2,Math.hypot(W,H)*.8);G0.addColorStop(0,col.sea2);G0.addColorStop(1,col.sea);c.fillStyle=G0;c.fillRect(0,0,W,H);
  c.setTransform(D*k,0,0,D*k,D*V.x,D*V.y);
  c.globalAlpha=.45;c.fillStyle=col.viz;c.fill(globo);c.globalAlpha=1;
  mapa(c,k,scope,vis);
  pulses=pulses.filter(p=>now-p.t<1500);
  for(const u of pulses){const f=Math.max(0,(now-u.t)/1500);c.globalAlpha=1-f;c.fillStyle=col.ink;for(const p of u.m.l)if(vis(p))c.fill(p.path,'evenodd')}
  c.globalAlpha=1;c.setTransform(D,0,0,D,0,0);
  for(const u of pulses){const f=Math.max(0,(now-u.t)/1500);c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineWidth=2.5;for(const p of u.m.l)if(u.m.l.length<9||pinta(p,k)){c.beginPath();c.arc(p.b.cx*k+V.x,p.b.cy*k+V.y,(u.m.l.length>1?4:8)+(u.m.l.length>1?18:44)*(1-(1-f)**2),0,7);c.stroke()}}
  c.globalAlpha=1;
  if(anim||pulses.length)draw();
}
function size(){
  if(!M.length)return void(W=0);
  const o=W&&{x:(W/2-V.x)/V.k,y:(H/2-V.y)/V.k,fit:V.k/home().k};
  W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;
  if(!o||o.fit<1.02)V=home();else{V.x=W/2-V.k*o.x;V.y=H/2-V.k*o.y}
  draw();
}
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.7,Math.min(150,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
const go=m=>{const l=m.l.filter(p=>!scope||inP(p)),b={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const p of LUGAR?[m.l[0]]:l){b.x0=Math.min(b.x0,p.b.x0);b.y0=Math.min(b.y0,p.b.y0);b.x1=Math.max(b.x1,p.b.x1);b.y1=Math.max(b.y1,p.b.y1)}const q=Math.max(30,(b.x1-b.x0)*.25,(b.y1-b.y0)*.25);fly(target({x0:b.x0-q,x1:b.x1+q,y0:b.y0-q,y1:b.y1+q},14));pulses.push({m,t:performance.now()+300})};
function at(x,y){ // pontos dos lugares pequenos primeiro, depois as áreas
  const k=V.k,u=(x-V.x)/k,v=(y-V.y)/k;let best=null,bd=(raio(k)+4)/k;
  for(const p of P)if(inP(p)&&pinta(p,k)&&(!LUGAR||p.R[0].l[0]===p||has.has(p.R[0].id))){const e=Math.hypot(u-p.b.cx,v-p.b.cy);if(e<bd){bd=e;best=p}}
  if(best)return best;cx.setTransform(1,0,0,1,0,0);
  return P.find(p=>inP(p)&&u>=p.q.x0&&u<=p.q.x1&&v>=p.q.y0&&v<=p.q.y1&&cx.isPointInPath(p.path,u,v,'evenodd'));
}
const hab=n=>n>=1e6?(n/1e6).toLocaleString("es-AR",{maximumFractionDigits:1})+" M hab.":n>=1e4?fmt(Math.round(n/1e3))+' mil hab.':fmt(n)+' hab.';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  const l=certas(m),n=m.R.length-l.length;
  if(LUGAR){const a=m.R[0];t.innerHTML=l.length?`<b>${esc(a.n)}</b>${a.l[0]===m?UF[m.c]+', '+hab(m.p):esc(m.n)+", territorio"}`:`<b>Falta descubrir</b>${UF[a.c]}, ${hab(a.p)}`}
  else t.innerHTML=`<b>${esc(m.n)}</b>${l.map(a=>esc(a.n)).join(', ')}${n?(l.length?'. ':'')+(l.length||n>1?(n>1?'Faltan ':'Falta ')+n:"Falta descubrir"):''}`;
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
const ART='los',UM="lugar",UNS="lugares",NOTA=["Tu mapa está en blanco. Empieza por lo que ya sabes.", "Son 197 países y 46 territorios habitados, cada uno con su nombre.", " Valen los nombres en español, inglés, portugués y en la lengua del lugar, con o sin acento."];
const puxa=v=>{const a=document.querySelector('aside');a.classList.toggle('aberto',v);a.scrollTop=0;$('puxa').setAttribute('aria-expanded',a.classList.contains('aberto'))};
$('puxa').onclick=()=>puxa();$('body').addEventListener('click',e=>{if(e.target.closest('[data-go]'))puxa(false)});

const row=(id,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${UF[id]?tint(id):cor(byId.get(id))}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=LUGAR?(a,b)=>b.p-a.p:(a,b)=>b.l.length-a.l.length||a.n.localeCompare(b.n,"es"),lado=m=>LUGAR?hab(m.p):m.l.length===1?'1 lugar':m.l.length+' lugares';
const inicial=s=>s.replace(/^((?:Territorio de(?: la|Chapada d[aeo]s?|Canal de(?: la)?|Estreito d[aeo]|Deserto d[aeo]|Serra d[aeo]s?|Óblast(?: de)?|Canato d[aeo]|Cidade d[aeo]|Laguna de los|Desierto del?|Mar d[aeo]s?|Golfo d[aeo]|Canal d[aeo]|Lagoa d[ao]s|Reino d[aeo]|Nascentes do|Praça d[aeo]|Barra d[aeo]|Cristianismo|Rio d[ao]s?|Baía d[aeo]|Vila d[aeo]|Río de las?|Estrecho de|Territorios|Engenheiro|Golfo del?|Reino del?|Pastizales|Religiones|Kanato de|Isla del?|Ciudad de|República|Estado de|Macedonia|Floresta|Marechal|Mar del?|Bahía de|Iglesias|Costa de|Alemania|Carolina|Virginia|Império|Estados|Senador|Imperio|Criollo|Krai de|Vietnam|Oceano|Grande|Reinos|Campos|Parque|Cidade|Jardim|Océano|Laguna|Bosque|Ciudad|Países|Franco|Corona|Chelín|Florín|Dírham|Kuacha|Guinea|Dakota|Serra|Santa|Santo|Porto|Campo|Praça|Selva|Islas|Nuevo|Nueva|Dólar|Libra|Dinar|Rupia|Rublo|Manat|Islam|Papúa|Corea|Lago|Vila|Nova|Port|Alto|Gran|Isla|Baja|Alta|Peso|Rial|Rio|Mar|São|Bom|Boa|Río|San|Sri|Won|Som|Leu|l)?|El) )?(.).*/,'$1$2…');
// população e área dos lugares já pintados, e do total em jogo
function soma(s){const pool=P.filter(p=>inP(p,s)),got=pool.filter(p=>certas(p,s).length),f=(l,k)=>l.reduce((t,p)=>t+p[k],0);return{p:f(got,'p')/f(pool,'p'),k:f(got,'k')/f(pool,'k')}}
const pcm=x=>x?(100*x).toLocaleString("es-AR",{maximumFractionDigits:x<.1?2:1})+'%':'0%';
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(m=>inn(m)),pool=M.filter(m=>inn(m)),t=soma(scope);
  $('cnt').textContent=got.length;$('tot').textContent='de '+pool.length+' '+(pool.length>1?UNS:UM);
  $('pct').innerHTML=`<b>${pcm(t.p)}</b> de la población, <b>${pcm(t.k)}</b> del territorio`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=NOTA.map(x=>`<p class="note">${x}</p>`).join('');
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"es"));
      h='<div class="bar">'+[['rec',"Recientes"],['pop',LUGAR?"Población":'Lugares'],['az','A a Z']].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,esc(m.n),lado(m))).join('');
    }
  }else if(tab==='uf'){
    h=Object.keys(UF).map(u=>{const t=M.filter(m=>inn(m,u)),n=t.filter(m=>has.has(m.id)).length;return row(u,n===t.length,UF[u],`${n} de ${t.length}`,`<u><s style="width:${100*n/t.length}%"></s></u>`)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by);
    h=l.length?`<p class="note">Lo que todavía falta, ${LUGAR?"del más poblado al menos":"del más extendido al menos"}, con la primera letra.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Ocultar nombres":"Mostrar nombres"}</button></div>`+l.map(m=>row(m.id,0,esc(spoil?m.n:inicial(m.n)),lado(m))).join(''):"<p class=\"note\">No falta nada. Completaste el mapa.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}else if(b.dataset.sortuf){sortUF=b.dataset.sortuf;ui();$('body').scrollTop=0}
  else if(UF[b.dataset.go])setScope(b.dataset.go);else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(m.n);tell(m)}}
};

const pick=$('scope');
pick.insertAdjacentHTML('beforeend',Object.keys(UF).map(u=>`<option value="${u}">${UF[u]}</option>`).join(''));
const hint=()=>{pick.value=scope;$('sc').dataset.s=(x=>({'Todo el país':'Todo','Toda la ciudad':'Todo','Todo el mundo':'Mundo','América del Norte':'A. Norte','América del Sur':'A. Sur','Mares y océanos':'Mares','Parques nacionales':'Parques','Centro-Oeste':'C.-Oeste','Entre el centro y el oeste':'Medio','Islas y distritos':'Distritos','Centro y sur':'Centro','Centro y oeste':'Centro','Sur e islas':'Sur','Irlanda del Norte':'Irl. Norte','Avenida Itália':"Italia",'Medio Oeste':'M. Oeste','Extremo Oriente':'Ext. Or.'}[x]||x.replace(/^(Zona|Año) /,'')))(scope?UF[scope]:'Todo el mundo')};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u&&tab==='uf')tab='list';
  ui();fly(home());{const n=M.filter(m=>inn(m)).length;say(u?`Solo ${UF[u]}: ${n} ${n>1?UNS:UM}.${u==='O'?" Parte de las islas del Pacífico queda en el extremo izquierdo del mapa.":''}`:"Todo el mundo.")};
}
pick.onchange=()=>{setScope(pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
function tell(m){const t=[m.k0?(m.k0[0]==='!'?m.k0.slice(1):`La capital es ${m.k0}.`):'',m.f||''].join(' ').trim();$('fact').textContent=t;$('fact').hidden=!t}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  if(!norm(q))return false;
  $('fact').hidden=true;
  let hit=find(q),l=comeco(q);const k=norm(limpa(q));
  if(hit&&hit.length>1){say(`“${q}” sirve para más de uno. Escribe el nombre completo.`,true);return false}
  if(!hit&&MODO==='religioes'&&RAMO.has(k)){say("¡Casi! Escribe la rama de esa religión.",true);return false}
  if(!hit&&!LUGAR&&l.length===1)hit=l;
  if(!hit){
    if(LUGAR&&outros.has(k))say(`${outros.get(k)} es un territorio. Aquí solo cuentan los países.`,true);
    else if(LUGAR&&FORA.has(k))say(`“${q}” forma parte de un país y no cuenta aquí.`,true);
    else if(parte(q)>1)say(`${parte(q)} ${UNS} tienen “${q}” en el nombre. Escribe el nombre completo.`,true);
    else say(l.length||near(q)?`¡Casi! ${l.length?"Escribe el nombre completo":`Revisa la ortografía de “${q}”`}.`:`No encontré “${q}” entre ${ART} ${UNS} de este mapa.`,true);
    return false;
  }
  const m=hit[0];
  if(!inn(m)){say(`${m.n} queda fuera de aquí. Estás jugando solo ${UF[scope]}.`,true);return false}
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n} ya está en el mapa.`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();say(has.size===M.length?`${m.n}. ¡Completaste el mapa!`:m.n+(l.some(x=>x!==m&&!has.has(x.id))?". Hay otro nombre parecido.":''))}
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
const LINK='ruiffilho.github.io/namedrop/paises-e-territorios';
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
  say("Países y territorios",q,top,body(34,600),'soft');
  const name=u?UF[u]:"Todo el mundo";let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say('de '+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say(pool.length>1?UNS:UM,q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u?caixa(u):BR,k=Math.min((w-2*q+(u?0:80))/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.rect(u?q-20:0,y0-12,u?w-2*q+40:w,y1-y0+24);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.globalAlpha=.45;c.fillStyle=col.viz;c.fill(globo);c.globalAlpha=1;mapa(c,k,u,()=>true,u?1.7:1.5);
  c.restore();
  // números em vidro
  const bw=(w-2*q-24)/2;
  [['p',"de la población"],['k',"del territorio"]].forEach(([key,t],i)=>{
    const x=q+i*(bw+24);c.beginPath();c.roundRect(x,sy,bw,172,28);c.fillStyle=col.glass;c.fill();c.strokeStyle=col.edge;c.lineWidth=2;c.stroke();
    say(pc(key),x+30,sy+76,cond(80));say(t,x+30,sy+116,body(30,600),'soft');
    c.beginPath();c.roundRect(x+30,sy+136,bw-60,18,9);c.fillStyle=col.rule;c.fill();
    const v=part(key);if(v>0){c.save();c.clip();c.fillStyle=u?tint(u):col.ink;c.fillRect(x+30,sy+136,Math.max(6,(bw-60)*v),18);c.restore()}
  });
  say(LINK,w/2,by+22,body(31,600),'soft','center');
  return new Promise((ok,no)=>e.toBlob(x=>x?ok(x):no(Error('imagem')),'image/png'));
}
const kSay=t=>$('k-msg').textContent=t,kName=()=>`paises-e-territorios${$('k-uf').value?'-'+fold(UF[$('k-uf').value]).replace(/ /g,'-'):''}.png`;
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
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Países y territorios",text:"¿Cuántos lugares sabes de memoria? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("No pude compartir desde aquí. Usa Descargar.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Imagen guardada.")}catch{kSay("La imagen no se guardó.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Imagen descargada.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Imagen copiada. Solo pégala.")}catch{kSay("El navegador no dejó copiar. Usa Descargar.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('../mundo/mundo.json?v=2');if(!r.ok)throw 0;
  const d=await r.json();trad(d.lugares,'L');const t=d.topo,T=t.objects.m.geometries,DL=new Map(d.lugares.map(x=>[x.iso,x])),V1=topojson.neighbors(T);
  const tudo=MODO==='paises-e-territorios';
  T.forEach((g,i)=>{const c=g.properties.c,x=DL.get(c),f=topojson.feature(t,g).geometry;if(!x){neutro=poly(f);return}
    const q={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const a of f.type==='Polygon'?[f.coordinates]:f.coordinates)for(const[u,v]of a[0]){q.x0=Math.min(q.x0,X(u));q.x1=Math.max(q.x1,X(u));q.y0=Math.min(q.y0,Y(v));q.y1=Math.max(q.y1,Y(v))}
    P.push({g:i,iso:c,n:x.n,c:x.c,p:x.p,k:x.k,path:poly(f),b:box(f),q,R:[]})});
  for(const p of P)PC.set(p.iso,p);
  if(LUGAR){
    for(const x of d.lugares){if(x.t&&!tudo){for(const s of [x.n,...x.al])outros.set(norm(s),x.n);continue}
      const p=PC.get(x.iso);M.push({id:x.i,n:x.n,al:x.al,c:x.c,p:x.p,k:x.k,f:x.f,k0:x.cap,l:[p],x:-1})}
    const D1=new Map(M.map(m=>[m.l[0].iso,m]));
    if(!tudo)for(const x of d.lugares)if(x.s)D1.get(x.s).l.push(PC.get(x.iso));
    // vizinhos nunca com o mesmo tom
    const dono=new Map();for(const m of M)for(const p of m.l)dono.set(p.g,m);
    for(const m of [...M].sort((a,b)=>b.k-a.k)){const u=new Set();for(const p of m.l){for(const j of V1[p.g]){const o=dono.get(j);if(o&&o!==m&&o.c===m.c)u.add(o.x)}}for(const o of M)if(o.x>=0&&o.c===m.c&&Math.hypot(o.l[0].b.cx-m.l[0].b.cx,o.l[0].b.cy-m.l[0].b.cy)<45)u.add(o.x);const l=[0,1,2,3,4,5,6],s=m.id%7;m.x=[...l.slice(s),...l.slice(0,s)].find(i=>!u.has(i))??s}
  }else M=d[MODO].map(x=>({id:x.i,cod:x.c,n:x.n[0].toUpperCase()+x.n.slice(1),al:x.al||[],h:x.h,f:x.f,l:x.l.map(c=>PC.get(c))}));
  for(const m of M){byId.set(m.id,m);m.w=[m.n,...m.al].map(words);for(const p of m.l)p.R.push(m);for(const s of [m.n,...m.al]){const k=norm(s),l=names.get(k)||[];if(!l.includes(m))l.push(m);names.set(k,l)}}
  litoral=lines(topojson.mesh(t,t.objects.m));globo=new Path2D();
  for(let i=0;i<=180;i+=2){const[x,y]=proj(-168.9999,i-90);i?globo.lineTo(x,y):globo.moveTo(x,y)}for(let i=180;i>=0;i-=2)globo.lineTo(...proj(190.9999,i-90));globo.closePath();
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
const mostra=()=>{const v=recs().t['paises-e-territorios'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['paises-e-territorios']||0;if(!velho||feito<velho){l.t['paises-e-territorios']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
