document.documentElement.lang='es';document.title="Trenes de São Paulo";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Mapa de las líneas de metro y tren del Gran São Paulo\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Trenes de São Paulo</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Juegos</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"Todo\"><select id=\"scope\" aria-label=\"Alcance\"><option value=\"\">Toda la red</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Línea o estación\" aria-label=\"Nombre de la línea o de la estación\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Encender</button></form>\n    <div id=\"msg\" role=\"status\">Cargando el mapa…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Acercar\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Alejar\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"Ver toda la red\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Idioma\"><option value=\"pt\">PT</option><option value=\"en\">EN</option><option value=\"es\" selected>ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Abrir o cerrar la lista\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">de 186 estaciones</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Compartir mi mapa</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Entrar para guardar en la cuenta</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Salir</button><button class=\"lk\" id=\"c-del\">Eliminar cuenta</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Aciertos</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Líneas</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Faltan</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Deshacer</button><button class=\"btn\" id=\"reset\">Reiniciar</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">¿Borrar todo tu progreso, en todas las líneas?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancelar</button><button class=\"btn red\" id=\"yes\">Borrar</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">¿Encontraste un error?</button> <span id=\"saved\"></span> Vías: © colaboradores de <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>. Límites del IBGE. Red en operación en diciembre de 2026.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Entrar</h2>\n  <button id=\"l-google\" type=\"button\">Continuar con Google</button>\n  <form id=\"l-form\"><label>Correo electrónico<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Contraseña<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Entrar</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Crear cuenta</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Olvidé la contraseña</button><button class=\"lk\" id=\"l-close\" type=\"button\">Cerrar</button></div>\n  <small>Guardamos solo los datos de tu inicio de sesión (correo y, con Google, nombre y foto de perfil) y tus aciertos en los juegos. Puedes eliminar la cuenta cuando quieras.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Avisar de un error</h2><form id=\"e-form\"><label>¿Qué está mal? Si es un nombre que no se aceptó, escribe cuál.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Enviar</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancelar</button></div><small>Solo se envían el juego, el idioma y el último mensaje de la pantalla. Nada sobre ti.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">¡Mapa completo!</h2><p id=\"f-q\"></p><p id=\"f-p\">Acertaste todo.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Compartir</button><button class=\"btn\" type=\"button\" id=\"f-c\">Cerrar</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">¿Eliminar cuenta?</h2><p>Tu cuenta y tu progreso en todos los juegos se borrarán. No se puede deshacer.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancelar</button><button class=\"btn red\" id=\"d-yes\">Eliminar</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Compartir mapa</h2><button id=\"k-x\" aria-label=\"Cerrar\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Mapa de la tarjeta\"></select><select id=\"k-fmt\" aria-label=\"Formato\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Vista previa de la tarjeta\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Compartir</button><button class=\"btn\" id=\"k-down\">Descargar</button><button class=\"btn\" id=\"k-copy\" hidden>Copiar</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="trilhos-sp";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["¡Gracias! El aviso se envió.","No pude enviarlo. Inténtalo de nuevo."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('trilhos-sp'),idioma:S('es'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"Azul":"Fue la primera línea de metro de Brasil, abierta en 1974.","Verde":"Nació en 1991, debajo de la avenida más famosa de la ciudad.","Vermelha":"Atraviesa la ciudad de este a oeste.","Amarela":"Fue la primera de América Latina con trenes sin conductor, en 2010.","Lilás":"Abrió en 2002, aislada del resto del metro, y recién se conectó con él en 2018.","Laranja":"Es la más nueva de la red: abrió en julio de 2026.","Rubi":"Sigue el camino del primer ferrocarril del estado, de 1867.","Diamante":"Usa las vías del antiguo Ferrocarril Sorocabana.","Esmeralda":"Corre casi toda a orillas de un río.","Turquesa":"Une la capital con las ciudades del ABC.","Coral":"Es la que va más lejos en el este de la región metropolitana.","Safira":"Sigue por la planicie de un río, en la zona este.","Jade":"Abrió en 2018 para llegar al aeropuerto internacional.","Prata":"Fue el primer monorriel de la ciudad, en 2014.","Ouro":"Es un monorriel, abierto en marzo de 2026.","Jabaquara-Comitê Paralímpico Brasileiro":"Cerca está el Centro de Entrenamiento Paralímpico, uno de los mayores del mundo.","São Judas":"El santuario de San Judas Tadeo, cerca de allí, se llena todos los días 28.","Vergueiro-Sebrae":"Es la estación del Centro Cultural São Paulo.","Japão-Liberdade":"Está en la plaza de la feria japonesa, que se hace los fines de semana.","Sé":"Está en el punto cero de la ciudad, frente a la catedral.","São Bento":"Fue una de las cunas del hip-hop brasileño, en los años 1980.","Luz":"El edificio histórico, de 1901, se hizo con material traído de Inglaterra.","Tiradentes":"Lleva el nombre del mártir de la Conjuración Minera.","Armênia":"Homenajea a la comunidad armenia. Antes, la estación se llamaba Ponte Pequena.","Portuguesa-Tietê":"Atiende la mayor terminal de buses de América Latina.","Carandiru":"Donde estaba la famosa penitenciaría, hoy existe el Parque de la Juventud.","Jardim São Paulo-Ayrton Senna":"Homenajea al piloto tricampeón mundial de Fórmula 1.","Parada Inglesa":"El nombre viene de una parada del antiguo Tren de la Cantareira.","Tucuruvi":"En tupí, es el nombre de un tipo de saltamontes.","Vila Prudente":"Homenajea a Prudente de Morais, primer presidente civil de Brasil.","Tamanduateí":"Es el nombre del río que pasa al lado.","Sacomã":"El nombre viene de los hermanos Saccoman, franceses que tenían una fábrica de tejas.","Santos-Imigrantes":"El nombre une al equipo de Pelé y la autopista que baja al litoral.","Chácara Klabin":"El nombre viene de la familia Klabin, antigua dueña de las tierras.","Brigadeiro":"Homenajea al brigadier Luís Antônio, y no al dulce de chocolate.","Trianon-Masp":"Es la estación del museo con el vano libre de 74 metros.","Clínicas":"Atiende el mayor complejo hospitalario de América Latina.","Santuário Nossa Senhora de Fátima-Sumaré":"Está dentro de un viaducto. Los vidrios tienen retratos hechos por el artista Alex Flemming.","Vila Madalena":"Es la estación del barrio de los bares y del Beco do Batman.","Corinthians-Itaquera":"Está al lado del estadio que abrió el Mundial de 2014.","Artur Alvim":"Lleva el nombre de un ingeniero del Ferrocarril Central do Brasil.","Vila Matilde":"Es la tierra de la escuela de samba Nenê, fundada en 1949.","Penha-Lojas Besni":"El nombre viene de Nuestra Señora de la Peña. Una peña es un peñasco.","Carrão-Assaí Atacadista":"Homenajea al Consejero Carrão, político del Imperio.","Tatuapé":"En tupí, quiere decir camino del armadillo.","Belém":"El nombre viene de la parroquia de São José do Belém.","Bresser-Mooca":"Recuerda a Carlos Bresser, ingeniero alemán que vivió en la ciudad en el siglo XIX.","Pedro II":"Lleva el nombre del segundo y último emperador de Brasil.","Anhangabaú":"El nombre viene del tupí y habla de Anhangá, un espíritu temido.","República":"Es la estación del Copan y del Edificio Italia.","Santa Cecília":"Lleva el nombre de la patrona de los músicos.","Marechal Deodoro":"Fue el primer presidente de Brasil.","Palmeiras-Barra Funda":"Está al lado del Memorial de América Latina, proyecto de Oscar Niemeyer.","Higienópolis-Mackenzie":"Está al lado de la universidad que comparte el nombre con ella.","Oscar Freire":"La calle de las tiendas de lujo homenajea a un médico bahiano.","Faria Lima":"Homenajea al alcalde que puso en marcha las obras del metro, en los años 1960.","Pinheiros":"El nombre recuerda a las araucarias que había en la región.","Butantã":"Es el barrio del instituto famoso por las serpientes y las vacunas.","São Paulo-Morumbi":"Lleva el nombre del equipo del estadio que está en el barrio.","Capão Redondo":"Es la tierra de Mano Brown, del grupo de rap Racionais MC's.","Giovanni Gronchi":"Fue presidente de Italia, de 1955 a 1962.","Santo Amaro":"Fue un municipio separado hasta 1935.","Largo Treze":"El nombre completo de la plaza es Treze de Maio, fecha de la abolición de la esclavitud.","Borba Gato":"El bandeirante tiene una estatua de unos 10 metros cerca de allí.","Brooklin":"El nombre viene del barrio de Nueva York.","Moema":"Es el nombre de la indígena que nada detrás del barco de su amado en el poema “Caramuru”.","AACD-Servidor":"Está entre la sede de la AACD y el hospital de los empleados del estado.","Hospital São Paulo":"Es el hospital de la Unifesp.","João Paulo I":"Fue papa por apenas 33 días, en 1978.","Freguesia do Ó":"El nombre viene de Nuestra Señora de la O. Gilberto Gil la citó en “Punk da Periferia”.","Santa Marina":"Era el nombre de una gran fábrica de vidrio de la región.","Sesc-Pompeia":"El Sesc de aquí fue creado por Lina Bo Bardi en una antigua fábrica de tambores.","Perdizes":"El nombre viene de las perdices que se criaban en una quinta de la región.","Lapa":"Son dos estaciones diferentes con el mismo nombre, una en cada línea.","Pirituba":"En tupí, quiere decir lugar con mucho piri, una especie de junco.","Jaraguá":"El pico de al lado es el punto más alto de la capital, con 1.135 metros.","Perus":"Tuvo una de las primeras grandes fábricas de cemento de Brasil, abierta en 1926.","Caieiras":"El nombre viene de los hornos de cal que había en la región.","Franco da Rocha":"Lleva el nombre del psiquiatra que fundó el Hospital de Juquery.","Jundiaí":"Es conocida como la tierra de la uva. El nombre viene del jundiá, un bagre.","Júlio Prestes":"Fue elegido presidente en 1930 y no asumió. El edificio alberga la Sala São Paulo.","Imperatriz Leopoldina":"Fue la primera esposa de Pedro I.","Presidente Altino":"Altino Arantes gobernó el estado cuando el cargo todavía se llamaba presidente.","Osasco":"El nombre es el de un pueblito del norte de Italia.","Quitaúna":"Es conocida por los cuarteles del Ejército.","General Miguel Costa":"Fue uno de los líderes de la columna que cruzó Brasil en los años 1920.","Carapicuíba":"Nació de una aldea jesuítica del siglo XVI que todavía está en pie.","Antônio João":"Fue un militar brasileño, héroe de la Guerra del Paraguay.","Ambuitá":"Se reabrió en abril de 2025.","Amador Bueno":"Fue aclamado rey de São Paulo en 1641, y lo rechazó.","Ceasa":"Está al lado del mayor mercado mayorista de alimentos frescos del país.","Villa Lobos-Jaguaré":"Lleva el nombre del compositor de las Bachianas Brasileiras.","Cidade Universitária":"Es una de las puertas de entrada de la USP.","Hebraica-Rebouças":"Los hermanos Rebouças fueron dos de los primeros ingenieros negros de Brasil.","Berrini":"Homenajea al ingeniero Luís Carlos Berrini.","Jurubatuba-Senac":"En tupí, quiere decir lugar de muchos jerivás, una especie de palmera.","Autódromo":"Atiende la pista del Gran Premio de São Paulo de Fórmula 1.","Grajaú":"Es la tierra del cantante Criolo.","Bruno Covas/Mendes-Vila Natal":"Homenajea al alcalde que murió en 2021.","Juventus-Mooca":"El Juventus juega en la Rua Javari, donde Pelé hizo, en 1959, uno de sus goles más famosos.","Ipiranga":"A orillas del arroyo del mismo nombre se proclamó la Independencia, en 1822.","São Caetano do Sul":"Es la ciudad con el mejor índice de desarrollo humano del país.","Prefeito Celso Daniel-Santo André":"Homenajea al alcalde de la ciudad, asesinado en 2002.","Capuava":"Está junto al polo petroquímico del ABC.","Mauá":"Lleva el nombre del barón que construyó el primer ferrocarril de Brasil.","Rio Grande da Serra":"Es la estación más cercana a Paranapiacaba, la villa ferroviaria de los ingleses.","Dom Bosco":"Fue el sacerdote italiano que fundó a los salesianos.","José Bonifácio":"Político y científico, fue figura central de la Independencia de Brasil.","Guaianases":"Lleva el nombre de un pueblo indígena que vivía en la región.","Ferraz de Vasconcelos":"Es conocida como la cuna de la uva Italia en Brasil.","Braz Cubas":"Fue un colonizador portugués, y no el personaje de Machado de Assis.","Mogi das Cruzes":"Es uno de los mayores polos de caqui y de hortalizas del país.","Estudantes":"El nombre viene de las universidades que están cerca.","USP Leste":"Atiende el campus de la universidad en la zona este.","Comendador Ermelino":"Era hijo del industrial Francesco Matarazzo.","São Miguel Paulista":"Está cerca de una de las iglesias más antiguas del estado, de 1622.","Itaim Paulista":"Itaim quiere decir “piedra pequeña”, en tupí.","Itaquaquecetuba":"En tupí, quiere decir lugar de muchas cañas que cortan como cuchillo.","Guarulhos-Cecap":"Atiende un conjunto de viviendas proyectado por Vilanova Artigas.","Aeroporto-Guarulhos":"Atiende el aeropuerto con más movimiento del país.","São Lucas":"Lleva el nombre del evangelista, patrono de los médicos.","Vila Tolstói":"Homenajea al escritor ruso de “Guerra y paz”.","Sapopemba":"El nombre viene del tupí y describe las raíces altas y achatadas de ciertos árboles.","Aeroporto de Congonhas":"Está al lado del aeropuerto del puente aéreo a Río.","Washington Luís":"Era el presidente de Brasil cuando estalló la Revolución de 1930."};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("es-AR"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// cores oficiais; no tema escuro, as mais fechadas clareiam um pouco
const DARK={1:'#2b7fd4',2:'#17a37f',3:'#f04a42',5:'#b65bb0',7:'#e0338b',8:'#a9b3aa',10:'#12b2da',12:'#4668c9',15:'#d3d8db',17:'#e09a1a'},LIGHT={8:'#7d877f',15:'#8b9195',4:'#eec300'};
const night=()=>getComputedStyle(document.documentElement).colorScheme!=='light'&&(document.documentElement.dataset.theme==='dark'||document.documentElement.dataset.theme!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
let nt=night();
const tint=n=>(nt?DARK:LIGHT)[n]||LN.get(n).c;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const ABBR={s:'sao',sta:'santa',sto:'santo',jd:'jardim',jdim:'jardim',vl:'vila',v:'vila',pq:'parque',eng:'engenheiro',gen:'general',com:'comendador',cmte:'comandante',cte:'comandante',pref:'prefeito',pres:'presidente',mal:'marechal',ver:'vereador',n:'nossa',sra:'senhora',hosp:'hospital',univ:'universitaria',aerop:'aeroporto',cid:'cidade',imp:'imperatriz',dom:'dom'};
const som=s=>s.replace(/ph/g,'f').replace(/th/g,'t').replace(/ck/g,'c').replace(/z/g,'s').replace(/y/g,'i').replace(/w/g,'v').replace(/(.)\1+/g,'$1');
const words=s=>fold(s).replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean).map(w=>som(ABBR[w]||w));
const limpa=s=>fold(s).replace(/^(a\s+)?(estacao|terminal)\s+(d[aeo]s?\s+)?(?=\S)/,'');
const chave=s=>words(s).join('');
const LX={vermelho:'vermelha',amarelo:'amarela',lilas:'lilás',roxa:'lilás',dourada:'ouro',prateada:'prata',esmeraldas:'esmeralda',blue:'azul',green:'verde',red:'vermelha',roja:'vermelha',rojo:'vermelha',yellow:'amarela',amarilla:'amarela',amarillo:'amarela',lilac:'lilás',lila:'lilás',purple:'lilás',orange:'laranja',naranja:'laranja',anaranjada:'laranja',ruby:'rubi',diamond:'diamante',emerald:'esmeralda',turquoise:'turquesa',sapphire:'safira',zafiro:'safira',silver:'prata',plata:'prata',plateada:'prata',gold:'ouro',oro:'ouro'};
let M=[],LN=new Map(),ES=[],byId=new Map(),K=new Map(),KL=new Map();
const add=(k,m)=>{const l=K.get(k)||[];if(!l.includes(m))l.push(m);K.set(k,l)};
function part(q){ // pedaço do nome: "Gronchi", "Vila Natal"
  const W=words(limpa(q));if(!W.length||W.join('').length<4||/^(vila|jardim|sao|santa|santo|cidade|alto|campo|prefeito|presidente|engenheiro|parque|general)$/.test(W.join('')))return[];
  return ES.filter(m=>m.w.some(t=>t.some((_,i)=>W.every((x,j)=>x===t[i+j]))));
}
function look(q){
  const l=fold(q).replace(/^(a\s+|la\s+)?(linha|linea|line)\s*/,''),c=l.replace(/^\d+[\s–-]*/,''),k=chave(c),x=KL.get(k)||KL.get(chave(LX[fold(c)]||'-'));
  if(x)return{m:x};
  if(/^\s*(?:linha|linea|line)\b|^\s*\d+\s*$/.test(fold(q)))return{num:true};
  const e=K.get(chave(q))||K.get(chave(limpa(q)));
  if(e)return e.length>1?{many:e.length}:{m:e[0],all:part(q)};
  const p=part(q);if(!p.length&&ES.some(m=>m.w.some(t=>t[0]===chave(q))))return{many:"Varias"};
  return p.length===1?{m:p[0],all:p}:p.length?{many:p.length}:null;
}
function near(q){ // uma letra de diferença
  const k=chave(limpa(q));if(k.length<4)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const n of [...K.keys(),...KL.keys()])if(one(n,k))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='trilhos-sp-v1';
let scope='';
try{const u=localStorage.getItem(KEY+'-area');if(u)scope=/^\d+$/.test(u)?+u:u}catch{}
const inn=m=>scope===''||(m.t?scope===m.id||scope===m.g:scope==='metro'||scope==='trem'?m.l.some(n=>LN.get(n).g===scope):m.l.includes(scope));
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
  colecao:'jogos/trilhos-sp/pessoas',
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
function connect(){saved("Progreso guardado en este navegador.");import('../conta.es.js?v=7da29fc6').then(m=>m.iniciar(conta)).catch(()=>{})}

/* ---------- mapa ---------- */
const cv=$('map'),cx=cv.getContext('2d');
let W=0,H=0,D=1,V={k:1,x:0,y:0},viz,col={},anim=null,pulses=[],queued=false;
const my=l=>-Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180000/Math.PI,X=l=>(l+46.63)*1000,Y0=my(-23.55),Y=l=>my(l)-Y0;
const grow=(b,x,y)=>{b.x0=Math.min(b.x0,x);b.x1=Math.max(b.x1,x);b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y)},vazia=()=>({x0:1e9,y0:1e9,x1:-1e9,y1:-1e9});
function colors(){const e=document.createElement('i');document.body.append(e);for(const k of ['sea','sea2','land','viz','ink','inv','line','paint','flash','soft','glass','edge','rule']){e.style.color='var(--'+k+')';col[k]=getComputedStyle(e).color}e.remove()}
let BR={x0:-360,x1:460,y0:-410,y1:290};
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),16);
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
const FAIXA=5;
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
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.6,Math.min(24,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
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
const nl=n=>"Línea "+n+(has.has(n)?'-'+LN.get(n).n:''),nome=m=>m.t?nl(m.id):m.n;
const quais=m=>m.l.length===1?nl(m.l[0]):"Líneas "+m.l.map(n=>n+(has.has(n)?'-'+LN.get(n).n:'')).join(', ').replace(/, ([^,]*)$/,' y $1');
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
const curto=m=>m.t?m.st.length+" estaciones":(m.l.length>1?"Líneas ":"Línea ")+m.l.join(', ');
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
    if(!got.length)h=`<p class="note">${LN.has(scope)?"Esta línea está sin color. ¿Cómo se llama y cuáles son sus estaciones?":"La red está sin color. Empieza por una línea o una estación que conozcas."}</p><p class="note">El nombre de la línea colorea todo el trayecto. El nombre de la estación enciende la parada en todas las líneas que pasan por ella.</p><p class="note">Vale el nombre corto, y el nombre del patrocinador es opcional.</p>`;
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(ord):[...got].sort((a,b)=>a.n.localeCompare(b.n,"es"));
      h='<div class="bar">'+[['rec',"Recientes"],['pop',"Por línea"],['az','A a Z']].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,m.t?`<b>${esc(nome(m))}</b>`:esc(m.n),curto(m),'',cor(m))).join('');
    }
  }else if(tab==='uf'){
    h=[...LN.values()].map(l=>{const n=l.st.filter(i=>has.has(i)).length,t=l.st.length,c=has.has(l.id)?tint(l.id):'var(--soft)';return row('l'+l.id,has.has(l.id),nl(l.id)+(has.has(l.id)?'':' …'),`${n} de ${t}`,`<u><s style="width:${100*n/t}%"></s></u>`,c)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(ord);
    h=l.length?`<p class="note">Lo que todavía falta, línea por línea, con la primera letra.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Ocultar nombres":"Mostrar nombres"}</button></div>`+l.map(m=>row(m.id,0,m.t?`<b>Línea ${m.id}-${spoil?m.n:m.n[0]+'…'}</b>`:spoil?esc(m.n):esc(m.n.replace(/^((?:Vila|Jardim|Cidade|São|Santo|Santa|Alto d[ao]|Engenheiro|Prefeito|Presidente|General|Parque|Campo) )?(.).*/,'$1$2…')),curto(m),'','var(--soft)')).join(''):"<p class=\"note\">No falta nada. Completaste la red.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}
  else if(b.dataset.go[0]==='l')setScope(+b.dataset.go.slice(1));else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(m.t?`Línea ${m.id}-${m.n}`:m.n);tell(m)}}
};
const pick=$('scope');
function opcoes(){pick.innerHTML="<option value=\"\">Toda la red</option><option value=\"metro\">Metro y monorriel</option><option value=\"trem\">Tren metropolitano</option>"+[...LN.keys()].map(n=>`<option value="${n}">${nl(n)}</option>`).join('');pick.value=scope}
const TX={'':"Todo",metro:"Metro",trem:"Tren"},hint=()=>{opcoes();$('sc').dataset.s=TX[scope]||'L. '+scope};
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u!==''&&tab==='uf')tab='list';
  const n=ES.filter(inn).length;
  ui();fly(home());say(u===''?"Toda la red.":LN.has(u)?`Solo la ${nl(u)}: ${n} estaciones.`:`Solo ${u==='metro'?"metro y monorriel":"tren metropolitano"}: ${n} estaciones.`);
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
  if(hit.num){say("Solo el número no vale: escribe el nombre de la línea.",true);return false}
  if(hit.many){say(`${hit.many} estaciones tienen “${q}” en el nombre. Escribe un poco más.`,true);return false}
  const m=hit.m;
  if(!inn(m)){say(`${m.t?`Línea ${m.id}-${m.n}`:m.n} no forma parte de lo que estás jugando ahora.`,true);return false}
  const more=!m.t&&(hit.all||[]).some(x=>x!==m&&!has.has(x.id))?" Hay otra con nombre parecido.":'';
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${nome(m)} ya está en el mapa.${more}`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();if(m.t)opcoes();ui();say(has.size===M.length?`${nome(m)}. ¡Completaste la red!`:m.t?nome(m):`${m.n}, ${quais(m).toLowerCase().replace(/-(.)/g,(a,b)=>'-'+b.toUpperCase())}${more&&'.'+more}`)}
  draw();return true;
}
$('form').onsubmit=e=>{e.preventDefault();if(!M.length)return;const i=$('guess');if(guess(i.value.trim()))i.value='';else i.select();i.focus({preventScroll:true})};
// remover um acerto pela lista
const rotulo=m=>m.t?"Línea "+m.id+'-'+m.n:m.n;
function comX(h){return h.replace(/<button class="row" data-go="(\d+)"[^]*?<\/button>/g,(t,i)=>`<div class="item">${t}<button class="tira" data-tira="${i}" title="Quitar" aria-label="Quitar ${esc(rotulo(byId.get(+i)))}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div>`)}
function tira(i){
  const m=byId.get(i),n=[...$('body').querySelectorAll('.tira')].findIndex(b=>+b.dataset.tira===i),t=rotulo(m);
  if(!has.has(i))return;
  G.ids=G.ids.filter(x=>x!==i);has.delete(i);G.gone.push(i);pulses=pulses.filter(p=>p.m!==m);$('fact').hidden=true;
  save();opcoes();ui();draw();say(`${t} salió del mapa.`);
  const l=$('body').querySelectorAll('.tira');l[Math.min(n,l.length-1)]?.focus({preventScroll:true});
}
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();opcoes();ui();draw();say((byId.get(i).t?"Línea "+i+'-':'')+byId.get(i).n+" se deshizo.")};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();opcoes();ask(false);say("Red sin color otra vez.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop/trilhos-sp';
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
  say("Trenes de São Paulo",q,top,body(34,600),'soft');
  const name=u===''?"Toda la red":u==='metro'?"Metro y monorriel":u==='trem'?"Tren metropolitano":nl(u);let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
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
const kSay=t=>$('k-msg').textContent=t,kName=()=>`trilhos-sp${$('k-uf').value?'-'+$('k-uf').value:''}.png`;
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
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Trenes de São Paulo",text:"¿Cuántas líneas y estaciones de São Paulo sabes de memoria? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("No pude compartir desde aquí. Usa Descargar.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Imagen guardada.")}catch{kSay("La imagen no se guardó.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Imagen descargada.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Imagen copiada. Solo pégala.")}catch{kSay("El navegador no dejó copiar. Usa Descargar.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('trilhos.json?v=1');if(!r.ok)throw 0;
  const t=await r.json();
  viz=new Path2D();for(const a of t.viz){a.forEach((c,i)=>i?viz.lineTo(X(c[0]),Y(c[1])):viz.moveTo(X(c[0]),Y(c[1])));viz.closePath()}
  for(const l of t.linhas){const b=vazia(),s=l.g.map(g=>g.map(([x,y,o])=>{const p=[X(x),Y(y),o];grow(b,p[0],p[1]);return p}));LN.set(l.i,{id:l.i,t:true,g:l.t==='CPTM'?'trem':'metro',n:l.n,c:l.c,k:l.k,st:l.st,f:l.f&&TR[l.n],s,b});KL.set(chave(l.n),LN.get(l.i))}
  ES=t.estacoes.map(e=>({id:e.i,n:e.n,l:e.l.sort((a,b)=>a-b),f:e.f&&TR[e.n],p:e.p.map(([x,y,...ls])=>[X(x),Y(y),ls]),w:[e.n,...e.a||[]].map(words)}));
  ES.forEach((m,i)=>{for(const n of [m.n,...t.estacoes[i].a||[]])add(chave(n),m)});
  M=[...LN.values(),...ES];BR=[...LN.values()].reduce((b,l)=>(grow(b,l.b.x0,l.b.y0),grow(b,l.b.x1,l.b.y1),b),vazia());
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
const mostra=()=>{const v=recs().t['trilhos-sp'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['trilhos-sp']||0;if(!velho||feito<velho){l.t['trilhos-sp']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
