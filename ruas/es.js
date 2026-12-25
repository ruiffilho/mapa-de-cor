document.documentElement.lang='es';document.title="Calles de Rio Grande";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Mapa de las calles de Rio Grande\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Calles de Rio Grande</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Juegos</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Todo\"><select id=\"scope\" aria-label=\"Alcance\"><option value=\"\">Toda la ciudad</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Escribe una calle\" aria-label=\"Nombre de la calle\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Encender</button></form>\n    <div id=\"msg\" role=\"status\">Cargando el mapa…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Acercar\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Alejar\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"Ver toda la ciudad\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Idioma\"><option value=\"pt\">PT</option><option value=\"en\">EN</option><option value=\"es\" selected>ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Abrir o cerrar la lista\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">de 883</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Compartir mi mapa</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Entrar para guardar en la cuenta</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Salir</button><button class=\"lk\" id=\"c-del\">Eliminar cuenta</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Aciertos</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Regiones</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Faltan</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Deshacer</button><button class=\"btn\" id=\"reset\">Reiniciar</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">¿Borrar todo tu progreso, en todas las regiones?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancelar</button><button class=\"btn red\" id=\"yes\">Borrar</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">¿Encontraste un error?</button> <span id=\"saved\"></span> Calles: © colaboradores de <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>. Límites del IBGE.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Entrar</h2>\n  <button id=\"l-google\" type=\"button\">Continuar con Google</button>\n  <form id=\"l-form\"><label>Correo electrónico<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Contraseña<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Entrar</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Crear cuenta</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Olvidé la contraseña</button><button class=\"lk\" id=\"l-close\" type=\"button\">Cerrar</button></div>\n  <small>Guardamos solo los datos de tu inicio de sesión (correo y, con Google, nombre y foto de perfil) y tus aciertos en los juegos. Puedes eliminar la cuenta cuando quieras.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Avisar de un error</h2><form id=\"e-form\"><label>¿Qué está mal? Si es un nombre que no se aceptó, escribe cuál.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Enviar</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancelar</button></div><small>Solo se envían el juego, el idioma y el último mensaje de la pantalla. Nada sobre ti.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">¡Mapa completo!</h2><p id=\"f-q\"></p><p id=\"f-p\">Acertaste todo.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Compartir</button><button class=\"btn\" type=\"button\" id=\"f-c\">Cerrar</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">¿Eliminar cuenta?</h2><p>Tu cuenta y tu progreso en todos los juegos se borrarán. No se puede deshacer.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancelar</button><button class=\"btn red\" id=\"d-yes\">Eliminar</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Compartir mapa</h2><button id=\"k-x\" aria-label=\"Cerrar\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Mapa de la tarjeta\"></select><select id=\"k-fmt\" aria-label=\"Formato\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Vista previa de la tarjeta\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Compartir</button><button class=\"btn\" id=\"k-down\">Descargar</button><button class=\"btn\" id=\"k-copy\" hidden>Copiar</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="ruas";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["¡Gracias! El aviso se envió.","No pude enviarlo. Inténtalo de nuevo."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('ruas'),idioma:S('es'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"5594069":"Recuerda a la ciudad gaúcha del calzado.","31061771":"Fundó el diario Correio do Povo, en 1895.","45545858":"Recuerda a la ciudad gaúcha a orillas de la Laguna de los Patos.","55740316":"Es el “poeta de los esclavos”, autor de “El navío negrero”.","63822695":"El río de verdad nace cerca del mar, pero corre hacia el interior.","64138393":"Alumno de Don Bosco, murió a los 14 años y se volvió santo.","64258635":"El país tiene ese nombre por la línea que divide el planeta.","68515085":"Húngaro, fue el primer director de la Orquesta Sinfónica de Porto Alegre, la Ospa.","74396396":"Recuerda a la ciudad gaúcha en la frontera con Argentina.","78670948":"Poeta que escribió la letra del Himno a la Bandera.","82551392":"Político gaúcho conocido por la campaña de las “manos limpias”.","95941863":"Gobernó Rio Grande do Sul por unos 25 años.","98935375":"Presidente de Brasil de 1946 a 1951.","99448831":"Escribió la carta que anunció la llegada a Brasil, en 1500.","109577316":"En el río de verdad está la represa de Tucuruí, una de las mayores de Brasil.","117619633":"Fue la primera capital de la República Riograndense.","126061660":"Es el avión con el que Santos Dumont voló en París, en 1906.","130269145":"Escritor que habría creado el apodo “Ciudad Maravillosa” para Río.","145198349":"Fue uno de los jefes militares de la Revolución de 1932.","147052486":"Comandó la victoria brasileña en la batalla del Riachuelo, en 1865.","149774251":"Ingeniero que llevó agua a Río de Janeiro en seis días, en 1889.","150248373":"Recuerda al río cerca del cual terminó la Guerra del Paraguay, en 1870.","169779795":"Nacida en Rio Grande, fue la primera mujer en recibirse de médica en Brasil, en 1887.","170612098":"El ceibo, árbol típico de los bañados gaúchos, de flores rojas.","177312013":"Llegó a la India por mar en 1498, rodeando África.","185760024":"Es la avenida principal de Cassino y lleva hasta la playa.","194519142":"Político gaúcho, uno de los principales teóricos del laborismo brasileño.","195239932":"El país abolió su propio ejército en 1948.","199423784":"Fundó a los salesianos y dedicó la vida a la educación de jóvenes.","210528502":"Las islas de verdad pertenecen a España y están cerca de África.","228434066":"Hermano de John Kennedy, fue asesinado en 1968.","229814336":"Poeta que escribió la letra del Himno a la Bandera.","230657235":"Médico de Paraíba que hizo campaña por la lucha contra el cáncer.","237020837":"Era jefe del gobierno cuando se aprobó la Ley de Vientres Libres, en 1871.","238465453":"Proclamó la República Riograndense, en 1836.","246852622":"Pueblos indígenas que ocupaban buena parte del litoral a la llegada de los portugueses.","257495501":"Militar de Pará que murió por heridas en la Guerra del Paraguay.","263800970":"El río de verdad marca la frontera de Brasil con la Guayana Francesa.","266657229":"Periodista y defensor de la República en Rio Grande do Sul.","270574255":"Es el país más angosto y largo de América del Sur.","278289269":"Fue el primer campeón mundial de fútbol, en 1930.","291782076":"El Guaíba de verdad baña la capital gaúcha, y todavía se discute si es río o lago.","297062906":"Fue papa por apenas 33 días, en 1978.","303098016":"Defendió que la Tierra gira alrededor del Sol.","310562849":"Árbol nativo de los bosques del sur de Brasil.","330218365":"Actor y uno de los grandes nombres del teatro brasileño a inicios del siglo XX.","331987748":"Poeta parnasiano, de la misma generación de Olavo Bilac.","332722580":"El archipiélago de verdad está en Pernambuco.","332880013":"Papa que escribió la encíclica “Rerum Novarum”, sobre los trabajadores.","352377515":"Comandante en la Guerra del Paraguay y patrono de la Caballería del Ejército.","361691592":"Poeta gaúcha, una de las voces femeninas de la literatura del estado en el siglo XX.","362362656":"Fundó el grupo de comunicación RBS.","373796092":"Cuarto presidente de Brasil, de 1898 a 1902.","373800894":"Escritor y profesor, uno de los fundadores del Partenon Literário.","391459323":"Recuerda a la ciudad gaúcha de la Fiesta de la Uva.","395844715":"Recuerda a la ciudad vecina, famosa por los dulces.","411971787":"Fue el líder de la Revolución Farroupilha y presidente de la República Riograndense.","413633248":"Proclamó la República y fue el primer presidente de Brasil.","414600368":"Escribió la “Canción del exilio”.","431260501":"La isla de verdad, en Indonesia, es la más poblada del mundo.","434202143":"La higuera nativa es un árbol protegido por ley en Rio Grande do Sul.","438368991":"La isla de verdad está a más de mil kilómetros de la costa de Espírito Santo.","465755966":"Líder negro en la lucha contra los holandeses en Pernambuco.","480497781":"Político republicano y periodista del siglo XIX.","496607443":"La isla de verdad tiene el Kilauea, uno de los volcanes más activos del mundo.","501607050":"La isla de verdad forma uno de los países más pequeños de Europa.","502882320":"Santo francés que dedicó la vida a los pobres e inspiró a los vicentinos.","515601006":"Recuerda a la ciudad vecina, famosa por los dulces.","531597035":"Fue tres veces campeón mundial de Fórmula 1.","534221088":"En la isla de verdad, que es francesa, nació Napoleón.","538681176":"El mar de verdad separa Italia de los Balcanes.","543057600":"Recuerda a la ciudad gaúcha donde nació Erico Verissimo.","547153650":"El río nace en Minas Gerais y atraviesa el sertón nordestino.","547158532":"Es la ciudad mexicana donde Brasil jugó buena parte del Mundial de 1970.","562505016":"Título de José de Araújo Ribeiro, que gobernó la provincia en la época de los farrapos.","563466286":"Fue uno de los pocos senadores que votaron contra la abolición de la esclavitud.","584656673":"Homenajea a los hermanos Andrada, políticos de la Independencia.","595724302":"El río de verdad es el mayor del mundo en volumen de agua.","598201025":"Manuel Marques de Sousa fue general en la Guerra del Paraguay.","598637488":"El saveiro es un barco de madera tradicional de Bahía.","600653632":"Recuerda la batalla de Monte Caseros y Morón, de 1852, en Argentina.","605603996":"Recuerda a la capital del estado.","605866675":"La isla de verdad está en el Pacífico, tiene los moáis y pertenece a Chile.","612470318":"Explorador de origen indígena, creó el Servicio de Protección a los Indios.","615087296":"Recuerda a la ciudad vecina, famosa por los dulces.","632930141":"Comandó la flota que llegó a Brasil en 1500.","640595200":"Gobernó Brasil por casi 50 años.","653019958":"Es la fecha de la fundación de Rio Grande, en 1737.","673273759":"Pueblo guaraní que vivía en el litoral Sur en la época de la colonización.","692383270":"Pueblo indígena que vivía en los campos del actual Rio Grande do Sul y de Uruguay.","693715204":"Fue uno de los primeros de la flota de Cabral en pisar Brasil.","717768177":"Rafael Pinto Bandeira luchó contra los españoles por el dominio del Sur, en el siglo XVIII.","721210521":"La devoción viene de las apariciones a Catalina Labouré, en París, en 1830.","723542957":"Pueblo guaraní que dio nombre a la sierra de los Tapes.","724467517":"Primer ministro británico en la Segunda Guerra Mundial.","731593833":"Líder de los derechos civiles en Estados Unidos y Nobel de la Paz de 1964.","740624821":"Es el país del reggae y de Bob Marley.","743751030":"Fundó el movimiento scout, en 1907.","746364572":"Árbol nativo de frutitos rojos que los pájaros adoran.","750962354":"El patrono de la Marina de Brasil nació en Rio Grande, en 1807.","760052287":"El río de verdad nace en Perú y es uno de los más sinuosos de la Amazonia.","781544156":"Fundó la congregación de los Hermanos Maristas.","783774224":"Creó el sistema de lectura por el tacto para ciegos.","791027345":"Naturalista francés que pasó por Rio Grande en 1820 y describió la región.","823076403":"Político de Paraíba cuyo asesinato, en 1930, ayudó a detonar la Revolución.","824729432":"El nombre del país homenajea a Cristóbal Colón.","824793694":"La isla de verdad es portuguesa y famosa por el vino.","829006118":"Fue territorio boliviano hasta 1903.","834277884":"Es uno de los dos países sudamericanos sin salida al mar.","861525573":"Recuerda a la ciudad gaúcha unida a Uruguay por el puente Barón de Mauá.","870734893":"La isla de verdad está en la bahía de Guanabara y es escenario de la novela “A Moreninha”.","873694013":"Creó el esperanto, en 1887.","880219856":"Fundó la orden franciscana y es el patrono de los animales.","880932806":"Es uno de los dos países sudamericanos sin salida al mar.","887436772":"Farroupilhas, o farrapos, eran los rebeldes gaúchos de 1835 a 1845.","893409699":"Recuerda a la ciudad gaúcha donde nació Mario Quintana.","898805476":"Fue la primera capital de la República Riograndense.","909905723":"La acacia negra se planta en el estado por la corteza, de donde se saca el tanino.","921913613":"Recuerda al municipio vecino conocido por las canteras de granito.","938217302":"La isla de verdad, en medio del Araguaia, es la mayor isla fluvial del mundo.","942841159":"Es el Día del Trabajador, 1 de mayo.","966940860":"Gaúcho, comandó la Fuerza Expedicionaria Brasileña en la Segunda Guerra.","970571809":"Las galeras eran barcos movidos a remo y vela.","973686467":"Fue ministro de la República Riograndense, en la Revolución Farroupilha.","978124010":"La isla de verdad es la mayor de la Bahía de Todos los Santos.","983083202":"Recuerda a la ciudad gaúcha de la Fiesta de la Uva.","988008970":"Escribió “Por que me ufano do meu país”, de donde viene la palabra ufanismo.","1009755569":"Comandó la primera expedición colonizadora de Brasil, en 1530.","1015748949":"Recuerda a la ciudad de la Serra Gaúcha famosa por el festival de cine.","1026133806":"Al río de verdad lo alcanzó el lodo de la represa de Mariana, en 2015.","1028544021":"Joaquim José da Silva Xavier fue ejecutado en 1792 por la Conjuración Minera.","1041235971":"Es la región del extremo sur de Argentina y Chile.","1042801506":"Periodista y uno de los líderes del movimiento republicano.","1044876867":"Arriero y explorador ligado a la ocupación del Sur, en el siglo XVIII.","1059683860":"Escritor e historiador, nieto del general Osório.","1065011601":"Gaúcho, lideró la Columna que recorrió Brasil en los años 1920.","1066450904":"Uno de los líderes de la expulsión de los holandeses de Pernambuco.","1067605019":"Recuerda a la ciudad gaúcha donde nació Caio Fernando Abreu.","1067765341":"Un penedo es una gran roca.","1091505233":"Es el país de origen de buena parte de los inmigrantes de la Serra Gaúcha.","1102198245":"La isla de verdad alberga el aeropuerto internacional de Río, el Galeão.","1108546878":"Caraíbas es otro nombre, en portugués, del Caribe.","1108867555":"Recuerda las reducciones jesuíticas de los siglos XVII y XVIII, con indígenas guaraníes.","1112314865":"Gaúcho, presidió la sesión de la ONU que aprobó la partición de Palestina, en 1947.","1123545169":"El río de verdad forma la isla del Bananal, la mayor isla fluvial del mundo.","1128294774":"El río de verdad, en Pará, tiene agua verdosa y playas de arena blanca.","1135159708":"El río de verdad es uno de los principales afluentes gaúchos del río Uruguay.","1138383755":"Pueblo indígena de Mato Grosso, conocido por la carrera con troncos de palmera.","1152293144":"Político de Alagoas que luchó por la amnistía y la redemocratización.","1166574483":"En la isla de verdad, griega, estaba el laberinto del Minotauro, según la leyenda.","1180752847":"Almirante y ministro de Marina a fines del Imperio.","1205390090":"Médico que combatió la fiebre amarilla y la viruela en Río de Janeiro.","1208759478":"Crítico literario, uno de los fundadores de la Academia Brasileña de Letras.","1218025556":"Segundo presidente de Brasil, apodado “Mariscal de Hierro”.","1226324182":"Lo llaman Patriarca de la Independencia.","1251087394":"El italiano Giuseppe Garibaldi luchó en la Revolución Farroupilha.","1254731335":"La jangada es el barco tradicional de los pescadores del Nordeste.","1257091192":"Recuerda a la ciudad gaúcha de los rodeos criollos.","1271821534":"El patrono de la Marina de Brasil nació en Rio Grande, en 1807.","1283204725":"La planta tiene ese nombre por el navegante francés Louis de Bougainville.","1290082023":"Escribió “Iracema” y “El guaraní”.","1296905884":"David Canabarro fue uno de los jefes farrapos y firmó la paz de 1845.","1308610619":"El italiano Giuseppe Garibaldi luchó en la Revolución Farroupilha.","1315094553":"Luís Alves de Lima e Silva es el patrono del Ejército Brasileño.","1323059041":"Pueblo indígena de la pampa que también dio nombre al viento frío del Sur.","1325849312":"Fue elegido presidente en 1985, pero murió antes de asumir.","1333510425":"El balneario empezó a funcionar en 1890 y es uno de los más antiguos del país.","1341614073":"El río de verdad atraviesa Recife e inspiró a João Cabral de Melo Neto.","1355029351":"Recuerda al municipio del extremo sur de Brasil.","1364490536":"Recuerda al archipiélago del litoral paulista famoso por la vela.","1388029300":"Militar gaúcho que luchó en la Revolución Farroupilha y en la Guerra del Paraguay.","1393126716":"El albatros errante tiene la mayor envergadura entre las aves: más de 3 metros.","1396392441":"Recuerda a la ciudad gaúcha conocida como capital del arroz.","1401020410":"El canal del país une los océanos Atlántico y Pacífico.","1402678379":"Homenajea a los brasileños que lucharon en la Segunda Guerra Mundial.","1407922539":"Político del Imperio, se hizo conocido por un libro de máximas y pensamientos.","1414880314":"Presidió la Asamblea que hizo la Constitución de 1988.","1440805838":"José Antônio Correia da Câmara comandó el final de la Guerra del Paraguay.","1464457050":"Jurista y escritor, ganó fama como “Águila de La Haya”.","1468241746":"Gobernador del Brasil colonial que demarcó fronteras en el Sur.","1475564032":"Es el país de donde salieron los colonizadores de Brasil.","1480844755":"Navegante que llevó a Portugal la noticia de la llegada a Brasil.","1488317757":"Primera dama del país, fundó la Legión Brasileña de Asistencia.","1488877872":"En latín quiere decir “Estrella del Mar”, uno de los títulos de María.","1489856832":"Médico de Paraíba que hizo campaña por la lucha contra el cáncer.","1495721441":"Árbol de hoja parecida a la de Canadá, símbolo de la Serra Gaúcha en otoño.","1499304559":"Escritora y periodista, mantuvo en Rio Grande el periódico literario femenino “Corimbo”.","1501657656":"La bandera del país lleva un cedro, árbol símbolo nacional.","1508574610":"Fue el primer país del mundo creado por una revuelta de esclavizados, en 1804.","1508902654":"Era el rey de Portugal cuando Cabral llegó a Brasil.","1511314804":"Poeta, filósofo y jurista de Sergipe del siglo XIX.","1515206954":"La isla de verdad, en Pará, es casi del tamaño de Suiza.","1515540018":"Es la fecha de la batalla de Tuyutí, la mayor de la Guerra del Paraguay, en 1866.","1517735308":"Comandó expediciones para proteger la costa de Brasil, a inicios del siglo XVI.","1519440842":"Recuerda a la ciudad gaúcha de la Campanha, famosa por la cría de caballos.","1520915047":"Presidente de Estados Unidos, asesinado en 1963.","1535219161":"Militar y profesor, fue uno de los articuladores de la República.","1540375667":"Líder guaraní muerto en 1756, en la lucha por las tierras de las Misiones.","1550243803":"El río de verdad está en Medio Oriente y bañaba la antigua Mesopotamia.","1555480336":"Recuerda a una antigua orden mística y filosófica europea.","1555932856":"Es el segundo país más extenso del mundo.","1560672653":"Es la calle peatonal, en el corazón del comercio de la ciudad.","1577372048":"Nacido en Arroio Grande, construyó el primer ferrocarril de Brasil.","1580226166":"Escritora y periodista, mantuvo en Rio Grande el periódico literario femenino “Corimbo”.","1584985082":"Homenajea a la familia que fundó, en 1873, una de las primeras fábricas de tejidos del estado.","1590522163":"El mar de verdad está entre Europa, África y Asia.","1601359691":"El archipiélago de verdad está en el océano Pacífico.","1616716481":"Tiene nombre de emperador: Brasil tuvo dos con él.","1630958448":"Es el Barón de Itararé, humorista y periodista nacido en Rio Grande.","1638543859":"El mar de verdad está en el norte de Europa y tiene agua poco salada.","1643703110":"Fue el primer civil en dirigir el Ministerio de Guerra en la República.","1649281741":"Presidente de Egipto que nacionalizó el canal de Suez, en 1956.","1650491802":"Es la isla más grande del mundo y está casi toda cubierta de hielo.","1658790288":"General gaúcho que se destacó en la Guerra del Paraguay.","1661231871":"Primer ministro británico en la Segunda Guerra Mundial.","1664763902":"Escribió “El triste fin de Policarpo Quaresma”.","1701718998":"Eran los barcos de las grandes navegaciones portuguesas.","1703794992":"Voló con el 14-Bis en París, en 1906.","1703846470":"Es la cadena de montañas más larga del mundo en tierra firme.","1721357624":"El río de verdad nace en la meseta gaúcha y desemboca en el Guaíba.","1724948322":"Periodista y uno de los mayores nombres de la lucha por la abolición.","1732964080":"Creó la serie infantil Sítio do Picapau Amarelo.","1752580845":"Poeta romántico, autor de “Mis ocho años”.","1763683437":"Árbol de hoja plateada que suele plantarse en hileras, contra el viento.","1777198054":"El nombre de América viene de su nombre de pila.","1777459816":"Es la capital de Portugal.","1780092282":"Recuerda a las cataratas en el límite de Brasil con Argentina.","1786925133":"El archipiélago de verdad es portugués, y de allí vinieron muchos pobladores del Sur.","1787111112":"Es el país de Machu Picchu y de las líneas de Nazca.","1789366937":"Es la capital de Uruguay.","1792421543":"Teniente que resistió con pocos hombres a la invasión paraguaya, en 1864.","1795065678":"Dramaturgo de Rio Grande del siglo XIX, uno de los más representados del Sur en la época.","1795097142":"Escritora estadounidense sorda y ciega, símbolo de la lucha de las personas con discapacidad.","1799015979":"Es el país de donde salieron los colonizadores de Brasil.","1801043647":"Marinero nacido en Rio Grande, se volvió héroe de la batalla del Riachuelo, en 1865.","1811739534":"Proclamó la República Riograndense, en 1836.","1817251646":"Recuerda a la ciudad gaúcha de la literatura y del cantante Teixeirinha.","1825199630":"Comandó la Retirada de Laguna, en la Guerra del Paraguay.","1832377091":"A orillas del río de verdad está la primera gran tierra indígena demarcada de Brasil.","1833018187":"Líder indígena potiguara en la lucha contra los holandeses.","1841207450":"La flor azul de la hortensia se volvió símbolo de la Serra Gaúcha.","1858472869":"Un atolón es una isla de coral en forma de anillo.","1860175056":"Recuerda a los pueblos que vinieron de afuera y ayudaron a formar la región.","1860328313":"La isla de verdad está en la Laguna de los Patos.","1860637401":"Lleva el nombre de un diario que circuló por décadas en Rio Grande.","1868434801":"El mar de verdad está entre Europa y Asia.","1878625035":"Escultor gaúcho, autor de la estatua del Laçador.","1879913960":"Recuerda a la ciudad gaúcha que fue capital farroupilha.","1883144352":"Fue el primer presidente del régimen militar, a partir de 1964.","1896770552":"En la isla de verdad estaba el Coloso, una de las siete maravillas del mundo antiguo.","1918143512":"Militante alemana deportada de Brasil y asesinada por el nazismo, en 1942.","1924512040":"Es el Día de los Muertos.","1926798367":"Es el nombre del río Amazonas entre la frontera con Perú y el encuentro con el río Negro.","1931516737":"Árbol de hoja plateada que suele plantarse en hileras, contra el viento.","1933079315":"Es el “poeta de los esclavos”, autor de “El navío negrero”.","1935168752":"Ingeniero que estudió la apertura de la barra de Rio Grande, en el siglo XIX.","1953883474":"Segundo presidente de Brasil, apodado “Mariscal de Hierro”.","1954482153":"En los años 1960 se lanzaron cohetes de investigación desde la playa de Cassino.","1957741577":"Llegó a América en 1492.","1958945026":"Es la capital de Argentina.","1963692875":"Filósofo italiano quemado por la Inquisición, en 1600.","1964684245":"Recuerda la batalla naval de 1865, en la Guerra del Paraguay.","1965505820":"Compositor de la ópera “Il Guarany”.","1984717737":"Ingeniero sanitario que proyectó redes de agua y cloacas en varias ciudades del país.","1989941188":"Getúlio Vargas gobernó Brasil por más de 18 años, en dos períodos.","1997761049":"Gobernó Rio Grande do Sul y escribió la Constitución estatal de 1891.","1998665319":"Francés que organizó la doctrina espírita.","2001177300":"Murió defendiendo la bandera en la batalla del Riachuelo, en 1865.","2010837910":"El río de verdad baja por la Serra Gaúcha y después pasa a llamarse Taquari.","2014176033":"Arriero y explorador ligado a la ocupación del Sur, en el siglo XVIII.","2023102378":"El brigadier José da Silva Paes fundó Rio Grande, en 1737.","2026914429":"Exploradores que salían en busca de oro y de indígenas para esclavizar.","2031385784":"Apodo de Diogo Álvares, náufrago portugués que vivió entre los tupinambás.","2041258720":"El colibrí es la única ave que logra volar hacia atrás.","2044522629":"Fue regente de Brasil de 1835 a 1837.","2045878910":"Es la fecha de la Proclamación de la República, en 1889.","2049709009":"Título de Manuel de Araújo Porto-Alegre, pintor, escritor y diplomático gaúcho.","2072973446":"Es el nombre del mate sin azúcar.","2088285523":"La fragata es un buque de guerra y también un ave marina.","2094080692":"Político gaúcho del Imperio y líder federalista.","2113635092":"Ingeniero estadounidense ligado a las obras de la barra y del puerto de Rio Grande.","2128359057":"Recuerda a la ciudad gaúcha de los acantilados junto al mar y de los globos.","2129333993":"Recuerda a la tierra natal de Getúlio Vargas y João Goulart.","2135890548":"Jesuita famoso por sus sermones, uno de los grandes escritores de la lengua portuguesa.","2141151980":"Jurista que hizo el primer gran proyecto de código civil de Brasil.","2143162510":"Es un departamento de Uruguay que dice ser la tierra de Carlos Gardel.","2144351054":"Recuerda a la ciudad gaúcha del centro del estado.","2145296029":"Gobernó Rio Grande do Sul en la década de 1930."};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("es-AR"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// regiões da cidade: [nome, cor, nome curto, outros jeitos de escrever]
const R=[["Centro y alrededores",'hsl(41 90% 56%)','Centro','centro','juncao','buchholz','cidade nova','santa rosa','carlos santos'],["Parque Marinha y São Pedro",'hsl(180 55% 48%)','Marinha','parque marinha','marinha','parque sao pedro','sao pedro'],['Cassino','hsl(334 78% 63%)','Cassino'],['Quinta','hsl(16 84% 60%)','Quinta','vila da quinta'],["Interior, Barra e islas",'hsl(82 50% 52%)','Interior','barra','ilhas','povo novo']];
const tint=u=>R[u][1];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const TIPO=/^(rua|r|travessa|tv|trav|avenida|av|estrada|estr|alameda|al|corredor|beco|largo|via|rodovia)\.?\s+(?=\S)/;
const ABBR={s:'sao',sta:'santa',sto:'santo',gov:'governador',pres:'presidente',cel:'coronel',mal:'marechal',eng:'engenheiro',sen:'senador',dep:'deputado',dr:'doutor',dra:'doutora',pe:'padre',cap:'capitao',gen:'general',alm:'almirante',maj:'major',prof:'professor',profa:'professora',ver:'vereador',com:'comendador',cons:'conselheiro',visc:'visconde',br:'barao',ten:'tenente',brig:'brigadeiro',
 primeiro:'1',dois:'2',tres:'3',cinco:'5',oito:'8',quinze:'15',dezenove:'19'};
const TIT=new Set('doutor doutora general marechal coronel capitao major almirante tenente brigadeiro engenheiro professor professora padre vereador senador deputado comendador conselheiro intendente soldado guarda maestro jornalista inspetor irmao sindicalista radialista economista ferroviario poeta poetisa chefe enfermeiro advogado arquiteto presidente vice prefeito bombeiro de da do das dos e'.split(' '));
// Luiz/Luís, Netto/Neto, Ruy/Rui, Thomé/Tomé: escreve diferente, soa igual
const som=s=>s.replace(/ph/g,'f').replace(/th/g,'t').replace(/ck/g,'c').replace(/z/g,'s').replace(/y/g,'i').replace(/w/g,'v').replace(/(.)\1+/g,(m,a)=>/\d/.test(a)?m:a);
const words=s=>fold(s).replace(/vinte e quatro/g,'24').replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean).map(w=>som(ABBR[w]||w));
const semTipo=s=>fold(s).replace(TIPO,'');
const TITS=new Set([...TIT].map(som)),miolo=l=>{const r=l.filter(w=>!TITS.has(w));return r.length?r:l};
const chaves=s=>{const a=words(s).join(''),b=words(semTipo(s)),c=miolo(b);return[a,b.join(''),c.join('')]};
let alias={};
const fix=l=>[...new Set(l.map(i=>alias[i]||i))].filter(i=>byId.has(i)); // códigos de regiões antigas
let M=[],byId=new Map(),K=[new Map(),new Map(),new Map()],states={};
const add=(k,v,m)=>{const l=k.get(v)||[];if(!l.includes(m))l.push(m);k.set(v,l)};
function find(q){ // do mais exato para o mais solto
  const c=chaves(q);
  for(let i=0;i<3;i++){const l=K[i].get(c[i]);if(l)return l}
  return null;
}
function part(q){ // pedaço do nome: "Carlos Pinto", "Bacelar"
  const w=miolo(words(semTipo(q))),W=words(semTipo(q));if(!w.join(''))return[];
  if(W.length>1){const l=M.filter(m=>inn(m)&&m.w.some((_,i)=>W.every((x,j)=>x===m.w[i+j])));if(l.length)return l} // "Marechal Floriano"
  const l=M.filter(inn).filter(m=>{const t=m.t;for(let i=0;i+w.length<=t.length;i++)if(w.every((x,j)=>x===t[i+j]))return true;return false});
  if(w.length===1)return w[0].length<5?[]:l.filter(m=>m.t[m.t.length-1]===w[0]||l.length>1);
  return l;
}
const ENDS=R.flatMap((r,i)=>[r[0],...r.slice(2)].map(t=>[i,new RegExp('^(.+?)[\\s,;/(\\u2010-\\u2015-]+'+fold(t).replace(/ /g,'\\s+')+'[\\s).]*$')]));
function split(q){const f=fold(q);for(const[u,r]of ENDS){const m=f.match(r);if(m){const l=find(m[1]);if(l&&l.some(x=>x.u===u))return{l,u}}}return null}
const big=l=>[...l].sort((a,b)=>b.p-a.p);
function look(q){
  const s=split(q);
  if(s&&(scope===''||scope===s.u))return{m:big(s.l.filter(x=>x.u===s.u))[0],all:s.l};
  const g=find(q),l=g&&g.filter(inn);
  if(l&&l.length){const e=l.filter(m=>fold(m.n)===fold(q));return{m:big(e.length?e:l)[0],all:[...new Set([...l,...(words(semTipo(q)).length>1?part(q):[])])]}}
  const p=part(q),n=new Set(p.map(m=>m.n));
  if(n.size===1)return{m:big(p)[0],all:p};
  if(n.size>1)return{many:n.size};
  return g?{out:g[0]}:null;
}
function near(q){ // uma letra de diferença
  const k=chaves(q)[2];if(k.length<5)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const[n,l]of K[2])if(one(n,k)&&l.some(inn))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='ruas-rio-grande-v1';
let scope='';
try{const u=localStorage.getItem(KEY+'-area');if(u&&R[+u])scope=+u}catch{}
const inn=m=>scope===''||m.u===scope;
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
  colecao:'progresso-ruas',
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
        const ids=fix(d.ids);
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
let W=0,H=0,D=1,V={k:1,x:0,y:0},land,viz,agua,fundo,col={},anim=null,pulses=[],queued=false;
const X=l=>(l+52.15)*1000,my=l=>-Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180000/Math.PI,Y0=my(-32.1),Y=l=>my(l)-Y0;
const dec=a=>{let x=a[0],y=a[1];const r=[[X(x/1e5-53),Y(y/1e5-33)]];for(let i=2;i<a.length;i+=2){x+=a[i];y+=a[i+1];r.push([X(x/1e5-53),Y(y/1e5-33)])}return r};
const trace=(p,r)=>r.forEach((c,i)=>i?p.lineTo(c[0],c[1]):p.moveTo(c[0],c[1]));
const area=l=>{const p=new Path2D();l.forEach(a=>{trace(p,dec(a));p.closePath()});return p};
function box(l){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,L=0,best;for(const r of l){let s=0;for(let i=0;i<r.length;i++){const[x,y]=r[i];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(i)s+=Math.hypot(x-r[i-1][0],y-r[i-1][1])}if(s>L){L=s;best=r}}
  const c=best[best.length>>1],a=best[(best.length>>1)-1]||c;return{x0,y0,x1,y1,cx:(c[0]+a[0])/2,cy:(c[1]+a[1])/2}}
function colors(){const e=document.createElement('i');document.body.append(e);for(const k of ['sea','sea2','land','viz','ink','inv','line','paint','flash','soft','glass','edge','rule']){e.style.color='var(--'+k+')';col[k]=getComputedStyle(e).color}e.remove()}
const BR={x0:X(-52.213),x1:X(-52.066),y0:Y(-32.022),y1:Y(-32.212)};
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),60);
  const l=[[0,Math.max(t.offsetTop+t.offsetHeight,TEC()?130:small()?196:0)]];if(!small())l.push([t.offsetLeft+t.offsetWidth,0]);
  const[k,x,y]=l.map(([x,y])=>[lim(Math.max(80,R-x-2*pad),Math.max(80,B-y-2*pad)),x,y]).sort((a,b)=>b[0]-a[0])[0];
  return{k,x:(x+R)/2-k*(b.x0+b.x1)/2,y:(y+B)/2-k*(b.y0+b.y1)/2};
}
const home=()=>scope===''?target(BR,14):target(states[scope].b,24);
function fly(t){
  if(calm){V=t;draw();return}
  const a={...V},t0=performance.now();anim=n=>{const f=Math.min(1,(n-t0)/550),e=1-(1-f)**3,k=a.k*(t.k/a.k)**e,cxw=(W/2-a.x)/a.k,cyw=(H/2-a.y)/a.k,dx=(W/2-t.x)/t.k,dy=(H/2-t.y)/t.k,q=Math.abs(t.k-a.k)<1e-6?e:(1/a.k-1/k)/(1/a.k-1/t.k),wx=cxw+(dx-cxw)*q,wy=cyw+(dy-cyw)*q;V={k,x:W/2-k*wx,y:H/2-k*wy};if(f>=1){V=t;anim=null}};draw();
}
function draw(){if(!queued){queued=true;requestAnimationFrame(paint)}}
const thick=(m,k)=>Math.max(1.8,Math.min(13,k*.3))*(1+.22*(m.c-1));
function paint(now){
  queued=false;if(!land)return;if(anim)anim(now);
  const c=cx,k=V.k,vis=b=>b.x1*k+V.x>-9&&b.x0*k+V.x<W+9&&b.y1*k+V.y>-9&&b.y0*k+V.y<H+9;
  c.setTransform(D,0,0,D,0,0);const G0=c.createRadialGradient(W*.75,H*.2,0,W*.75,H*.2,Math.hypot(W,H)*.8);G0.addColorStop(0,col.sea2);G0.addColorStop(1,col.sea);
  c.fillStyle=G0;c.fillRect(0,0,W,H);
  c.setTransform(D*k,0,0,D*k,D*V.x,D*V.y);c.lineJoin=c.lineCap='round';
  c.fillStyle=col.viz;c.fill(viz);c.fillStyle=col.land;c.fill(land);c.fillStyle=col.sea;c.fill(agua);
  c.strokeStyle=col.line;c.globalAlpha=.4;c.lineWidth=.6/k;c.stroke(fundo);
  c.lineWidth=Math.max(.9,Math.min(5,k*.12))/k;
  for(const u in states)if(vis(states[u].b)){c.globalAlpha=scope===''||scope===+u?1:.3;c.stroke(states[u].lines)}
  c.globalAlpha=1;
  pulses=pulses.filter(p=>now-p.t<1500);
  const P=new Map(pulses.map(p=>[p.m,Math.max(0,(now-p.t)/1500)]));
  for(const m of M)if(has.has(m.id)&&vis(m.b)){c.globalAlpha=inn(m)?1:.2;c.strokeStyle=tint(m.u);c.lineWidth=thick(m,k)/k;c.stroke(m.path)}
  for(const[m,f]of P){c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineWidth=(thick(m,k)+5)/k;c.stroke(m.path);if(has.has(m.id)){c.globalAlpha=1;c.strokeStyle=tint(m.u);c.lineWidth=thick(m,k)/k;c.stroke(m.path)}}
  c.globalAlpha=1;
  if(anim||pulses.length)draw();
}
function size(){
  if(scope!==''&&!states[scope])return void(W=0);
  const o=W&&{x:(W/2-V.x)/V.k,y:(H/2-V.y)/V.k,fit:V.k/home().k};
  W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;
  if(!o||o.fit<1.02)V=home();else{V.x=W/2-V.k*o.x;V.y=H/2-V.k*o.y}
  draw();
}
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.12,Math.min(120,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
const go=m=>{const b=m.b,p=1.2;fly(target({x0:b.x0-p,x1:b.x1+p,y0:b.y0-p,y1:b.y1+p},20));pulses.push({m,t:performance.now()+300})};
function at(x,y){ // rua mais perto do ponteiro
  const u=(x-V.x)/V.k,v=(y-V.y)/V.k,r=11/V.k;let best=null,bd=r;
  for(const m of M)if(inn(m)&&u>m.b.x0-r&&u<m.b.x1+r&&v>m.b.y0-r&&v<m.b.y1+r)for(const l of m.l)for(let i=1;i<l.length;i++){
    const[a,b]=l[i-1],[c,d]=l[i],dx=c-a,dy=d-b,q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dy)/q)):0,e=Math.hypot(u-a-t*dx,v-b-t*dy);
    if(e<bd){bd=e;best=m}}
  return best;
}
const len=n=>n>=1000?(n/1000).toLocaleString("es-AR",{maximumFractionDigits:1})+' km':fmt(n)+' m';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  t.innerHTML=`<b>${has.has(m.id)?esc(m.n):"Falta descubrir"}</b>${R[m.u][0]}, ${len(m.p)}`;t.hidden=false;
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

const row=(id,u,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${tint(u)}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=(a,b)=>b.p-a.p,sum=l=>l.reduce((s,m)=>s+m.p,0);
const pct=x=>(100*x).toLocaleString("es-AR",{maximumFractionDigits:x<.1?2:1})+'%';
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(inn),pool=M.filter(inn),A=sum(got),B=sum(pool);
  $('cnt').textContent=fmt(got.length);$('tot').textContent='de '+fmt(pool.length)+' calles';
  $('pct').innerHTML=`<b>${pct(A/B)}</b> de los kilómetros: ${(A/1000).toLocaleString("es-AR",{maximumFractionDigits:A<1e5?1:0})} de ${fmt(Math.round(B/1000))}`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=`<p class="note">${scope!==''?R[scope][0]+" está en blanco. ¿Qué calle conoces por allá?":"La ciudad está apagada. Empieza por una calle que conozcas."}</p><p class="note">“Rua” (calle) y “Avenida” son opcionales, y valen abreviaturas como “Mal.” y “Gen.”. Si el nombre se repite, vale la más larga; para la otra, incluye la región.</p><p class="note">Las calles que solo tienen número o letra, como “Rua 11”, no cuentan.</p>`;
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"es",{numeric:true}));
      h='<div class="bar">'+[['rec',"Recientes"],['pop',"Tamaño"],['az','A a Z']].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,m.u,1,esc(m.n),len(m.p))).join('');
    }
  }else if(tab==='uf'){
    h=R.map((r,u)=>{const n=all.filter(m=>m.u===u).length,t=states[u].n;return row('r'+u,u,n===t,r[0],`${n} de ${t}`,`<u><s style="width:${100*n/t}%"></s></u>`)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by).slice(0,40);
    h=l.length?`<p class="note">Las más largas que todavía faltan, con la primera letra.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Ocultar nombres":"Mostrar nombres"}</button></div>`+l.map(m=>row(m.id,m.u,0,spoil?esc(m.n):esc(m.n.replace(/^(\S+ (?:d[aeo]s? )?)(\S).*/,'$1$2…')),len(m.p))).join(''):"<p class=\"note\">No falta ninguna. Encendiste todo.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}
  else if(b.dataset.go[0]==='r')setScope(+b.dataset.go.slice(1));else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(m.n);tell(m)}}
};
const pick=$('scope');
pick.insertAdjacentHTML('beforeend',R.map((r,i)=>`<option value="${i}">${r[0]}</option>`).join(''));
const hint=()=>{pick.value=scope;$('sc').dataset.s=scope===''?"Todo":R[scope][2];$('guess').placeholder="Escribe una calle"};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u!==''&&tab==='uf')tab='list';
  ui();fly(home());say(u===''?"Toda la ciudad.":`Solo ${R[u][0]}: ${fmt(states[u].n)} calles.`);
}
pick.onchange=()=>{setScope(pick.value===''?'':+pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
// só o que se sabe sobre quem ou o que dá nome à rua; sem isso, não mostra nada
function tell(m){$('fact').textContent=m.f||'';$('fact').hidden=!m.f}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  if(!words(q).join(''))return false;
  $('fact').hidden=true;
  const hit=look(q);
  if(!hit){say(/^\S*\s*(\d+|[a-z])$/i.test(q.trim())&&TIPO.test(fold(q))?"Las calles solo con número o letra no entran en el juego.":near(q)?`¡Casi! Revisa la ortografía de “${q}”.`:`No encontré “${q}”${scope===''?'':" en esta región"}.`,true);return false}
  if(hit.many){say(`${hit.many} calles tienen “${q}” en el nombre. Escribe un poco más.`,true);return false}
  if(hit.out){say(`${hit.out.n} queda en otra región. Estás jugando solo ${R[scope][0]}.`,true);return false}
  const m=hit.m,left=hit.all.filter(x=>x!==m&&!has.has(x.id)),same=left.filter(x=>x.n===m.n).length;
  const more=same?" Hay otra con ese nombre: incluye la región.":left.length?" Hay otra con nombre parecido: escribe el nombre completo.":'';
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n} ya está encendida.${more}`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();say(m.n+(more&&'.'+more))}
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
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();ui();draw();say(byId.get(i).n+" se deshizo.")};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();ask(false);say("Ciudad apagada otra vez.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop/ruas';
let shot=null,shotUrl='',shotN=0,saver=null;
async function makeCard(u,hgt){
  await Promise.all(['700 80px "Barlow Condensed"','600 40px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f,'ãç0').catch(()=>{})));
  const w=1080,q=70,e=document.createElement('canvas'),c=e.getContext('2d');e.width=w;e.height=hgt;
  const pool=M.filter(m=>u===''||m.u===u),got=pool.filter(m=>has.has(m.id)),fr=[got.length/pool.length,sum(got)/sum(pool)];
  const cond=(z,b=700)=>`${b} ${z}px "Barlow Condensed","Arial Narrow",sans-serif`,body=(z,b=500)=>`${b} ${z}px Barlow,system-ui,sans-serif`;
  const say=(t,x,y,f,k='ink',al='left')=>{c.font=f;c.fillStyle=col[k];c.textAlign=al;c.fillText(t,x,y);return c.measureText(t).width};
  // fundo
  const g=c.createRadialGradient(w*.8,hgt*.15,0,w*.8,hgt*.15,hgt);g.addColorStop(0,col.sea2);g.addColorStop(1,col.sea);c.fillStyle=g;c.fillRect(0,0,w,hgt);
  const story=hgt>1500,top=story?230:112;
  c.textBaseline='alphabetic';
  say("Calles de Rio Grande, Brasil",q,top,body(34,600),'soft');
  const name=u===''?"Toda la ciudad":R[u][0];let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say('de '+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say('calles',q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u===''?BR:states[u].b,k=Math.min((w-2*q)/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.roundRect(q,y0,w-2*q,y1-y0,28);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.lineCap='round';c.beginPath();c.fillStyle=col.land;c.fill(land);c.fillStyle=col.sea;c.fill(agua);
  c.strokeStyle=col.line;c.globalAlpha=.35;c.lineWidth=.8/k;c.stroke(fundo);c.lineWidth=1.6/k;
  for(const x in states){c.globalAlpha=u===''||+x===u?.95:.25;c.stroke(states[x].lines)}c.globalAlpha=1;
  for(const m of got){c.strokeStyle=tint(m.u);c.lineWidth=Math.max(3.4,Math.min(10,k*.3))*(1+.2*(m.c-1))/k;c.stroke(m.path)}
  c.restore();
  // números em vidro
  const bw=(w-2*q-24)/2;
  ["de las calles","de los kilómetros"].forEach((t,i)=>{
    const x=q+i*(bw+24);c.beginPath();c.roundRect(x,sy,bw,172,28);c.fillStyle=col.glass;c.fill();c.strokeStyle=col.edge;c.lineWidth=2;c.stroke();
    say(pct(fr[i]),x+30,sy+76,cond(80));say(t,x+30,sy+116,body(30,600),'soft');
    c.beginPath();c.roundRect(x+30,sy+136,bw-60,18,9);c.fillStyle=col.rule;c.fill();
    const v=fr[i];if(v>0){c.save();c.clip();c.fillStyle=u===''?col.ink:tint(u);c.fillRect(x+30,sy+136,Math.max(6,(bw-60)*v),18);c.restore()}
  });
  say(LINK,w/2,by+22,body(31,600),'soft','center');
  return new Promise((ok,no)=>e.toBlob(x=>x?ok(x):no(Error('imagem')),'image/png'));
}
const kSay=t=>$('k-msg').textContent=t,kName=()=>`ruas-rio-grande${$('k-uf').value===''?'':'-'+fold(R[+$('k-uf').value][2]).replace(/ /g,'-')}.png`;
const kFile=()=>new File([shot],kName(),{type:'image/png'});
async function preview(){
  const n=++shotN;kSay('');shot=null;
  try{const b=await makeCard($('k-uf').value===''?'':+$('k-uf').value,+$('k-fmt').value);if(n!==shotN)return;shot=b}catch{kSay("No pude generar la imagen.");return}
  URL.revokeObjectURL(shotUrl);$('k-img').src=shotUrl=URL.createObjectURL(shot);
  let can=false;try{can=!!navigator.canShare?.({files:[kFile()]})}catch{}
  $('k-send').hidden=!can;$('k-copy').hidden=!(window.ClipboardItem&&navigator.clipboard?.write);
}
$('share').onclick=()=>{if(!M.length)return;$('k-uf').innerHTML=pick.innerHTML;$('k-uf').value=scope;$('card').showModal();preview()};
$('k-uf').onchange=$('k-fmt').onchange=preview;
$('k-x').onclick=()=>$('card').close();
$('card').onclick=e=>{if(e.target===$('card')){const r=$('card').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card').close()}};
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Calles de Rio Grande",text:"¿Cuántas calles de Rio Grande puedes nombrar? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("No pude compartir desde aquí. Usa Descargar.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Imagen guardada.")}catch{kSay("La imagen no se guardó.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Imagen descargada.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Imagen copiada. Solo pégala.")}catch{kSay("El navegador no dejó copiar. Usa Descargar.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('ruas.json?v=4');if(!r.ok)throw 0;
  const t=await r.json();
  M=t.ruas.map(s=>{const l=s.g.map(dec),path=new Path2D();l.forEach(a=>trace(path,a));return{id:s.i,n:s.n,u:s.r,p:s.m,c:s.c,x:s.x,f:TR[s.i]||s.f,l,path,b:box(l),t:miolo(words(semTipo(s.n))),w:words(semTipo(s.n))}});
  [...M].sort(by).forEach((m,i)=>m.rk=i+1);
  for(const m of M){byId.set(m.id,m);chaves(m.n).forEach((k,i)=>add(K[i],k,m))}
  R.forEach((_,u)=>{const l=M.filter(m=>m.u===u).sort(by),lines=new Path2D(),b={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};l.forEach((m,i)=>{m.sk=i+1;lines.addPath(m.path);b.x0=Math.min(b.x0,m.b.x0);b.y0=Math.min(b.y0,m.b.y0);b.x1=Math.max(b.x1,m.b.x1);b.y1=Math.max(b.y1,m.b.y1)});states[u]={n:l.length,b,lines}});
  fundo=new Path2D();t.fundo.forEach(a=>trace(fundo,dec(a)));
  viz=area(t.vizinhos);agua=area(t.agua);land=area(t.terra);
  alias=t.alias;G.ids=fix(G.ids);has=new Set(G.ids);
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
const mostra=()=>{const v=recs().t['ruas'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['ruas']||0;if(!velho||feito<velho){l.t['ruas']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
