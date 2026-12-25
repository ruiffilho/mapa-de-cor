document.documentElement.lang='en';document.title="São Paulo rail";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Map of the metro and train lines of Greater São Paulo\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>São Paulo rail</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Games</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"All\"><select id=\"scope\" aria-label=\"Scope\"><option value=\"\">Whole network</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Line or station\" aria-label=\"Line or station name\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Light up</button></form>\n    <div id=\"msg\" role=\"status\">Loading the map…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Zoom in\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Zoom out\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"See the whole network\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Language\"><option value=\"pt\">PT</option><option value=\"en\" selected>EN</option><option value=\"es\">ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Open or close the list\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">of 186 stations</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Share my map</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Sign in to save your progress</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Sign out</button><button class=\"lk\" id=\"c-del\">Delete account</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Found</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Lines</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Missing</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Undo</button><button class=\"btn\" id=\"reset\">Start over</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">Erase all your progress, on every line?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancel</button><button class=\"btn red\" id=\"yes\">Erase</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">Found a mistake?</button> <span id=\"saved\"></span> Tracks: © contributors to <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>. IBGE boundaries. Network in operation in December 2026.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Sign in</h2>\n  <button id=\"l-google\" type=\"button\">Continue with Google</button>\n  <form id=\"l-form\"><label>Email<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Password<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Sign in</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Create account</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Forgot password</button><button class=\"lk\" id=\"l-close\" type=\"button\">Close</button></div>\n  <small>We only keep your sign-in data (email and, with Google, name and profile photo) and your answers in the games. You can delete your account whenever you want.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Report a mistake</h2><form id=\"e-form\"><label>What's wrong? If a name wasn't accepted, say which one.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Send</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancel</button></div><small>Only the game, the language and the last message on screen go with it. Nothing about you.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">Map complete!</h2><p id=\"f-q\"></p><p id=\"f-p\">You got them all.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Share</button><button class=\"btn\" type=\"button\" id=\"f-c\">Close</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">Delete account?</h2><p>Your account and your progress in every game will be erased. This can't be undone.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancel</button><button class=\"btn red\" id=\"d-yes\">Delete</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Share map</h2><button id=\"k-x\" aria-label=\"Close\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Card map\"></select><select id=\"k-fmt\" aria-label=\"Format\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Card preview\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Share</button><button class=\"btn\" id=\"k-down\">Download</button><button class=\"btn\" id=\"k-copy\" hidden>Copy</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="trilhos-sp";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["Thank you! Your report was sent.","Couldn't send it. Try again."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('trilhos-sp'),idioma:S('en'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"Azul":"It was Brazil's first metro line, opened in 1974.","Verde":"It was born in 1991, beneath the city's most famous avenue.","Vermelha":"It crosses the city from east to west.","Amarela":"It was the first in Latin America with driverless trains, in 2010.","Lilás":"It opened in 2002, cut off from the rest of the metro, and only joined it in 2018.","Laranja":"It is the newest in the network: it opened in July 2026.","Rubi":"It follows the path of the state's first railroad, from 1867.","Diamante":"It uses the tracks of the old Sorocabana Railroad.","Esmeralda":"It runs almost entirely along a river.","Turquesa":"It links the capital to the cities of the ABC region.","Coral":"It is the one that goes farthest into the east of the metropolitan area.","Safira":"It follows a river's floodplain, in the east of the city.","Jade":"It opened in 2018 to reach the international airport.","Prata":"It was the city's first monorail, in 2014.","Ouro":"It is a monorail, opened in March 2026.","Jabaquara-Comitê Paralímpico Brasileiro":"The Paralympic Training Center, one of the largest in the world, is nearby.","São Judas":"The nearby shrine of Saint Jude Thaddeus is packed on the 28th of every month.","Vergueiro-Sebrae":"It is the station for the São Paulo Cultural Center.","Japão-Liberdade":"It is on the square of the Japanese street fair, held on weekends.","Sé":"It is at the city's zero marker, in front of the cathedral.","São Bento":"It was one of the cradles of Brazilian hip-hop, in the 1980s.","Luz":"The historic building, from 1901, was made with materials brought from England.","Tiradentes":"It bears the name of the martyr of the Minas Gerais conspiracy.","Armênia":"It honors the Armenian community. The station used to be called Ponte Pequena.","Portuguesa-Tietê":"It serves the largest bus terminal in Latin America.","Carandiru":"Where the famous prison once stood there is now the Youth Park.","Jardim São Paulo-Ayrton Senna":"It honors the three-time Formula 1 world champion.","Parada Inglesa":"The name comes from a stop on the old Cantareira tramway.","Tucuruvi":"In Tupi, it is the name of a kind of grasshopper.","Vila Prudente":"It honors Prudente de Morais, Brazil's first civilian president.","Tamanduateí":"It is the name of the river that runs beside it.","Sacomã":"The name comes from the Saccoman brothers, Frenchmen who had a roof-tile factory.","Santos-Imigrantes":"The name joins Pelé's team and the highway that goes down to the coast.","Chácara Klabin":"The name comes from the Klabin family, former owners of the land.","Brigadeiro":"It honors Brigadier Luís Antônio, not the chocolate sweet.","Trianon-Masp":"It is the station of the museum with the 74-meter open span.","Clínicas":"It serves the largest hospital complex in Latin America.","Santuário Nossa Senhora de Fátima-Sumaré":"It is inside a viaduct. Its glass walls bear portraits by the artist Alex Flemming.","Vila Madalena":"It is the station for the neighborhood of bars and of Batman's Alley.","Corinthians-Itaquera":"It is next to the stadium that opened the 2014 World Cup.","Artur Alvim":"It bears the name of an engineer of the Central do Brasil Railroad.","Vila Matilde":"It is the land of the Nenê samba school, founded in 1949.","Penha-Lojas Besni":"The name comes from Our Lady of Penha. A penha is a rocky crag.","Carrão-Assaí Atacadista":"It honors Conselheiro Carrão, a politician of the Empire.","Tatuapé":"In Tupi, it means the armadillo's path.","Belém":"The name comes from the parish of São José do Belém.","Bresser-Mooca":"It recalls Carlos Bresser, a German engineer who lived in the city in the 19th century.","Pedro II":"It bears the name of Brazil's second and last emperor.","Anhangabaú":"The name comes from Tupi and refers to Anhangá, a feared spirit.","República":"It is the station for the Copan and the Edifício Itália.","Santa Cecília":"It bears the name of the patron saint of musicians.","Marechal Deodoro":"He was Brazil's first president.","Palmeiras-Barra Funda":"It is next to the Latin America Memorial, designed by Oscar Niemeyer.","Higienópolis-Mackenzie":"It is next to the university that shares its name.","Oscar Freire":"The street of luxury shops honors a physician from Bahia.","Faria Lima":"It honors the mayor who got the metro works started, in the 1960s.","Pinheiros":"The name recalls the araucaria pines that once grew in the area.","Butantã":"It is the neighborhood of the institute famous for its snakes and vaccines.","São Paulo-Morumbi":"It bears the name of the team whose stadium is in the neighborhood.","Capão Redondo":"It is the land of Mano Brown, of the rap group Racionais MC's.","Giovanni Gronchi":"He was president of Italy, from 1955 to 1962.","Santo Amaro":"It was a separate municipality until 1935.","Largo Treze":"The square's full name is Treze de Maio, the 13th of May, the date slavery was abolished.","Borba Gato":"The explorer has a statue about 10 meters tall nearby.","Brooklin":"The name comes from the New York borough.","Moema":"It is the name of the Indigenous woman who swims after her lover's ship in the poem “Caramuru”.","AACD-Servidor":"It is between the AACD headquarters and the state employees' hospital.","Hospital São Paulo":"It is Unifesp's hospital.","João Paulo I":"He was pope for only 33 days, in 1978.","Freguesia do Ó":"The name comes from Our Lady of the O. Gilberto Gil mentioned it in “Punk da Periferia”.","Santa Marina":"It was the name of a big glass factory in the area.","Sesc-Pompeia":"The Sesc here was created by Lina Bo Bardi in an old drum factory.","Perdizes":"The name comes from the partridges once raised on a farm in the area.","Lapa":"There are two different stations with the same name, one on each line.","Pirituba":"In Tupi, it means a place with plenty of piri, a kind of reed.","Jaraguá":"The peak beside it is the capital's highest point, at 1,135 meters.","Perus":"It had one of Brazil's first big cement factories, opened in 1926.","Caieiras":"The name comes from the lime kilns that existed in the area.","Franco da Rocha":"It bears the name of the psychiatrist who founded the Juquery Hospital.","Jundiaí":"It is known as the land of grapes. The name comes from the jundiá, a catfish.","Júlio Prestes":"He was elected president in 1930 and never took office. The building holds the Sala São Paulo concert hall.","Imperatriz Leopoldina":"She was Dom Pedro I's first wife.","Presidente Altino":"Altino Arantes governed the state when the office was still called president.","Osasco":"The name is that of a small town in northern Italy.","Quitaúna":"It is known for its Army barracks.","General Miguel Costa":"He was one of the leaders of the column that crossed Brazil in the 1920s.","Carapicuíba":"It was born of a 16th-century Jesuit village that is still standing.","Antônio João":"He was a Brazilian soldier, a hero of the Paraguayan War.","Ambuitá":"It reopened in April 2025.","Amador Bueno":"He was acclaimed king of São Paulo in 1641, and refused.","Ceasa":"It is next to the country's largest fresh food wholesale market.","Villa Lobos-Jaguaré":"It bears the name of the composer of the Bachianas Brasileiras.","Cidade Universitária":"It is one of the gateways to USP.","Hebraica-Rebouças":"The Rebouças brothers were two of Brazil's first Black engineers.","Berrini":"It honors the engineer Luís Carlos Berrini.","Jurubatuba-Senac":"In Tupi, it means a place of many jerivás, a kind of palm.","Autódromo":"It serves the São Paulo Formula 1 Grand Prix track.","Grajaú":"It is the land of the singer Criolo.","Bruno Covas/Mendes-Vila Natal":"It honors the mayor who died in 2021.","Juventus-Mooca":"Juventus plays on Rua Javari, where Pelé scored one of his most famous goals, in 1959.","Ipiranga":"Independence was proclaimed on the banks of the stream of the same name, in 1822.","São Caetano do Sul":"It is the city with the country's best human development index.","Prefeito Celso Daniel-Santo André":"It honors the city's mayor, killed in 2002.","Capuava":"It is next to the ABC petrochemical complex.","Mauá":"It bears the name of the baron who built Brazil's first railroad.","Rio Grande da Serra":"It is the closest station to Paranapiacaba, the railway village of the English.","Dom Bosco":"He was the Italian priest who founded the Salesians.","José Bonifácio":"A politician and scientist, he was a central figure in Brazil's Independence.","Guaianases":"It bears the name of an Indigenous people who lived in the region.","Ferraz de Vasconcelos":"It is known as the cradle of the Italia grape in Brazil.","Braz Cubas":"He was a Portuguese colonizer, not the character by Machado de Assis.","Mogi das Cruzes":"It is one of the country's largest producers of persimmons and vegetables.","Estudantes":"The name comes from the universities nearby.","USP Leste":"It serves the university's campus in the east of the city.","Comendador Ermelino":"He was the son of the industrialist Francesco Matarazzo.","São Miguel Paulista":"It is near one of the oldest churches in the state, from 1622.","Itaim Paulista":"Itaim means “small stone” in Tupi.","Itaquaquecetuba":"In Tupi, it means a place of many bamboos that cut like a knife.","Guarulhos-Cecap":"It serves a housing complex designed by Vilanova Artigas.","Aeroporto-Guarulhos":"It serves the country's busiest airport.","São Lucas":"It bears the name of the evangelist, patron saint of physicians.","Vila Tolstói":"It honors the Russian writer of “War and Peace”.","Sapopemba":"The name comes from Tupi and describes the tall, flat roots of certain trees.","Aeroporto de Congonhas":"It is next to the airport of the air shuttle to Rio.","Washington Luís":"He was president of Brazil when the Revolution of 1930 broke out."};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("en-US"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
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
  const p=part(q);if(!p.length&&ES.some(m=>m.w.some(t=>t[0]===chave(q))))return{many:"Several"};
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
  busy=store.set({ids:G.ids,epoch:G.epoch}).then(()=>saved("Progress saved to your account."),()=>saved("Couldn't save to your account; your progress is in this browser."));
  await busy;
}
addEventListener('visibilitychange',()=>{if(document.hidden&&timer)push()});
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}};
const conta={
  colecao:'jogos/trilhos-sp/pessoas',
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
function connect(){saved("Progress saved in this browser.");import('../conta.en.js?v=79745ff4').then(m=>m.iniciar(conta)).catch(()=>{})}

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
const nl=n=>"Line "+n+(has.has(n)?'-'+LN.get(n).n:''),nome=m=>m.t?nl(m.id):m.n;
const quais=m=>m.l.length===1?nl(m.l[0]):"Lines "+m.l.map(n=>n+(has.has(n)?'-'+LN.get(n).n:'')).join(', ').replace(/, ([^,]*)$/,' and $1');
function tip(x,y){
  const m=viz&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  t.innerHTML=m.t?`<b>${nl(m.id)}</b>${has.has(m.id)?'':"What's its name? "}${m.st.length} stations`:`<b>${has.has(m.id)?esc(m.n):"Not found yet"}</b>${quais(m)}`;t.hidden=false;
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
const pct=x=>(100*x).toLocaleString("en-US",{maximumFractionDigits:x<.1?2:1})+'%';
const curto=m=>m.t?m.st.length+" stations":(m.l.length>1?"Lines ":"Line ")+m.l.join(', ');
const pri=m=>LN.has(scope)&&m.l.includes(scope)?scope:m.l[0],ord=(a,b)=>(a.t?0:1)-(b.t?0:1)||(a.t?a.id-b.id:pri(a)-pri(b)||LN.get(pri(a)).st.indexOf(a.id)-LN.get(pri(b)).st.indexOf(b.id));
function ui(){
  const got=G.ids.map(i=>byId.get(i)).filter(m=>m&&inn(m)),pool=M.filter(inn),e=l=>l.filter(m=>!m.t),li=l=>l.filter(m=>m.t);
  const pl=li(pool),gl=li(got),km=l=>l.reduce((s,m)=>s+m.k,0);
  $('cnt').textContent=e(got).length;$('tot').textContent="of "+e(pool).length+" stations";
  $('pct').innerHTML=pl.length===1?(gl.length?`<b>${esc(nome(pl[0]))}</b>, ${fmt(Math.round(pl[0].k))} km`:"This line's name is missing"):`<b>${gl.length}</b> of ${pl.length} lines, <b>${pct(km(gl)/km(pl))}</b> of the kilometers`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  const cor=m=>m.t?tint(m.id):corE(m);
  let h='';
  if(tab==='list'){
    if(!got.length)h=`<p class="note">${LN.has(scope)?"This line has no color yet. What's its name, and which are its stations?":"The network has no color yet. Start with a line or a station you know."}</p><p class="note">The line's name colors the whole route. The station's name lights up the stop on every line that passes through it.</p><p class="note">Short names count, and sponsor names are optional.</p>`;
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(ord):[...got].sort((a,b)=>a.n.localeCompare(b.n,"en"));
      h='<div class="bar">'+[['rec',"Recent"],['pop',"By line"],['az',"A to Z"]].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,m.t?`<b>${esc(nome(m))}</b>`:esc(m.n),curto(m),'',cor(m))).join('');
    }
  }else if(tab==='uf'){
    h=[...LN.values()].map(l=>{const n=l.st.filter(i=>has.has(i)).length,t=l.st.length,c=has.has(l.id)?tint(l.id):'var(--soft)';return row('l'+l.id,has.has(l.id),nl(l.id)+(has.has(l.id)?'':' …'),`${n} of ${t}`,`<u><s style="width:${100*n/t}%"></s></u>`,c)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(ord);
    h=l.length?`<p class="note">What's still missing, line by line, with the first letter.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Hide names":"Show names"}</button></div>`+l.map(m=>row(m.id,0,m.t?`<b>Line ${m.id}-${spoil?m.n:m.n[0]+'…'}</b>`:spoil?esc(m.n):esc(m.n.replace(/^((?:Vila|Jardim|Cidade|São|Santo|Santa|Alto d[ao]|Engenheiro|Prefeito|Presidente|General|Parque|Campo) )?(.).*/,'$1$2…')),curto(m),'','var(--soft)')).join(''):"<p class=\"note\">Nothing missing. You completed the network.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}
  else if(b.dataset.go[0]==='l')setScope(+b.dataset.go.slice(1));else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(m.t?`Line ${m.id}-${m.n}`:m.n);tell(m)}}
};
const pick=$('scope');
function opcoes(){pick.innerHTML="<option value=\"\">Whole network</option><option value=\"metro\">Metro and monorail</option><option value=\"trem\">Commuter rail</option>"+[...LN.keys()].map(n=>`<option value="${n}">${nl(n)}</option>`).join('');pick.value=scope}
const TX={'':"All",metro:"Metro",trem:"Train"},hint=()=>{opcoes();$('sc').dataset.s=TX[scope]||'L. '+scope};
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u!==''&&tab==='uf')tab='list';
  const n=ES.filter(inn).length;
  ui();fly(home());say(u===''?"Whole network.":LN.has(u)?`Only ${nl(u)}: ${n} stations.`:`Only ${u==='metro'?"metro and monorail":"commuter rail"}: ${n} stations.`);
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
  if(!hit){say(near(q)?`Almost! Check the spelling of “${q}”.`:`“${q}” isn't a line or station of this network.`,true);return false}
  if(hit.num){say("The number alone doesn't count: type the line's name.",true);return false}
  if(hit.many){say(`${hit.many} stations have “${q}” in the name. Type a bit more.`,true);return false}
  const m=hit.m;
  if(!inn(m)){say(`${m.t?`Line ${m.id}-${m.n}`:m.n} isn't part of what you're playing now.`,true);return false}
  const more=!m.t&&(hit.all||[]).some(x=>x!==m&&!has.has(x.id))?" There is another with a similar name.":'';
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${nome(m)} is already on the map.${more}`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();if(m.t)opcoes();ui();say(has.size===M.length?`${nome(m)}. You completed the network!`:m.t?nome(m):`${m.n}, ${quais(m).toLowerCase().replace(/-(.)/g,(a,b)=>'-'+b.toUpperCase())}${more&&'.'+more}`)}
  draw();return true;
}
$('form').onsubmit=e=>{e.preventDefault();if(!M.length)return;const i=$('guess');if(guess(i.value.trim()))i.value='';else i.select();i.focus({preventScroll:true})};
// remover um acerto pela lista
const rotulo=m=>m.t?"Line "+m.id+'-'+m.n:m.n;
function comX(h){return h.replace(/<button class="row" data-go="(\d+)"[^]*?<\/button>/g,(t,i)=>`<div class="item">${t}<button class="tira" data-tira="${i}" title="Remove" aria-label="Remove ${esc(rotulo(byId.get(+i)))}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div>`)}
function tira(i){
  const m=byId.get(i),n=[...$('body').querySelectorAll('.tira')].findIndex(b=>+b.dataset.tira===i),t=rotulo(m);
  if(!has.has(i))return;
  G.ids=G.ids.filter(x=>x!==i);has.delete(i);G.gone.push(i);pulses=pulses.filter(p=>p.m!==m);$('fact').hidden=true;
  save();opcoes();ui();draw();say(`${t} was removed from the map.`);
  const l=$('body').querySelectorAll('.tira');l[Math.min(n,l.length-1)]?.focus({preventScroll:true});
}
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();opcoes();ui();draw();say((byId.get(i).t?"Line "+i+'-':'')+byId.get(i).n+" was undone.")};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();opcoes();ask(false);say("The network has no color again.")};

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
  say("São Paulo rail",q,top,body(34,600),'soft');
  const name=u===''?"Whole network":u==='metro'?"Metro and monorail":u==='trem'?"Commuter rail":nl(u);let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say("of "+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say("stations",q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u===''?BR:LN.has(u)?LN.get(u).b:lin.reduce((b,l)=>(grow(b,l.b.x0,l.b.y0),grow(b,l.b.x1,l.b.y1),b),vazia()),k=Math.min((w-2*q-60)/(b.x1-b.x0),(y1-y0-60)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.roundRect(q,y0,w-2*q,y1-y0,28);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.fillStyle=col.land;c.globalAlpha=.55;c.fill(viz);c.globalAlpha=1;c.strokeStyle=col.viz;c.lineWidth=1.6/k;c.stroke(viz);
  const f=u===''?1.7:2;rede(c,k,u,f);paradas(c,k,u,f*(u===''?.95:1));
  c.restore();
  // números em vidro
  const bw=(w-2*q-24)/2;
  [[gl.length/lin.length,lin.length>1?"of the lines":"line name",lin.length>1?`${gl.length} of ${lin.length}`:gl.length?"Got it":"Missing"],[got.length/est.length,"of the stations",pct(got.length/est.length)]].forEach(([v,t,tx],i)=>{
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
  try{const b=await makeCard(/^\d+$/.test($('k-uf').value)?+$('k-uf').value:$('k-uf').value,+$('k-fmt').value);if(n!==shotN)return;shot=b}catch{kSay("Couldn't create the image.");return}
  URL.revokeObjectURL(shotUrl);$('k-img').src=shotUrl=URL.createObjectURL(shot);
  let can=false;try{can=!!navigator.canShare?.({files:[kFile()]})}catch{}
  $('k-send').hidden=!can;$('k-copy').hidden=!(window.ClipboardItem&&navigator.clipboard?.write);
}
$('share').onclick=()=>{if(!M.length)return;$('k-uf').innerHTML=pick.innerHTML;$('k-uf').value=scope;$('card').showModal();preview()};
$('k-uf').onchange=$('k-fmt').onchange=preview;
$('k-x').onclick=()=>$('card').close();
$('card').onclick=e=>{if(e.target===$('card')){const r=$('card').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card').close()}};
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"São Paulo rail",text:"How many São Paulo lines and stations can you name? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("Couldn't share from here. Use Download.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Image saved.")}catch{kSay("The image wasn't saved.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Image downloaded.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Image copied. Just paste it.")}catch{kSay("The browser didn't allow copying. Use Download.")}};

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
  say(G.ids.length?"Welcome back. What's the next one?":"What's the first one?");ui();size();draw();connect();
  if(matchMedia('(hover:hover)').matches)$('guess').focus({preventScroll:true});
}
const ro=new ResizeObserver(size);ro.observe(cv);colors();
const re=()=>{nt=night();colors();if(M.length)ui();draw()};matchMedia('(prefers-color-scheme:dark)').addEventListener('change',re);
const mo=new MutationObserver(re);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
load().catch(()=>say("Couldn't load the map. Reload the page.",true));
{const q=i=>document.getElementById(i),tudo=()=>{const l=M.filter(m=>inn(m));return l.length>0&&l.every(m=>has.has(m.id))},cheio=()=>M.length>0&&M.every(m=>has.has(m.id)),TT=["Best time","Your time","New record!","The previous one was"];let antes=false,inteiro=false,t0=0,z=0,n=0,visto=false,feito=0,velho=0;
const recs=()=>{try{const l=JSON.parse(localStorage.getItem('tempos'));return l&&l.t?l:{t:{}}}catch{return{t:{}}}};
const tempo=d=>{const h=Math.floor(d/36e3),m=Math.floor(d/600)%60;return(h?h+' h ':'')+(h||m?m+' min ':'')+(d%600/10).toLocaleString('en-US',{minimumFractionDigits:1})+' s'};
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
