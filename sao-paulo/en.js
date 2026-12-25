document.documentElement.lang='en';document.title="Districts of São Paulo";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Map of the city of São Paulo divided into districts\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Districts of São Paulo</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Games</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"All\"><select id=\"scope\" aria-label=\"Scope\"><option value=\"\">Whole city</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Type a district\" aria-label=\"District name\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Paint</button></form>\n    <div id=\"msg\" role=\"status\">Loading the map…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Zoom in\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Zoom out\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"See the whole city\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Language\"><option value=\"pt\">PT</option><option value=\"en\" selected>EN</option><option value=\"es\">ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Open or close the list\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">of 96</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Share my map</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Sign in to save your progress</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Sign out</button><button class=\"lk\" id=\"c-del\">Delete account</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Painted</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Regions</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Missing</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Undo</button><button class=\"btn\" id=\"reset\">Start over</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">Erase all your progress, in every region?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancel</button><button class=\"btn red\" id=\"yes\">Erase</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">Found a mistake?</button> <span id=\"saved\"></span> Simplified city hall boundaries (GeoSampa), population from the 2022 census. Inspired by <a href=\"https://cityquiz.io\">cityquiz.io</a>.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Sign in</h2>\n  <button id=\"l-google\" type=\"button\">Continue with Google</button>\n  <form id=\"l-form\"><label>Email<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Password<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Sign in</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Create account</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Forgot password</button><button class=\"lk\" id=\"l-close\" type=\"button\">Close</button></div>\n  <small>We only keep your sign-in data (email and, with Google, name and profile photo) and your answers in the games. You can delete your account whenever you want.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Report a mistake</h2><form id=\"e-form\"><label>What's wrong? If a name wasn't accepted, say which one.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Send</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancel</button></div><small>Only the game, the language and the last message on screen go with it. Nothing about you.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">Map complete!</h2><p id=\"f-q\"></p><p id=\"f-p\">You got them all.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Share</button><button class=\"btn\" type=\"button\" id=\"f-c\">Close</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">Delete account?</h2><p>Your account and your progress in every game will be erased. This can't be undone.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancel</button><button class=\"btn red\" id=\"d-yes\">Delete</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Share map</h2><button id=\"k-x\" aria-label=\"Close\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Card map\"></select><select id=\"k-fmt\" aria-label=\"Format\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Card preview\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Share</button><button class=\"btn\" id=\"k-down\">Download</button><button class=\"btn\" id=\"k-copy\" hidden>Copy</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="sao-paulo";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["Thank you! Your report was sent.","Couldn't send it. Try again."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('sao-paulo'),idioma:S('en'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"Vila Leopoldina":"Ceagesp, the country's largest wholesale market for fruit, vegetables and flowers, is here.","Cidade Tiradentes":"It gathers one of the largest public housing complexes in Latin America.","Santo Amaro":"It was a separate municipality until 1935, when it became part of the capital.","São Miguel":"It has one of the oldest churches in the state, the Chapel of São Miguel Arcanjo, from 1622.","Saúde":"The name comes from the church of Our Lady of Health.","São Lucas":"It bears the name of the evangelist, patron saint of physicians.","Cambuci":"Cambuci is a fruit of the Atlantic Forest. The graffiti duo Osgemeos grew up here.","Vila Maria":"It was the great electoral stronghold of President Jânio Quadros.","Liberdade":"It is famous for its Japanese culture. Before that, it was where the city's gallows stood.","Vila Prudente":"It honors Prudente de Morais, Brazil's first civilian president.","Cachoeirinha":"It holds the Youth Cultural Center, one of the country's largest public spaces for young people.","Cursino":"The São Paulo Zoo is in this district.","Alto de Pinheiros":"It holds Villa-Lobos Park, named after the composer of the Bachianas Brasileiras.","Limão":"It is home to the newspaper O Estado de S. Paulo.","Itaim Paulista":"Itaim means “small stone” in Tupi.","Parque do Carmo":"It has a grove with thousands of cherry trees, celebrated with a festival every August.","Jaçanã":"It is the destination of the “Eleven O'Clock Train”, by Adoniran Barbosa. The jaçanã is also a bird.","Jaraguá":"It has the city's highest point, Pico do Jaraguá, at 1,135 meters.","Capão Redondo":"It is the land of Mano Brown, of the rap group Racionais MC's.","Santana":"The Anhembi Sambadrome, stage of the city's carnival, is here.","Belém":"The name comes from the parish of São José do Belém.","Moema":"It is the name of the Indigenous woman who swims after her lover's ship in the poem “Caramuru”, from 1781.","Itaquera":"The Corinthians stadium, here, hosted the opening of the 2014 World Cup.","Jaguara":"It comes from Tupi: it is the word that gave us “jaguar”.","José Bonifácio":"It bears the name of the Patriarch of Independence.","Cangaíba":"It has a piece of the Tietê Ecological Park, on the river's floodplain.","Morumbi":"The Bandeirantes Palace, seat of the state government, is here.","Penha":"The name comes from Our Lady of Penha. A penha is a rocky crag.","República":"Oscar Niemeyer's Copan and the Edifício Itália are here.","Tremembé":"It holds the Horto Florestal park, at the foot of the Serra da Cantareira.","Guaianases":"It bears the name of an Indigenous people who lived in the region.","Parelheiros":"It has a crater 3.6 km across, opened by the impact of a celestial body.","Butantã":"USP and the Butantan Institute, famous for its snakes and vaccines, are here.","Cidade Dutra":"It bears the name of Eurico Gaspar Dutra, president of Brazil from 1946 to 1951.","Vila Formosa":"It has one of the largest cemeteries in Latin America.","Tatuapé":"In Tupi, it means the armadillo's path.","Consolação":"It has the oldest cemetery in use in the city, from 1858, where Tarsila do Amaral and Monteiro Lobato lie.","Pirituba":"In Tupi, it means a place with plenty of piri, a kind of reed.","Pinheiros":"The name recalls the araucaria pines. It began as an Indigenous village, in the 16th century.","Jabaquara":"In slavery times, the region's woods were a refuge for those fleeing to the coast.","Campo Belo":"Congonhas Airport is in this district.","Brás":"The name is usually attributed to José Brás, who owned a farm in the area in the 18th century.","Barra Funda":"It holds the Latin America Memorial, designed by Oscar Niemeyer.","Freguesia do Ó":"The name comes from Our Lady of the O. Gilberto Gil mentioned it in the song “Punk da Periferia”.","Sacomã":"The name comes from the Saccoman brothers, Frenchmen who had a roof-tile factory. It holds Heliópolis.","Brasilândia":"The name comes from Brasílio Simões, a merchant who helped build the first church.","Vila Mariana":"It holds the Cinemateca Brasileira, set up in an old slaughterhouse.","Sapopemba":"The name comes from Tupi and describes the tall, flat roots of certain trees.","Lapa":"The name comes from Our Lady of Lapa. A lapa is a cave in the rock.","Anhanguera":"It was the nickname of the explorer Bartolomeu Bueno da Silva: “old devil”, in Tupi.","Raposo Tavares":"It bears the name of the explorer, the same as the highway that passes here.","Perdizes":"The name comes from the partridges once raised on a farm in the area.","Ermelino Matarazzo":"He was the son of the industrialist Francesco Matarazzo. The district holds the USP Leste campus.","Ipiranga":"It was on the banks of this stream that Dom Pedro I proclaimed Independence, in 1822.","Itaim Bibi":"Itaim is “small stone” in Tupi, and Bibi was the nickname of one of the landowners.","Grajaú":"It is the city's most populous district, with 385,000 residents. The singer Criolo grew up here.","Casa Verde":"The name recalls an old farm known for its green-painted house.","Bom Retiro":"It was here that a group of workers founded Corinthians, in 1910.","Carrão":"It honors Conselheiro Carrão, a politician of the Empire. It has a strong Okinawan community.","Santa Cecília":"It bears the name of the patron saint of musicians.","Jardim Paulista":"It holds Trianon Park, a piece of Atlantic Forest on Avenida Paulista.","Jaguaré":"It has a “lighthouse” far from the sea: the Jaguaré Lookout, a tower with a clock.","Artur Alvim":"It bears the name of an engineer who worked on the Central do Brasil Railroad.","Vila Matilde":"It is home to the samba school Nenê de Vila Matilde, founded in 1949.","Vila Andrade":"It holds Paraisópolis. It was the district that gained the most residents between 2010 and 2022.","Perus":"It had one of Brazil's first big cement factories, opened in 1926.","Mooca":"It is home to Juventus. On the Rua Javari field, in 1959, Pelé scored the goal he called the most beautiful of his career.","Pari":"A pari is an Indigenous fish trap, once used in the Tietê.","Sé":"It is where the city was born, in 1554, at the Pátio do Colégio.","Marsilac":"It is the largest district by area and the least populous: 11,000 residents in 208 km².","Tucuruvi":"In Tupi, it means green grasshopper.","Bela Vista":"It holds Bixiga, a stronghold of Italian immigrants, and the Masp, with its 74-meter open span."};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("en-US"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// subprefeituras: [nome, zona]
const UF={"s01":["Perus","N"],"s02":["Pirituba-Jaraguá","N"],"s03":["Freguesia-Brasilândia","N"],"s04":["Casa Verde-Cachoeirinha","N"],"s05":["Santana-Tucuruvi","N"],"s06":["Jaçanã-Tremembé","N"],"s07":["Vila Maria-Vila Guilherme","N"],"s08":["Lapa","O"],"s09":["Sé","C"],"s10":["Butantã","O"],"s11":["Pinheiros","O"],"s12":["Vila Mariana","S"],"s13":["Ipiranga","S"],"s14":["Santo Amaro","S"],"s15":["Jabaquara","S"],"s16":["Cidade Ademar","S"],"s17":["Campo Limpo","S"],"s18":["M'Boi Mirim","S"],"s19":["Capela do Socorro","S"],"s20":["Parelheiros","S"],"s21":["Penha","L"],"s22":["Ermelino Matarazzo","L"],"s23":["São Miguel","L"],"s24":["Itaim Paulista","L"],"s25":["Mooca","L"],"s26":["Aricanduva-Formosa-Carrão","L"],"s27":["Itaquera","L"],"s28":["Guaianases","L"],"s29":["Vila Prudente","L"],"s30":["São Mateus","L"],"s31":["Cidade Tiradentes","L"],"s32":["Sapopemba","L"]};
const ZN={C:"Center",L:"East Zone",N:"North Zone",O:"West Zone",S:"South Zone"};
const nome=s=>ZN[s]||UF[s][0];
// uma cor por zona; cada subprefeitura tem a sua luminosidade, diferente da das vizinhas
const HUE={N:[146,45],L:[41,86],C:[13,76],O:[266,52],S:[334,70]};
const LUM={"s09":55,"s25":41,"s28":71,"s32":67,"s27":38,"s24":61,"s23":54,"s30":58,"s31":48,"s29":51,"s21":64,"s26":74,"s22":45,"s06":38,"s04":50,"s01":62,"s02":44,"s03":68,"s05":74,"s07":56,"s08":38,"s10":56,"s11":74,"s16":56,"s18":47,"s13":70,"s15":42,"s14":74,"s17":60,"s12":52,"s20":38,"s19":65};
const tint=u=>{const[h,q]=HUE[ZN[u]?u:UF[u][1]];return`hsl(${h} ${q}% ${LUM[u]||56}%)`};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- nomes ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'').replace(/luiz/g,'luis');
const ABBR={s:'sao',sta:'santa',sto:'santo',jd:'jardim',jdim:'jardim',jard:'jardim',vl:'vila',v:'vila',pq:'parque',pque:'parque',cid:'cidade',eng:'engenheiro'};
const expand=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g,m=>m==='.'?' ':'').split(/\s+/).map(w=>ABBR[w]||w).join(' ');
const EXTRA={saomiguelpaulista:'saomiguel',freguesia:'freguesiadoo',nossasenhoradoo:'freguesiadoo',vilanovacachoeirinha:'cachoeirinha',vilacarrao:'carrao',vilabrasilandia:'brasilandia',guaianazes:'guaianases',marsillac:'marsilac',parquecarmo:'parquedocarmo',bairrodolimao:'limao',vilaguaianases:'guaianases',conselheirocarrao:'carrao',pracadase:'se',moca:'mooca',vilasantana:'santana'};
// bairros conhecidos que não são distritos: avisa sem entregar em qual ficam
const BAIRROS=new Set("Vila Madalena,Bixiga,Higienópolis,Pacaembu,Paraíso,Aclimação,Vila Olímpia,Brooklin,Heliópolis,Paraisópolis,Interlagos,Cidade Universitária,Luz,Santa Ifigênia,Glicério,Pompeia,Vila Pompeia,Vila Romana,Sumaré,Cerqueira César,Jardins,Jardim Europa,Jardim América,Vila Nova Conceição,Ibirapuera,Mirandópolis,Planalto Paulista,Congonhas,Granja Julieta,Chácara Santo Antônio,Alto da Boa Vista,Campos Elíseos,Vila Buarque,Santa Efigênia,Bresser,Canindé,Jardim Anália Franco,Anália Franco,Vila Carioca,Cidade Patriarca,Vila Ré,Vila Esperança,Itaim,Cidade Jardim,Real Parque,Portal do Morumbi,Vila Clementino,Chácara Klabin,Vila Gumercindo,Bosque da Saúde,Água Funda,Água Branca,Vila Hamburguesa,Vila Anastácio,Parada Inglesa,Imirim,Casa Verde Alta,Jardim São Paulo,Vila Mazzei,Horto Florestal,Cantareira,Edu Chaves,Parque Novo Mundo,Vila Ema,Vila Alpina,Vila Zelina,Teotônio Vilela,Vila Nhocuné,Cidade A.E. Carvalho,Cohab,Jardim Romano,Jardim Miriam,Americanópolis,Santa Catarina,Vila Missionária,Jardim Peri,Vila Penteado,Taipas,Parada de Taipas,Morro Doce,Jardim Bonfiglioli,Previdência,Caxingui,Vila Gomes,Jardim Monte Kemel,Ferreira,Valo Velho,Jardim Rosana,M Boi Mirim,Varginha,Colônia,Bororé,Ilha do Bororé,Cocaia,Veleiros,Rio Bonito".split(',').map(norm));
let M=[],byId=new Map(),names=new Map(),states={};
const find=s=>{for(const x of [s,expand(s),s.replace(/^\s*(distrito|bairro)\s+(d[aeo]s?\s+)?/i,'')]){const k=norm(x),l=names.get(k)||names.get(EXTRA[k]);if(l)return l[0]}return null};
function near(k){ // uma letra de diferença
  if(k.length<4)return false;
  const one=(a,b)=>{if(a.length>b.length)[a,b]=[b,a];if(b.length-a.length>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(a.length===b.length?i+1:i)===b.slice(i+1)};
  for(const [n,l] of names)if(one(n,k)&&l.some(inn))return true;
  return false;
}

/* ---------- estado do jogo ---------- */
const KEY='distritos-sp-v1';
let scope='';
try{const u=localStorage.getItem(KEY+'-area');if(UF[u]||ZN[u])scope=u}catch{}
const em=(u,s)=>!s||u===s||UF[u][1]===s,inn=m=>em(m.u,scope);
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
  colecao:'progresso-sp',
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
const my=l=>-Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180000/Math.PI,X=l=>(l+46.9)*1000,Y0=my(-23.3),Y=l=>my(l)-Y0;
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
const BR={x0:X(-46.826),x1:X(-46.365),y0:Y(-23.356),y1:Y(-24.008)},zonas={},area=s=>states[s]||zonas[s];
const small=()=>innerWidth<=760,TEC=()=>document.documentElement.classList.contains('tec'),side=()=>small()||TEC()?0:374;
function target(b,pad){ // usa o maior espaço livre: ao lado do bloco do palpite ou abaixo dele
  const t=$('top'),R=W-side(),B=H-(TEC()?4:small()?100:0),lim=(w,h)=>Math.min(w/(b.x1-b.x0),h/(b.y1-b.y0),9);
  const l=[[0,Math.max(t.offsetTop+t.offsetHeight,TEC()?130:small()?196:0)]];if(!small())l.push([t.offsetLeft+t.offsetWidth,0]);
  const[k,x,y]=l.map(([x,y])=>[lim(Math.max(80,R-x-2*pad),Math.max(80,B-y-2*pad)),x,y]).sort((a,b)=>b[0]-a[0])[0];
  return{k,x:(x+R)/2-k*(b.x0+b.x1)/2,y:(y+B)/2-k*(b.y0+b.y1)/2};
}
const home=()=>target(scope?area(scope).b:BR,scope?24:14);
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
  c.fillStyle=col.land;if(scope)c.globalAlpha=.35;c.fill(land,'evenodd');c.globalAlpha=1;if(scope)c.fill(area(scope).path);
  pulses=pulses.filter(p=>now-p.t<1500);
  const P=new Map(pulses.map(p=>[p.m,Math.max(0,(now-p.t)/1500)]));
  for(const m of M)if(has.has(m.id)&&(vis(m.b)||m.far)){c.globalAlpha=inn(m)?1:.22;c.fillStyle=tint(m.u);c.fill(m.path,'evenodd');c.globalAlpha=1;const f=P.get(m);if(f!==undefined){c.globalAlpha=1-f;c.fillStyle=col.ink;c.fill(m.path,'evenodd');c.globalAlpha=1}}
  c.strokeStyle=col.line;c.lineWidth=Math.min(1.2,.7+k/6)/k;
  for(const u in states)if(vis(states[u].b)){c.globalAlpha=em(u,scope)?1:.2;c.stroke(states[u].lines)}
  c.globalAlpha=scope?.35:1;
  c.strokeStyle=col.ink;c.lineWidth=Math.min(2.4,1.3+k/3)/k;c.stroke(stateLines);c.globalAlpha=1;if(scope){c.lineWidth=2/k;c.stroke(area(scope).path)}
  c.setTransform(D,0,0,D,0,0);
  for(const p of pulses){const f=Math.max(0,(now-p.t)/1500);c.globalAlpha=1-f;c.strokeStyle=col.ink;c.lineWidth=3;c.beginPath();c.arc(p.m.b.cx*k+V.x,p.m.b.cy*k+V.y,8+44*(1-(1-f)**2),0,7);c.stroke();c.globalAlpha=1}
  if(anim||pulses.length)draw();
}
function size(){
  if(scope&&!area(scope))return void(W=0);
  const o=W&&{x:(W/2-V.x)/V.k,y:(H/2-V.y)/V.k,fit:V.k/home().k};
  W=cv.clientWidth;H=cv.clientHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;
  if(!o||o.fit<1.02)V=home();else{V.x=W/2-V.k*o.x;V.y=H/2-V.k*o.y}
  draw();
}
function zoom(f,x=(W-side()+(small()?0:$('top').offsetWidth))/2,y=H/2){anim=null;const k=Math.max(target(BR,14).k*.7,Math.min(30,V.k*f));f=k/V.k;V={k,x:x-(x-V.x)*f,y:y-(y-V.y)*f};$('tip').hidden=true;draw()}
const go=m=>{const b=m.b,p=Math.max(1.5*Math.max(b.x1-b.x0,b.y1-b.y0),30);fly(target({x0:b.cx-p,x1:b.cx+p,y0:b.cy-p,y1:b.cy+p},14));pulses.push({m,t:performance.now()+300})};
function at(x,y){const u=(x-V.x)/V.k,v=(y-V.y)/V.k;cx.setTransform(1,0,0,1,0,0);return M.find(m=>inn(m)&&u>=m.b.x0&&u<=m.b.x1&&v>=m.b.y0&&v<=m.b.y1&&cx.isPointInPath(m.path,u,v,'evenodd'))}
const hab=n=>n>=1e6?(n/1e6).toLocaleString("en-US",{maximumFractionDigits:1})+"M people":n>=1e4?fmt(Math.round(n/1e3)*1e3)+' people':fmt(n)+' people';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  const f=has.has(m.id);t.innerHTML=f?`<b>${esc(m.n)}</b>Subprefecture: ${UF[m.u][0]}, ${hab(m.p)}`:`<b>Not found yet</b>${ZN[UF[m.u][1]]}, ${hab(m.p)}`;t.hidden=false;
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

const row=(id,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${tint(UF[id]||ZN[id]?id:byId.get(id).u)}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=(a,b)=>b.p-a.p;
let totP=1,totK=1;
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(inn),pool=M.filter(inn),totP=pool.reduce((s,m)=>s+m.p,0),totK=pool.reduce((s,m)=>s+m.k,0),P=got.reduce((s,m)=>s+m.p,0),K=got.reduce((s,m)=>s+m.k,0),pc=(a,b)=>(100*a/b).toLocaleString("en-US",{maximumFractionDigits:a/b<.1?2:1})+'%';
  $('cnt').textContent=fmt(got.length);$('tot').textContent="of "+fmt(pool.length)+' districts';
  $('pct').innerHTML=`<b>${pc(P,totP)}</b> of the population, <b>${pc(K,totK)}</b> of the territory`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=`<p class="note">${scope?nome(scope)+": nothing painted yet. Which one do you know there?":"The map is blank. Start with the place you know best."}</p><p class="note">The 96 official districts count. Smaller neighborhoods, like Vila Madalena, are inside one of them and don't count.</p><p class="note">Accents are optional, and abbreviations such as “Jd.” and “Vl.” work.</p>`;
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"en"));
      h='<div class="bar">'+[['rec',"Recent"],['pop',"Population"],['az',"A to Z"]].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,esc(m.n),hab(m.p))).join('');
    }
  }else if(tab==='uf'){
    const l=s=>M.filter(m=>em(m.u,s)),li=(s,x)=>{const t=l(s),n=t.filter(m=>has.has(m.id)).length;return row(s,n===t.length,x,`${n} of ${t.length}`,`<u><s style="width:${100*n/t.length}%"></s></u>`)};
    h=Object.keys(ZN).map(z=>li(z,`<b>${ZN[z]}</b>`)+(z==='C'?'':'<div class="sub">'+Object.keys(UF).filter(u=>UF[u][1]===z).sort((a,b)=>nome(a).localeCompare(nome(b),"en")).map(u=>li(u,esc(nome(u)))).join('')+'</div>')).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by).slice(0,40);
    h=l.length?`<p class="note">The largest ones still missing, with the first letter.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Hide names":"Show names"}</button></div>`+l.map(m=>row(m.id,0,spoil?esc(m.n):esc(m.n.replace(/^((?:Vila|Jardim|Cidade|Parque|Campo|São|Santo|Santa) )?(.).*/,'$1$2…')),hab(m.p))).join(''):"<p class=\"note\">None missing. You completed the map.</p>";
  }
  $('body').innerHTML=tab==='list'?comX(h):h;
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&M.length){tab=b.id.slice(2);spoil=false;ui();$('body').scrollTop=0}};
$('body').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;if(b.dataset.tira)return tira(+b.dataset.tira);
  if(b.id==='spoil'){spoil=!spoil;ui()}else if(b.dataset.sort){sort=b.dataset.sort;ui()}else if(b.dataset.sortuf){sortUF=b.dataset.sortuf;ui();$('body').scrollTop=0}
  else if(UF[b.dataset.go]||ZN[b.dataset.go])setScope(b.dataset.go);else{const m=byId.get(+b.dataset.go);go(m);if(has.has(m.id)||spoil){say(m.n);tell(m)}}
};

const pick=$('scope');
pick.insertAdjacentHTML('beforeend',"<optgroup label=\"Zones\">"+Object.keys(ZN).map(z=>`<option value="${z}">${ZN[z]}</option>`).join('')+'</optgroup>'+Object.keys(ZN).filter(z=>z!=='C').map(z=>`<optgroup label="Subprefectures, ${ZN[z]}">`+Object.keys(UF).filter(u=>UF[u][1]===z).sort((a,b)=>nome(a).localeCompare(nome(b),"en")).map(u=>`<option value="${u}">${esc(nome(u))}</option>`).join('')+'</optgroup>').join(''));
const hint=()=>{pick.value=scope;$('sc').dataset.s=scope?nome(scope).replace(/^Zona | Zone$/,'').split(/[- ]/)[0]:"All"};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u&&tab==='uf')tab='list';
  ui();fly(home());say(u?`Only ${UF[u]?'the '+nome(u)+' subprefecture':nome(u)}: ${area(u).n} district${area(u).n>1?'s':''}.`:"Whole city.");
}
pick.onchange=()=>{setScope(pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
// só o que se sabe sobre o lugar ou o nome; sem isso, não mostra nada
function tell(m){$('fact').textContent=m.f||'';$('fact').hidden=!m.f}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  const k=norm(q);if(!k)return false;
  const m=find(q);$('fact').hidden=true;
  if(!m){say(k==='itaim'?"There is more than one Itaim. Type the full name.":BAIRROS.has(k)||BAIRROS.has(norm(expand(q)))?`“${q}” is a neighborhood, and only districts count here.`:near(k)||near(norm(expand(q)))?`Almost! Check the spelling of “${q}”.`:`“${q}” isn't one of the 96 districts.`,true);return false}
  if(!inn(m)){say(`${m.n} is in another area. You're playing only here: ${nome(scope)}.`,true);return false}
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n} is already on the map.`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();say(has.size===M.length?`${m.n}. You completed São Paulo!`:m.n)}
  draw();return true;
}
$('form').onsubmit=e=>{e.preventDefault();if(!M.length)return;const i=$('guess');if(guess(i.value.trim()))i.value='';else i.select();i.focus({preventScroll:true})};
// remover um acerto pela lista
const rotulo=m=>m.n;
function comX(h){return h.replace(/<button class="row" data-go="(\d+)"[^]*?<\/button>/g,(t,i)=>`<div class="item">${t}<button class="tira" data-tira="${i}" title="Remove" aria-label="Remove ${esc(rotulo(byId.get(+i)))}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div>`)}
function tira(i){
  const m=byId.get(i),n=[...$('body').querySelectorAll('.tira')].findIndex(b=>+b.dataset.tira===i),t=rotulo(m);
  if(!has.has(i))return;
  G.ids=G.ids.filter(x=>x!==i);has.delete(i);G.gone.push(i);pulses=pulses.filter(p=>p.m!==m);$('fact').hidden=true;
  save();ui();draw();say(`${t} was removed from the map.`);
  const l=$('body').querySelectorAll('.tira');l[Math.min(n,l.length-1)]?.focus({preventScroll:true});
}
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();ui();draw();say(`${byId.get(i).n} was undone.`)};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();ask(false);say("Blank map again.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop/sao-paulo';
let shot=null,shotUrl='',shotN=0,saver=null;
async function makeCard(u,hgt){
  await Promise.all(['700 80px "Barlow Condensed"','600 40px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f,'ãç0').catch(()=>{})));
  const w=1080,q=70,e=document.createElement('canvas'),c=e.getContext('2d');e.width=w;e.height=hgt;
  const pool=M.filter(m=>em(m.u,u)),got=pool.filter(m=>has.has(m.id)),sum=(l,k)=>l.reduce((t,m)=>t+m[k],0);
  const pc=k=>{const x=sum(got,k)/sum(pool,k);return(100*x).toLocaleString("en-US",{maximumFractionDigits:got.length===pool.length?0:x<.1?2:1})+'%'},part=k=>sum(got,k)/sum(pool,k);
  const cond=(z,b=700)=>`${b} ${z}px "Barlow Condensed","Arial Narrow",sans-serif`,body=(z,b=500)=>`${b} ${z}px Barlow,system-ui,sans-serif`;
  const say=(t,x,y,f,k='ink',al='left')=>{c.font=f;c.fillStyle=col[k];c.textAlign=al;c.fillText(t,x,y);return c.measureText(t).width};
  // fundo
  const g=c.createRadialGradient(w*.8,hgt*.15,0,w*.8,hgt*.15,hgt);g.addColorStop(0,col.sea2);g.addColorStop(1,col.sea);c.fillStyle=g;c.fillRect(0,0,w,hgt);
  const story=hgt>1500,top=story?230:112;
  c.textBaseline='alphabetic';
  say("Districts of São Paulo",q,top,body(34,600),'soft');
  const name=u?nome(u):"Whole city";let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say("of "+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say(pool.length>1?"districts":"district",q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u?area(u).b:BR,k=Math.min((w-2*q)/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.rect(q-20,y0-12,w-2*q+40,y1-y0+24);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.fillStyle=col.land;c.fill(u?area(u).path:land,'evenodd');
  for(const m of got){c.fillStyle=tint(m.u);c.fill(m.path,'evenodd')}
  c.strokeStyle=col.line;c.lineWidth=1.3/k;for(const x in states)if(em(x,u))c.stroke(states[x].lines);
  c.strokeStyle=col.ink;c.lineWidth=(u?3:2.2)/k;if(ZN[u])for(const x in states){if(em(x,u))c.stroke(states[x].path)}else c.stroke(u?states[u].path:stateLines);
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
const kSay=t=>$('k-msg').textContent=t,kName=()=>`distritos-sp${$('k-uf').value?'-'+nome($('k-uf').value).toLowerCase().normalize('NFD').replace(/[^a-z]+/g,'-'):''}.png`;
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
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Districts of São Paulo",text:"How many districts of São Paulo can you name? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("Couldn't share from here. Use Download.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Image saved.")}catch{kSay("The image wasn't saved.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Image downloaded.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Image copied. Just paste it.")}catch{kSay("The browser didn't allow copying. Use Download.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('distritos.json?v=1');if(!r.ok)throw 0;
  const rd=r.body.getReader(),ch=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;say(`Loading the map… ${(n/1e6).toLocaleString("en-US",{maximumFractionDigits:1})} MB`)}
  const t=JSON.parse(await new Blob(ch).text()),o=t.objects.m;
  await document.fonts.load('600 15px "Barlow Condensed"').catch(()=>{});
  cx.font='600 15px "Barlow Condensed","Arial Narrow",sans-serif';
  const T=o.geometries.filter(g=>g.type);
  M=T.map(g=>{const f=topojson.feature(t,g),p=g.properties;return{id:+g.id,n:p.n,u:p.u,p:p.p,k:p.k,a:[],f:TR[p.n]||p.f,path:poly(f.geometry),b:box(f.geometry),far:false,w:cx.measureText(p.n).width}});
  for(const m of M){byId.set(m.id,m);totP+=m.p;totK+=m.k;for(const s of [m.n,...m.a]){const k=norm(s),l=names.get(k)||[];if(!l.includes(m))l.push(m);names.set(k,l)}}
  for(const u in UF){const gs=T.filter(g=>g.properties.u===u),l=M.filter(m=>m.u===u),b={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const m of l){b.x0=Math.min(b.x0,m.b.x0);b.y0=Math.min(b.y0,m.b.y0);b.x1=Math.max(b.x1,m.b.x1);b.y1=Math.max(b.y1,m.b.y1)}states[u]={n:l.length,b,path:poly(topojson.merge(t,gs)),lines:lines(topojson.mesh(t,{type:'GeometryCollection',geometries:gs},(a,c)=>a!==c))}}
  for(const z in ZN){const gs=T.filter(g=>UF[g.properties.u][1]===z),b={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const u in UF)if(UF[u][1]===z){const c=states[u].b;b.x0=Math.min(b.x0,c.x0);b.y0=Math.min(b.y0,c.y0);b.x1=Math.max(b.x1,c.x1);b.y1=Math.max(b.y1,c.y1)}zonas[z]={n:gs.length,b,path:poly(topojson.merge(t,gs))}}
  stateLines=lines(topojson.mesh(t,{type:'GeometryCollection',geometries:T},(a,c)=>a===c||a.properties.u!==c.properties.u));
  viz=poly({type:'MultiPolygon',coordinates:topojson.feature(t,t.objects.viz).features.flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates)});
  land=poly(topojson.merge(t,T));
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
const mostra=()=>{const v=recs().t['sao-paulo'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['sao-paulo']||0;if(!velho||feito<velho){l.t['sao-paulo']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
