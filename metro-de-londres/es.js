document.documentElement.lang='es';document.title="Metro de Londres";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Mapa de la red de metro y trenes urbanos de Londres\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Metro de Londres</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Juegos</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Todo\"><select id=\"scope\" aria-label=\"Alcance\"><option value=\"\">Toda la red</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Línea o estación\" aria-label=\"Línea o estación\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Encender</button></form>\n    <div id=\"msg\" role=\"status\">Cargando el mapa…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Acercar\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Alejar\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"Ver toda la red\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Idioma\"><option value=\"pt\">PT</option><option value=\"en\">EN</option><option value=\"es\" selected>ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Abrir o cerrar la lista\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">de 419 estaciones</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Compartir mi mapa</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Entrar para guardar en la cuenta</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Salir</button><button class=\"lk\" id=\"c-del\">Eliminar cuenta</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Aciertos</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Líneas</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Faltan</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Deshacer</button><button class=\"btn\" id=\"reset\">Reiniciar</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">¿Borrar todo tu progreso, en todas las líneas?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancelar</button><button class=\"btn red\" id=\"yes\">Borrar</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">¿Encontraste un error?</button> <span id=\"saved\"></span> Vías y estaciones: <a href=\"https://github.com/oobrien/vis\">Oliver O'Brien</a> y OpenStreetMap (ODbL). Límites: ONS. Red de diciembre de 2026.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Entrar</h2>\n  <button id=\"l-google\" type=\"button\">Continuar con Google</button>\n  <form id=\"l-form\"><label>Correo electrónico<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Contraseña<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Entrar</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Crear cuenta</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Olvidé la contraseña</button><button class=\"lk\" id=\"l-close\" type=\"button\">Cerrar</button></div>\n  <small>Guardamos solo los datos de tu inicio de sesión (correo y, con Google, nombre y foto de perfil) y tus aciertos en los juegos. Puedes eliminar la cuenta cuando quieras.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Avisar de un error</h2><form id=\"e-form\"><label>¿Qué está mal? Si es un nombre que no se aceptó, escribe cuál.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Enviar</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancelar</button></div><small>Solo se envían el juego, el idioma y el último mensaje de la pantalla. Nada sobre ti.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">¡Mapa completo!</h2><p id=\"f-q\"></p><p id=\"f-p\">Acertaste todo.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Compartir</button><button class=\"btn\" type=\"button\" id=\"f-c\">Cerrar</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">¿Eliminar cuenta?</h2><p>Tu cuenta y tu progreso en todos los juegos se borrarán. No se puede deshacer.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancelar</button><button class=\"btn red\" id=\"d-yes\">Eliminar</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Compartir mapa</h2><button id=\"k-x\" aria-label=\"Cerrar\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Mapa de la tarjeta\"></select><select id=\"k-fmt\" aria-label=\"Formato\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Vista previa de la tarjeta\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Compartir</button><button class=\"btn\" id=\"k-down\">Descargar</button><button class=\"btn\" id=\"k-copy\" hidden>Copiar</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="metro-de-londres";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["¡Gracias! El aviso se envió.","No pude enviarlo. Inténtalo de nuevo."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('metro-de-londres'),idioma:S('es'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"1":"El nombre nació del apodo que un diario le dio al nombre antiguo, mucho más largo.","2":"Es la línea más larga del Underground, con 74 km.","3":"Dejó de ser un círculo cerrado en 2009, cuando pasó a ser una espiral.","4":"Es la línea del Underground con más estaciones: 60.","5":"Recién en 1990 pasó a ser una línea aparte.","6":"Homenajea los 25 años de reinado de la reina, celebrados en 1977.","7":"Es la más antigua del mundo: abrió en 1863, con trenes a vapor.","8":"Pese al nombre, es la que llega más al sur en el Underground.","9":"Llega al mayor aeropuerto del país desde 1977.","10":"Abrió en 1968 ya con conducción automática.","11":"Es la más corta del Underground: poco más de 2 km y solo dos estaciones.","12":"Abrió en 2022 y lleva el nombre de la reina, que la visitó días antes.","13":"Los trenes andan sin conductor desde la apertura, en 1987.","14":"Homenajea a la selección femenina inglesa, campeona europea de fútbol en 2022.","15":"Homenajea a un pequeño hospital que se volvió referencia en el cuidado de personas con VIH.","16":"Recuerda el barco que trajo inmigrantes del Caribe en 1948.","17":"Recuerda a los tejedores y la industria textil del este de la ciudad.","18":"Homenajea a las mujeres que lucharon por el derecho al voto.","19":"Tiene solo tres estaciones, en el extremo este.","24888832":"Es la estación del Underground más alejada del centro.","25039967":"El nombre viene de una antigua posada.","84321369":"Un mural recuerda a David Bowie, que nació en el barrio.","94314400":"Es la parada del estadio nacional de Inglaterra.","103502571":"El nombre recuerda a los frailes dominicos, que usaban capa negra.","165503841":"El oso de los libros infantiles recibió este nombre porque lo encontraron aquí.","184518457":"El vestíbulo se inspiró en el metro de Moscú.","211574172":"El torneo de tenis del mismo nombre existe desde 1877.","219082502":"Es la parada de la tienda Harrods.","227855396":"Es la parada de la Torre de Londres.","229811293":"Lleva el nombre de un palacio de vidrio que se incendió en 1936.","263607874":"Un túnel peatonal de 1902 pasa por debajo del río hasta la otra orilla.","290349757":"El andén 9¾ de Harry Potter fue recreado en la estación de tren.","297333785":"Es la más alta del Underground, a casi 150 metros sobre el mar.","349063899":"Está al lado de la arena O2, el antiguo Domo del Milenio.","360680752":"Es la calle donde vivía Sherlock Holmes, en el número 221B.","396359447":"Es la más profunda del Underground, a 58 metros de la superficie.","469659581":"Está junto a la catedral diseñada por Christopher Wren.","474062934":"Tiene la escalera mecánica más larga del Underground, con 60 metros.","487371787":"En la plaza de al lado se hacen los grandes estrenos de cine.","502387569":"Cambió de nombre en 1932 por el club de fútbol.","552744924":"Da nombre a un juego de radio británico famoso por no tener reglas claras.","581476060":"La escalera de emergencia tiene 193 peldaños, como un edificio de 15 pisos.","582613593":"El meridiano cero pasa por este barrio.","634525911":"Lleva el nombre de un velero de 1869, hoy un museo.","677401975":"Está al lado del Banco de Inglaterra.","692781217":"El puente antiguo se vendió en 1968 y se rearmó en Arizona.","702481623":"Está en un extremo del primer túnel del mundo bajo un río navegable, de 1843.","762219415":"El nombre viene de los Caballeros Templarios, antiguos dueños de la zona.","780492216":"La central de al lado aparece en la portada de un disco de Pink Floyd y hoy es un centro comercial.","787240611":"Es la más cercana al paso de cebra de los Beatles.","805678957":"Al lado está el parque de los Juegos Olímpicos de 2012.","831315057":"Está frente al Big Ben.","847293530":"Los rascacielos de hoy ocupan antiguos muelles.","850159301":"Mucha gente baja aquí por error: el paso de cebra de los Beatles está al otro lado de la ciudad.","883730120":"El jardín botánico de al lado es Patrimonio Mundial de la Unesco.","968800574":"Recuerda la batalla de 1815 en la que Napoleón fue derrotado.","972858393":"El aviso “Mind the gap” de aquí usa la voz de un actor ya fallecido, a pedido de su viuda.","1024307299":"El barrio es conocido por sus ferias y su música. Amy Winehouse vivió aquí.","1041861158":"Un túnel peatonal une la estación con los museos."};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("es-AR"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// cores oficiais; no tema escuro, as mais fechadas clareiam um pouco
const DARK={"1":"#cf7f22","4":"#23a04c","7":"#c73a86","8":"#dfe3e8","9":"#5a72ec","12":"#9a80d8","15":"#2a9fd6","16":"#ef5046","17":"#bd6496","19":"#9aa1a6","2":"#ee3a30"},LIGHT={"3":"#e0b900","5":"#e08aa0","11":"#63b39c","6":"#868c91"};
const night=()=>getComputedStyle(document.documentElement).colorScheme!=='light'&&(document.documentElement.dataset.theme==='dark'||document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
let nt=night();
const tint=n=>(nt?DARK:LIGHT)[n]||LN.get(n).c;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’.·]/g,'').trim();
const ABBR={saint:'st',rd:'road',pk:'park',sq:'square',terminals:'terminal',and:'and'};
const som=s=>s.replace(/ph/g,'f').replace(/th/g,'t').replace(/ck/g,'c').replace(/z/g,'s').replace(/y/g,'i').replace(/w/g,'v').replace(/(.)\1+/g,'$1');
const words=s=>fold(s).replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean).map(w=>som(ABBR[w]||w));
const limpa=s=>fold(s).replace(/^(a\s+|la\s+)?(estacao|estacion|estacio)\s+(d[aeo]s?\s+)?(?=\S)/,'').replace(/\s+(underground|tube|train|metro)?\s*(station|stop)$/,'');
const chave=s=>words(s).join('');
let M=[],LN=new Map(),ES=[],byId=new Map(),K=new Map(),KL=new Map();
const add=(k,m)=>{const l=K.get(k)||[];if(!l.includes(m))l.push(m);K.set(k,l)};
function part(q){ // pedaço do nome: "Gronchi", "Vila Natal"
  const W=words(limpa(q));if(!W.length||W.join('').length<4||/^(park|road|street|green|north|south|east|vest|high|hil|tovn|central|gardens|bridge|croydon|platja|sant|font|pont|pobla|fondo|avinguda|placa|doctor|ciutat)$/.test(W.join('')))return[];
  return ES.filter(m=>m.w.some(t=>t.some((_,i)=>W.every((x,j)=>x===t[i+j]))));
}
function look(q){
  const est=/^\s*(a\s+|la\s+)?estaci?[ao]|station\s*$/.test(fold(q)),k=chave(fold(q).replace(/^(a\s+|la\s+)?(linha|linea|line)\s*/,'').replace(/\s+line$/,'')),x=est?0:KL.get(k),e=K.get(chave(q))||K.get(chave(limpa(q)));
  if(x&&!(has.has(x.id)&&e))return{m:x,eh:e&&!has.has(e[0].id)};
  if(e)return e.length>1?{many:e.length}:{m:e[0],all:part(q)};
  const p=part(q);return p.length===1?{m:p[0],all:p}:p.length?{many:p.length}:null;
}
function near(q){ // uma letra de diferença
  const k=chave(limpa(q));if(k.length<4)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const n of [...K.keys(),...KL.keys()])if(one(n,k))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='metro-de-londres-v1';
const GR={"u":"Underground","o":"Overground","x":"Otros trenes"};let scope='';
try{const u=localStorage.getItem(KEY+'-area');if(u)scope=/^\d+$/.test(u)?+u:u}catch{}
const inn=m=>scope===''||(m.t?scope===m.id||scope===m.g:GR[scope]?m.l.some(n=>LN.get(n).g===scope):m.l.includes(scope));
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
  colecao:'jogos/metro-de-londres/pessoas',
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
let W=0,H=0,D=1,V={k:1,x:0,y:0},viz,col={},anim=null,pulses=[],queued=false;
const my=l=>-Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180000/Math.PI,X=l=>(l+0.12)*1000,Y0=my(51.51),Y=l=>my(l)-Y0;
const grow=(b,x,y)=>{b.x0=Math.min(b.x0,x);b.x1=Math.max(b.x1,x);b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y)},vazia=()=>({x0:1e9,y0:1e9,x1:-1e9,y1:-1e9});
function colors(){const e=document.createElement('i');document.body.append(e);for(const k of ['sea','sea2','land','viz','ink','inv','line','paint','flash','soft','glass','edge','rule']){e.style.color='var(--'+k+')';col[k]=getComputedStyle(e).color}e.remove()}
let BR={x0:-360,x1:460,y0:-410,y1:290};
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),40);
  const l=[[0,Math.max(t.offsetTop+t.offsetHeight,TEC()?130:small()?196:0)]];if(!small())l.push([t.offsetLeft+t.offsetWidth,0]);
  const[k,x,y]=l.map(([x,y])=>[lim(Math.max(80,R-x-2*pad),Math.max(80,B-y-2*pad)),x,y]).sort((a,b)=>b[0]-a[0])[0];
  return{k,x:(x+R)/2-k*(b.x0+b.x1)/2,y:(y+B)/2-k*(b.y0+b.y1)/2};
}
const cx0=()=>{if(scope==='')return BR;if(LN.has(scope))return LN.get(scope).b;const b=vazia();for(const l of LN.values())if(l.g===scope){grow(b,l.b.x0,l.b.y0);grow(b,l.b.x1,l.b.y1)}return b};
const home=()=>target(cx0(),scope===''?14:40);
function fly(t){
  if(calm){V=t;draw();return}
  const a={...V},t0=performance.now();anim=n=>{const f=Math.min(1,(n-t0)/550),e=1-(1-f)**3,k=a.k*(t.k/a.k)**e,cxw=(W/2-a.x)/a.k,cyw=(H/2-a.y)/a.k,dx=(W/2-t.x)/t.k,dy=(H/2-t.y)/t.k,q=Math.abs(t.k-a.k)<1e-6?e:(1/a.k-1/k)/(1/a.k-1/t.k),wx=cxw+(dx-cxw)*q,wy=cyw+(dy-cyw)*q;V={k,x:W/2-k*wx,y:H/2-k*wy};if(f>=1){V=t;anim=null}};draw();
}
function draw(){if(!queued){queued=true;requestAnimationFrame(paint)}}
const FAIXA=5,aceso=n=>has.has(n);
const larg=k=>Math.max(2.6,Math.min(9,2.2+k*.9)),bola=k=>Math.max(1.9,Math.min(8.5,1.3+k*1.05));
function fio(c,l,k){ // linhas que dividem o mesmo corredor andam lado a lado
  c.beginPath();
  for(const g of l.s)for(let i=0;i<g.length;i++){
    const[x,y,o]=g[i];let dx=0,dy=0;
    if(o){const a=g[Math.max(0,i-1)],b=g[Math.min(g.length-1,i+1)],u=b[0]-a[0],v=b[1]-a[1],h=Math.hypot(u,v)||1;dx=-v/h*o*FAIXA/k;dy=u/h*o*FAIXA/k}
    i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy);
  }
}
const corE=(m,ls)=>{const n=(ls||m.l).find(n=>has.has(n)&&(!LN.has(scope)||n===scope))||m.l.find(n=>has.has(n));return n?tint(n):col.ink};
function rede(c,k,s,f){ // desenha a rede; f multiplica as espessuras no card
  const dim=l=>s===''||l.id===s||l.g===s;
  c.lineJoin=c.lineCap='round';
  for(const l of LN.values())if(!has.has(l.id)){c.globalAlpha=dim(l)?.95:.25;c.strokeStyle=col.line;c.lineWidth=larg(k)*.5*f/k;fio(c,l,k/f);c.stroke()}
  for(const l of LN.values())if(has.has(l.id)){c.globalAlpha=dim(l)?1:.18;c.strokeStyle=tint(l.id);c.lineWidth=larg(k)*f/k;fio(c,l,k/f);c.stroke()}
  c.globalAlpha=1;
}
function paradas(c,k,s,f,vis){
  const r=bola(k)*f/k;
  for(const ok of [false,true])for(const m of ES)if(has.has(m.id)===ok)for(const[x,y,ls]of m.p){
    if(vis&&!vis(x,y))continue;
    const d=s===''||ls.some(n=>n===s||LN.get(n).g===s);c.globalAlpha=d?1:.2;
    if(!ok&&k<2.2){c.beginPath();c.arc(x,y,larg(k)*.24*f/k,0,7);c.fillStyle=col.viz;c.fill();continue}
    c.beginPath();c.arc(x,y,ok?r*1.25:r*.8,0,7);
    c.fillStyle=ok?'#fff':col.viz;c.fill();c.strokeStyle=ok?(nt||ls.some(n=>has.has(n))?corE(m,ls):col.ink):col.line;c.lineWidth=(ok?Math.max(1.6,r*k*.42/f):1)*f/k;c.stroke();
  }
  c.globalAlpha=1;
}
function paint(now){
  queued=false;if(!viz)return;if(anim)anim(now);
  const c=cx,k=V.k;
  c.setTransform(D,0,0,D,0,0);const G0=c.createRadialGradient(W*.75,H*.2,0,W*.75,H*.2,Math.hypot(W,H)*.8);G0.addColorStop(0,col.sea2);G0.addColorStop(1,col.sea);
  c.fillStyle=G0;c.fillRect(0,0,W,H);
  c.setTransform(D*k,0,0,D*k,D*V.x,D*V.y);c.lineJoin='round';
  c.fillStyle=col.land;c.globalAlpha=.55;c.fill(viz);c.globalAlpha=1;c.strokeStyle=col.viz;c.lineWidth=1.2/k;c.stroke(viz);
  rede(c,k,scope,1);
  pulses=pulses.filter(p=>now-p.t<1500);
  for(const p of pulses)if(p.m.t){const f=Math.max(0,(now-p.t)/1500);c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineCap='round';c.lineWidth=(larg(k)+5)/k;fio(c,p.m,k);c.stroke();if(has.has(p.m.id)){c.globalAlpha=1;c.strokeStyle=tint(p.m.id);c.lineWidth=larg(k)/k;c.stroke()}}
  c.globalAlpha=1;
  paradas(c,k,scope,1,(x,y)=>{const u=x*k+V.x,v=y*k+V.y;return u>-20&&u<W+20&&v>-20&&v<H+20});
  c.setTransform(D,0,0,D,0,0);
  for(const p of pulses)if(!p.m.t){const f=Math.max(0,(now-p.t)/1500);c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineWidth=3;for(const[x,y]of p.m.p){c.beginPath();c.arc(x*k+V.x,y*k+V.y,8+40*(1-(1-f)**2),0,7);c.stroke()}}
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
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.6,Math.min(90,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
const go=m=>{if(m.t)fly(target(m.b,40));else{const b=vazia();m.p.forEach(([x,y])=>grow(b,x,y));fly(target({x0:b.x0-22,x1:b.x1+22,y0:b.y0-22,y1:b.y1+22},14))}pulses.push({m,t:performance.now()+300})};
function at(x,y){ // estação mais perto do ponteiro; sem estação, a linha
  const u=(x-V.x)/V.k,v=(y-V.y)/V.k;let best=null,bd=13/V.k;
  for(const m of ES)if(inn(m))for(const[a,b]of m.p){const e=Math.hypot(u-a,v-b);if(e<bd){bd=e;best=m}}
  if(best)return best;bd=9/V.k;
  for(const l of LN.values())if(inn(l)&&u>l.b.x0-bd&&u<l.b.x1+bd&&v>l.b.y0-bd&&v<l.b.y1+bd)for(const g of l.s)for(let i=1;i<g.length;i++){
    const[a,b]=g[i-1],[c,d]=g[i],dx=c-a,dy=d-b,q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dy)/q)):0,e=Math.hypot(u-a-t*dx,v-b-t*dy);
    if(e<bd){bd=e;best=l}}
  return best;
}
// o nome da linha só aparece depois de descoberto; antes, vale o número
const LNOME=x=>`Línea ${x}`,QL=n=>n===1?"1 línea":n+' líneas';
const nl=n=>has.has(n)?LNOME(LN.get(n).n):"Línea sin nombre todavía",nome=m=>m.t?LNOME(m.n):m.n;
const quais=m=>{const s=m.l.filter(n=>has.has(n));return s.length?s.map(n=>LN.get(n).n).join(', ')+(m.l.length>s.length?' + '+(m.l.length-s.length):''):QL(m.l.length)};
function tip(x,y){
  const m=viz&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  t.innerHTML=m.t?`<b>${nl(m.id)}</b>${has.has(m.id)?'':"¿Cómo se llama? "}${m.st.length} estaciones`:`<b>${has.has(m.id)?esc(m.n):"Falta descubrir"}</b>${quais(m)}`;t.hidden=false;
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

const row=(m,f,a,b,x='',cor)=>`<button class="row" data-go="${m}" style="--c:${cor}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const pct=x=>(100*x).toLocaleString("es-AR",{maximumFractionDigits:x<.1?2:1})+'%';
const curto=m=>m.t?m.st.length+" estaciones":QL(m.l.length);
const pri=m=>LN.has(scope)&&m.l.includes(scope)?scope:m.l[0],ord=(a,b)=>(a.t?0:1)-(b.t?0:1)||(a.t?a.id-b.id:pri(a)-pri(b)||LN.get(pri(a)).st.indexOf(a.id)-LN.get(pri(b)).st.indexOf(b.id));
function ui(){
  const got=G.ids.map(i=>byId.get(i)).filter(m=>m&&inn(m)),pool=M.filter(inn),e=l=>l.filter(m=>!m.t),li=l=>l.filter(m=>m.t);
  const pl=li(pool),gl=li(got),km=l=>l.reduce((s,m)=>s+m.k,0);
  $('cnt').textContent=e(got).length;$('tot').textContent='de '+e(pool).length+" estaciones";
  $('pct').innerHTML=pl.length===1?(gl.length?`<b>${esc(nome(pl[0]))}</b>, ${fmt(Math.round(pl[0].k))} km`:"Falta el nombre de esta línea"):`<b>${gl.length}</b> de ${pl.length} líneas, <b>${pct(km(gl)/km(pl))}</b> de los kilómetros`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  const cor=m=>m.t?tint(m.id):corE(m);
  let h='';
  if(tab==='list'){
    if(!got.length)h=`<p class="note">${LN.has(scope)?"Esta línea está sin color. ¿Cómo se llama y cuáles son sus estaciones?":"La red no tiene color. Empieza por una línea o por la estación que conoces."}</p><p class="note">El nombre de la línea colorea todo el trayecto. El nombre de la estación enciende la parada en todas las líneas que pasan por ella.</p><p class="note">Son los nombres oficiales, en inglés. Cuando una línea y una estación tienen el mismo nombre, la línea va primero.</p>`;
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(ord):[...got].sort((a,b)=>a.n.localeCompare(b.n,"es"));
      h='<div class="bar">'+[['rec',"Recientes"],['pop',"Por línea"],['az','A a Z']].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,m.t?`<b>${esc(nome(m))}</b>`:esc(m.n),curto(m),'',cor(m))).join('');
    }
  }else if(tab==='uf'){
    h=[...LN.values()].map(l=>{const n=l.st.filter(i=>has.has(i)).length,t=l.st.length,c=has.has(l.id)?tint(l.id):'var(--soft)';return row('l'+l.id,has.has(l.id),nl(l.id),`${n} de ${t}`,`<u><s style="width:${100*n/t}%"></s></u>`,c)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(ord);
    h=l.length?`<p class="note">Lo que todavía falta, línea por línea, con la primera letra.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Ocultar nombres":"Mostrar nombres"}</button></div>`+l.map(m=>row(m.id,0,m.t?`<b>${LNOME(spoil?m.n:m.n[0]+'…')}</b>`:spoil?esc(m.n):esc(m.n.replace(/^((?:St\.?|North|South|East|West|High|New|Great|Upper|London|La|Les|El|L'|Sant|Platja|Font|Pont de|Mas del|Plaça|Avinguda del|Doctor) ?)?(.).*/,'$1$2…')),curto(m),'','var(--soft)')).join(''):"<p class=\"note\">No falta nada. Completaste la red.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}
  else if(b.dataset.go[0]==='l')setScope(+b.dataset.go.slice(1));else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(nome(m));tell(m)}}
};
const pick=$('scope');
function opcoes(){pick.innerHTML="<option value=\"\">Toda la red</option><option value=\"u\">Underground</option><option value=\"o\">Overground</option><option value=\"x\">Otros trenes</option>"+[...LN.keys()].filter(n=>has.has(n)||n===scope).map(n=>`<option value="${n}">${nl(n)}</option>`).join('');pick.value=scope}
const TX={'':"Todo",u:'Tube',o:'Overg.',x:"Otros"},hint=()=>{opcoes();$('sc').dataset.s=TX[scope]||(has.has(scope)?LN.get(scope).n:'?')};
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u!==''&&tab==='uf')tab='list';
  const n=ES.filter(inn).length;
  ui();fly(home());say(u===''?"Toda la red.":`${LN.has(u)?nl(u):GR[u]}: ${n} estaciones.`);
}
pick.onchange=()=>{setScope(/^\d+$/.test(pick.value)?+pick.value:pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
// só o que se sabe sobre a linha ou o nome da estação; sem isso, não mostra nada
function tell(m){$('fact').textContent=m.f||'';$('fact').hidden=!m.f}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  if(!words(q).join(''))return false;
  $('fact').hidden=true;
  const hit=look(q);
  if(!hit){say(near(q)?`¡Casi! Revisa la ortografía de “${q}”.`:`“${q}” no es línea ni estación de esta red.`,true);return false}
  if(hit.many){say(`${hit.many} estaciones tienen “${q}” en el nombre. Escribe un poco más.`,true);return false}
  const m=hit.m;
  if(!inn(m)){say(`${nome(m)} no forma parte de lo que estás jugando ahora.`,true);return false}
  const more=hit.eh?" También hay una estación con ese nombre.":!m.t&&(hit.all||[]).some(x=>x!==m&&!has.has(x.id))?" Hay otra con nombre parecido.":'';
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${nome(m)} ya está en el mapa.${more}`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();if(m.t)opcoes();ui();say(has.size===M.length?`${nome(m)}. ¡Completaste la red!`:m.t?nome(m)+(more&&'.'+more):`${m.n}${more&&'.'+more}`)}
  draw();return true;
}
$('form').onsubmit=e=>{e.preventDefault();if(!M.length)return;const i=$('guess');if(guess(i.value.trim()))i.value='';else i.select();i.focus({preventScroll:true})};
// remover um acerto pela lista
const rotulo=nome;
function comX(h){return h.replace(/<button class="row" data-go="(\d+)"[^]*?<\/button>/g,(t,i)=>`<div class="item">${t}<button class="tira" data-tira="${i}" title="Quitar" aria-label="Quitar ${esc(rotulo(byId.get(+i)))}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div>`)}
function tira(i){
  const m=byId.get(i),n=[...$('body').querySelectorAll('.tira')].findIndex(b=>+b.dataset.tira===i),t=rotulo(m);
  if(!has.has(i))return;
  G.ids=G.ids.filter(x=>x!==i);has.delete(i);G.gone.push(i);pulses=pulses.filter(p=>p.m!==m);$('fact').hidden=true;
  save();opcoes();ui();draw();say(`${t} salió del mapa.`);
  const l=$('body').querySelectorAll('.tira');l[Math.min(n,l.length-1)]?.focus({preventScroll:true});
}
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();opcoes();ui();draw();say(nome(byId.get(i))+" se deshizo.")};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();opcoes();ask(false);say("Red sin color otra vez.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop/metro-de-londres';
let shot=null,shotUrl='',shotN=0,saver=null;
async function makeCard(u,hgt){
  await Promise.all(['700 80px "Barlow Condensed"','600 40px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f,'ãç0').catch(()=>{})));
  const w=1080,q=70,e=document.createElement('canvas'),c=e.getContext('2d');e.width=w;e.height=hgt;
  const em=m=>u===''||(m.t?m.id===u||m.g===u:m.l.some(n=>n===u||LN.get(n).g===u)),est=ES.filter(em),got=est.filter(m=>has.has(m.id)),lin=[...LN.values()].filter(em),gl=lin.filter(l=>has.has(l.id)),pool=est;
  const cond=(z,b=700)=>`${b} ${z}px "Barlow Condensed","Arial Narrow",sans-serif`,body=(z,b=500)=>`${b} ${z}px Barlow,system-ui,sans-serif`;
  const say=(t,x,y,f,k='ink',al='left')=>{c.font=f;c.fillStyle=col[k];c.textAlign=al;c.fillText(t,x,y);return c.measureText(t).width};
  // fundo
  const g=c.createRadialGradient(w*.8,hgt*.15,0,w*.8,hgt*.15,hgt);g.addColorStop(0,col.sea2);g.addColorStop(1,col.sea);c.fillStyle=g;c.fillRect(0,0,w,hgt);
  const story=hgt>1500,top=story?230:112;
  c.textBaseline='alphabetic';
  say("Metro de Londres",q,top,body(34,600),'soft');
  const name=u===''?"Toda la red":GR[u]||nl(u);let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say('de '+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say("estaciones",q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u===''?BR:LN.has(u)?LN.get(u).b:lin.reduce((b,l)=>(grow(b,l.b.x0,l.b.y0),grow(b,l.b.x1,l.b.y1),b),vazia()),k=Math.min((w-2*q-60)/(b.x1-b.x0),(y1-y0-60)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.roundRect(q,y0,w-2*q,y1-y0,28);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.fillStyle=col.land;c.globalAlpha=.55;c.fill(viz);c.globalAlpha=1;c.strokeStyle=col.viz;c.lineWidth=1.6/k;c.stroke(viz);
  const f=u===''?1.7:2;rede(c,k,u,f);paradas(c,k,u,f*(u===''?.95:1));
  c.restore();
  // números em vidro
  const bw=(w-2*q-24)/2;
  [[gl.length/lin.length,lin.length>1?"de las líneas":"nombre de la línea",lin.length>1?`${gl.length} de ${lin.length}`:gl.length?"Acerté":'Falta'],[got.length/est.length,"de las estaciones",pct(got.length/est.length)]].forEach(([v,t,tx],i)=>{
    const x=q+i*(bw+24);c.beginPath();c.roundRect(x,sy,bw,172,28);c.fillStyle=col.glass;c.fill();c.strokeStyle=col.edge;c.lineWidth=2;c.stroke();
    say(tx,x+30,sy+76,cond(80));say(t,x+30,sy+116,body(30,600),'soft');
    c.beginPath();c.roundRect(x+30,sy+136,bw-60,18,9);c.fillStyle=col.rule;c.fill();
    if(v>0){c.save();c.clip();c.fillStyle=LN.has(u)&&has.has(u)?tint(u):col.ink;c.fillRect(x+30,sy+136,Math.max(6,(bw-60)*v),18);c.restore()}
  });
  say(LINK,w/2,by+22,body(31,600),'soft','center');
  return new Promise((ok,no)=>e.toBlob(x=>x?ok(x):no(Error('imagem')),'image/png'));
}
const kSay=t=>$('k-msg').textContent=t,kName=()=>`metro-de-londres${$('k-uf').value?'-'+$('k-uf').value:''}.png`;
const kFile=()=>new File([shot],kName(),{type:'image/png'});
async function preview(){
  const n=++shotN;kSay('');shot=null;
  try{const b=await makeCard(/^\d+$/.test($('k-uf').value)?+$('k-uf').value:$('k-uf').value,+$('k-fmt').value);if(n!==shotN)return;shot=b}catch{kSay("No pude generar la imagen.");return}
  URL.revokeObjectURL(shotUrl);$('k-img').src=shotUrl=URL.createObjectURL(shot);
  let can=false;try{can=!!navigator.canShare?.({files:[kFile()]})}catch{}
  $('k-send').hidden=!can;$('k-copy').hidden=!(window.ClipboardItem&&navigator.clipboard?.write);
}
$('share').onclick=()=>{if(!M.length)return;$('k-uf').innerHTML=pick.innerHTML;$('k-uf').value=scope;$('card').showModal();preview()};
$('k-uf').onchange=$('k-fmt').onchange=preview;
$('k-x').onclick=()=>$('card').close();
$('card').onclick=e=>{if(e.target===$('card')){const r=$('card').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card').close()}};
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Metro de Londres",text:"¿Cuántas líneas y estaciones de Londres sabes de memoria? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("No pude compartir desde aquí. Usa Descargar.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Imagen guardada.")}catch{kSay("La imagen no se guardó.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Imagen descargada.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Imagen copiada. Solo pégala.")}catch{kSay("El navegador no dejó copiar. Usa Descargar.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('trilhos.json?v=4cd4c780');if(!r.ok)throw 0;
  const t=await r.json();
  viz=new Path2D();for(const a of t.viz){a.forEach((c,i)=>i?viz.lineTo(X(c[0]),Y(c[1])):viz.moveTo(X(c[0]),Y(c[1])));viz.closePath()}
  for(const l of t.linhas){const b=vazia(),s=l.g.map(g=>g.map(([x,y,o])=>{const p=[X(x),Y(y),o];grow(b,p[0],p[1]);return p}));LN.set(l.i,{id:l.i,t:true,g:l.t,n:l.n,c:l.c,k:l.k,st:l.st,f:l.f&&TR[l.i],s,b});for(const n of [l.n,...l.a||[]])KL.set(chave(n),LN.get(l.i))}
  ES=t.estacoes.map(e=>({id:e.i,n:e.n,l:e.l.sort((a,b)=>a-b),f:e.f&&TR[e.i],p:e.p.map(([x,y,...ls])=>[X(x),Y(y),ls]),w:[e.n,...e.a||[]].map(words)}));
  ES.forEach((m,i)=>{for(const n of [m.n,...t.estacoes[i].a||[]])add(chave(n),m)});
  M=[...LN.values(),...ES];BR=[...LN.values()].filter(l=>l.n!=='Elizabeth').reduce((b,l)=>(grow(b,l.b.x0,l.b.y0),grow(b,l.b.x1,l.b.y1),b),vazia());
  for(const m of M)byId.set(m.id,m);
  if(!(TX[scope]||LN.has(scope)))scope='';
  G.ids=G.ids.filter(i=>byId.has(i));has=new Set(G.ids);hint();
  say(G.ids.length?"Hola de nuevo. ¿Cuál es la próxima?":"¿Cuál es la primera?");ui();size();draw();connect();
  if(matchMedia('(hover:hover)').matches)$('guess').focus({preventScroll:true});
}
const ro=new ResizeObserver(size);ro.observe(cv);colors();
const re=()=>{nt=night();colors();if(M.length)ui();draw()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',re);
const mo=new MutationObserver(re);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
load().catch(()=>say("No pude cargar el mapa. Recarga la página.",true));
{const q=i=>document.getElementById(i),tudo=()=>{const l=M.filter(m=>inn(m));return l.length>0&&l.every(m=>has.has(m.id))},cheio=()=>M.length>0&&M.every(m=>has.has(m.id)),TT=["Mejor tiempo","Tu tiempo","¡Nuevo récord!","El anterior era"];let antes=false,inteiro=false,t0=0,z=0,n=0,visto=false,feito=0,velho=0;
const recs=()=>{try{const l=JSON.parse(localStorage.getItem('tempos'));return l&&l.t?l:{t:{}}}catch{return{t:{}}}};
const tempo=d=>{const h=Math.floor(d/36e3),m=Math.floor(d/600)%60;return(h?h+' h ':'')+(h||m?m+' min ':'')+(d%600/10).toLocaleString('es-AR',{minimumFractionDigits:1})+' s'};
const mostra=()=>{const v=recs().t['metro-de-londres'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['metro-de-londres']||0;if(!velho||feito<velho){l.t['metro-de-londres']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
