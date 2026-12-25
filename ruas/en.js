document.documentElement.lang='en';document.title="Streets of Rio Grande";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"Street map of Rio Grande\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Streets of Rio Grande</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Games</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"All\"><select id=\"scope\" aria-label=\"Scope\"><option value=\"\">Whole city</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Type a street\" aria-label=\"Street name\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Light up</button></form>\n    <div id=\"msg\" role=\"status\">Loading the map…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Zoom in\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Zoom out\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"See the whole city\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Language\"><option value=\"pt\">PT</option><option value=\"en\" selected>EN</option><option value=\"es\">ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Open or close the list\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">of 883</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Share my map</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Sign in to save your progress</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Sign out</button><button class=\"lk\" id=\"c-del\">Delete account</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Found</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Regions</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Missing</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Undo</button><button class=\"btn\" id=\"reset\">Start over</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">Erase all your progress, in every region?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancel</button><button class=\"btn red\" id=\"yes\">Erase</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">Found a mistake?</button> <span id=\"saved\"></span> Streets: © contributors to <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>. IBGE boundaries.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Sign in</h2>\n  <button id=\"l-google\" type=\"button\">Continue with Google</button>\n  <form id=\"l-form\"><label>Email<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Password<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Sign in</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Create account</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Forgot password</button><button class=\"lk\" id=\"l-close\" type=\"button\">Close</button></div>\n  <small>We only keep your sign-in data (email and, with Google, name and profile photo) and your answers in the games. You can delete your account whenever you want.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Report a mistake</h2><form id=\"e-form\"><label>What's wrong? If a name wasn't accepted, say which one.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Send</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancel</button></div><small>Only the game, the language and the last message on screen go with it. Nothing about you.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">Map complete!</h2><p id=\"f-q\"></p><p id=\"f-p\">You got them all.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Share</button><button class=\"btn\" type=\"button\" id=\"f-c\">Close</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">Delete account?</h2><p>Your account and your progress in every game will be erased. This can't be undone.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancel</button><button class=\"btn red\" id=\"d-yes\">Delete</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Share map</h2><button id=\"k-x\" aria-label=\"Close\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Card map\"></select><select id=\"k-fmt\" aria-label=\"Format\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Card preview\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Share</button><button class=\"btn\" id=\"k-down\">Download</button><button class=\"btn\" id=\"k-copy\" hidden>Copy</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="ruas";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["Thank you! Your report was sent.","Couldn't send it. Try again."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('ruas'),idioma:S('en'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"5594069":"It recalls the shoemaking city of the state.","31061771":"He founded the newspaper Correio do Povo, in 1895.","45545858":"It recalls the city on the shore of the Lagoa dos Patos.","55740316":"He is the “poet of the slaves”, author of “The Slave Ship”.","63822695":"The real river rises near the sea but flows inland.","64138393":"A pupil of Don Bosco, he died at 14 and became a saint.","64258635":"The country is named after the line that divides the planet.","68515085":"A Hungarian, he was the first conductor of the Porto Alegre Symphony Orchestra.","74396396":"It recalls the city on the border with Argentina.","78670948":"The poet who wrote the words of the Flag Anthem.","82551392":"A politician from the state known for the “clean hands” campaign.","95941863":"He governed Rio Grande do Sul for about 25 years.","98935375":"President of Brazil from 1946 to 1951.","99448831":"He wrote the letter announcing the arrival in Brazil, in 1500.","109577316":"The real river has the Tucuruí dam, one of the largest in Brazil.","117619633":"It was the first capital of the Riograndense Republic.","126061660":"It is the plane Santos Dumont flew in Paris, in 1906.","130269145":"The writer said to have coined the nickname “Marvelous City” for Rio.","145198349":"He was one of the military leaders of the Revolution of 1932.","147052486":"He commanded the Brazilian victory at the Battle of Riachuelo, in 1865.","149774251":"The engineer who brought water to Rio de Janeiro in six days, in 1889.","150248373":"It recalls the river near which the Paraguayan War ended, in 1870.","169779795":"Born in Rio Grande, she was the first woman to graduate in medicine in Brazil, in 1887.","170612098":"The cockspur coral tree, typical of the state's wetlands, with red flowers.","177312013":"He reached India by sea in 1498, sailing around Africa.","185760024":"It is Cassino's main avenue and leads to the beach.","194519142":"A politician from the state, one of the main theorists of Brazilian laborism.","195239932":"The country abolished its own army in 1948.","199423784":"He founded the Salesians and devoted his life to educating young people.","210528502":"The real islands belong to Spain and lie near Africa.","228434066":"John Kennedy's brother, he was assassinated in 1968.","229814336":"The poet who wrote the words of the Flag Anthem.","230657235":"A physician from Paraíba who campaigned for the fight against cancer.","237020837":"He headed the government when the Law of the Free Womb was passed, in 1871.","238465453":"He proclaimed the Riograndense Republic, in 1836.","246852622":"Indigenous peoples who occupied much of the coast when the Portuguese arrived.","257495501":"A soldier from Pará who died of wounds in the Paraguayan War.","263800970":"The real river marks Brazil's border with French Guiana.","266657229":"A journalist and defender of the Republic in Rio Grande do Sul.","270574255":"It is the longest and narrowest country in South America.","278289269":"It was the first soccer world champion, in 1930.","291782076":"The real Guaíba bathes the state capital, and people still argue whether it is a river or a lake.","297062906":"He was pope for only 33 days, in 1978.","303098016":"He argued that the Earth revolves around the Sun.","310562849":"A tree native to the forests of southern Brazil.","330218365":"An actor and one of the great names of Brazilian theater in the early 20th century.","331987748":"A Parnassian poet, of the same generation as Olavo Bilac.","332722580":"The real archipelago is in Pernambuco.","332880013":"The pope who wrote the encyclical “Rerum Novarum”, about workers.","352377515":"A commander in the Paraguayan War and patron of the Army's Cavalry.","361691592":"One of the female voices of the state's literature in the 20th century.","362362656":"He founded the media group RBS.","373796092":"Brazil's fourth president, from 1898 to 1902.","373800894":"A writer and teacher, one of the founders of the Partenon Literário society.","391459323":"It recalls the city of the Grape Festival.","395844715":"It recalls the neighboring city, famous for its sweets.","411971787":"He led the Ragamuffin War and was president of the Riograndense Republic.","413633248":"He proclaimed the Republic and was Brazil's first president.","414600368":"He wrote the “Song of Exile”.","431260501":"The real island, in Indonesia, is the most populous in the world.","434202143":"The native fig is a tree protected by law in Rio Grande do Sul.","438368991":"The real island is more than a thousand kilometers off the coast of Espírito Santo.","465755966":"A Black leader in the fight against the Dutch in Pernambuco.","480497781":"A republican politician and journalist of the 19th century.","496607443":"The real island has Kilauea, one of the most active volcanoes in the world.","501607050":"The real island forms one of the smallest countries in Europe.","502882320":"A French saint who devoted his life to the poor and inspired the Vincentians.","515601006":"It recalls the neighboring city, famous for its sweets.","531597035":"He was three times Formula 1 world champion.","534221088":"Napoleon was born on the real island, which is French.","538681176":"The real sea separates Italy from the Balkans.","543057600":"It recalls the city where the writer Erico Verissimo was born.","547153650":"The real river rises in Minas Gerais and crosses the dry backlands of the Northeast.","547158532":"It is the Mexican city where Brazil played much of the 1970 World Cup.","562505016":"The title of José de Araújo Ribeiro, who governed the province during the Ragamuffin War.","563466286":"He was one of the few senators to vote against the abolition of slavery.","584656673":"It honors the Andrada brothers, politicians of Independence.","595724302":"The real river is the largest in the world by volume of water.","598201025":"Manuel Marques de Sousa was a general in the Paraguayan War.","598637488":"The saveiro is a traditional wooden boat from Bahia.","600653632":"It recalls the battle of Monte Caseros and Morón, in Argentina, in 1852.","605603996":"It recalls the state capital.","605866675":"The real island is in the Pacific, has the moai and belongs to Chile.","612470318":"An explorer of Indigenous descent, he created the Indian Protection Service.","615087296":"It recalls the neighboring city, famous for its sweets.","632930141":"He commanded the fleet that reached Brazil in 1500.","640595200":"He ruled Brazil for almost 50 years.","653019958":"It is the date Rio Grande was founded, in 1737.","673273759":"A Guarani people who lived on the southern coast in colonial times.","692383270":"An Indigenous people who lived in the grasslands of present-day Rio Grande do Sul and Uruguay.","693715204":"He was one of the first of Cabral's fleet to set foot in Brazil.","717768177":"Rafael Pinto Bandeira fought the Spanish for control of the South, in the 18th century.","721210521":"The devotion comes from the apparitions to Catherine Labouré, in Paris, in 1830.","723542957":"A Guarani people who gave the Serra dos Tapes its name.","724467517":"British prime minister in the Second World War.","731593833":"A civil rights leader in the United States and winner of the 1964 Nobel Peace Prize.","740624821":"It is the country of reggae and Bob Marley.","743751030":"He founded the Scout movement, in 1907.","746364572":"A native tree with little red fruits that birds love.","750962354":"The patron of the Brazilian Navy was born in Rio Grande, in 1807.","760052287":"The real river rises in Peru and is one of the most winding in the Amazon.","781544156":"He founded the congregation of the Marist Brothers.","783774224":"He created the system of reading by touch for the blind.","791027345":"A French naturalist who passed through Rio Grande in 1820 and described the region.","823076403":"A politician from Paraíba whose murder, in 1930, helped trigger the Revolution.","824729432":"The country's name honors Christopher Columbus.","824793694":"The real island is Portuguese and famous for its wine.","829006118":"It was Bolivian territory until 1903.","834277884":"It is one of the two landlocked countries in South America.","861525573":"It recalls the city linked to Uruguay by the Baron of Mauá bridge.","870734893":"The real island is in Guanabara Bay and is the setting of the novel “A Moreninha”.","873694013":"He created Esperanto, in 1887.","880219856":"He founded the Franciscan order and is the patron saint of animals.","880932806":"It is one of the two landlocked countries in South America.","887436772":"Farroupilhas, or farrapos, were the rebels of the state from 1835 to 1845.","893409699":"It recalls the city where the poet Mario Quintana was born.","898805476":"It was the first capital of the Riograndense Republic.","909905723":"Black wattle is planted in the state for its bark, a source of tannin.","921913613":"It recalls the neighboring municipality known for its granite quarries.","938217302":"The real island, in the middle of the Araguaia, is the largest river island in the world.","942841159":"It is Labor Day in Brazil, May 1.","966940860":"He commanded the Brazilian Expeditionary Force in the Second World War.","970571809":"Galleys were ships moved by oars and sails.","973686467":"He was a minister of the Riograndense Republic, in the Ragamuffin War.","978124010":"The real island is the largest in the Bay of All Saints.","983083202":"It recalls the city of the Grape Festival.","988008970":"He wrote “Why I Boast of My Country”, the source of a Brazilian word for blind patriotism.","1009755569":"He commanded the first colonizing expedition to Brazil, in 1530.","1015748949":"It recalls the Serra Gaúcha city famous for its film festival.","1026133806":"The real river was hit by the mud from the Mariana dam, in 2015.","1028544021":"Joaquim José da Silva Xavier was executed in 1792 for the Minas Gerais conspiracy.","1041235971":"It is the region at the far south of Argentina and Chile.","1042801506":"A journalist and one of the leaders of the republican movement.","1044876867":"A cattle driver and explorer linked to the settling of the South, in the 18th century.","1059683860":"A writer and historian, grandson of General Osório.","1065011601":"He led the Column that marched across Brazil in the 1920s.","1066450904":"One of the leaders of the expulsion of the Dutch from Pernambuco.","1067605019":"It recalls the city where the writer Caio Fernando Abreu was born.","1067765341":"A penedo is a large rock.","1091505233":"It is the country many immigrants to the Serra Gaúcha came from.","1102198245":"The real island holds Rio's international airport, Galeão.","1108546878":"Caraíbas is another Portuguese name for the Caribbean.","1108867555":"It recalls the Jesuit missions of the 17th and 18th centuries, with Guarani people.","1112314865":"Born in the state, he presided over the UN session that approved the partition of Palestine, in 1947.","1123545169":"The real river forms Bananal, the largest river island in the world.","1128294774":"The real river, in Pará, has greenish water and white-sand beaches.","1135159708":"The real river is one of the main tributaries of the Uruguay River in the state.","1138383755":"An Indigenous people of Mato Grosso, known for relay races carrying palm logs.","1152293144":"A politician from Alagoas who fought for amnesty and the return to democracy.","1166574483":"According to legend, the real island, in Greece, held the Minotaur's labyrinth.","1180752847":"Admiral and Navy minister at the end of the Empire.","1205390090":"A physician who fought yellow fever and smallpox in Rio de Janeiro.","1208759478":"A literary critic, one of the founders of the Brazilian Academy of Letters.","1218025556":"Brazil's second president, nicknamed the “Iron Marshal”.","1226324182":"He is called the Patriarch of Independence.","1251087394":"The Italian Giuseppe Garibaldi fought in the Ragamuffin War.","1254731335":"The jangada is the traditional boat of the fishermen of the Northeast.","1257091192":"It recalls the city of gaucho rodeos.","1271821534":"The patron of the Brazilian Navy was born in Rio Grande, in 1807.","1283204725":"The plant is named after the French navigator Louis de Bougainville.","1290082023":"He wrote “Iracema” and “The Guarani”.","1296905884":"David Canabarro was one of the Ragamuffin leaders and signed the peace of 1845.","1308610619":"The Italian Giuseppe Garibaldi fought in the Ragamuffin War.","1315094553":"Luís Alves de Lima e Silva is the patron of the Brazilian Army.","1323059041":"An Indigenous people of the pampas who also gave the South's cold wind its name.","1325849312":"He was elected president in 1985 but died before taking office.","1333510425":"The resort opened in 1890 and is one of the oldest in the country.","1341614073":"The real river runs through Recife and inspired the poet João Cabral de Melo Neto.","1355029351":"It recalls the municipality at the far south of Brazil.","1364490536":"It recalls the archipelago off São Paulo famous for sailing.","1388029300":"A soldier who fought in the Ragamuffin War and the Paraguayan War.","1393126716":"The wandering albatross has the largest wingspan of any bird: more than 3 meters.","1396392441":"It recalls the city known as the rice capital of the state.","1401020410":"The country's canal links the Atlantic and Pacific oceans.","1402678379":"It honors the Brazilians who fought in the Second World War.","1407922539":"A politician of the Empire, known for a book of maxims and thoughts.","1414880314":"He presided over the Assembly that wrote the 1988 Constitution.","1440805838":"José Antônio Correia da Câmara commanded the end of the Paraguayan War.","1464457050":"A jurist and writer, he became famous as the “Eagle of The Hague”.","1468241746":"A governor of colonial Brazil who marked out borders in the South.","1475564032":"It is the country Brazil's colonizers came from.","1480844755":"The navigator who took the news of the arrival in Brazil to Portugal.","1488317757":"A first lady of Brazil, she founded the Brazilian Legion of Assistance.","1488877872":"In Latin it means “Star of the Sea”, one of Mary's titles.","1489856832":"A physician from Paraíba who campaigned for the fight against cancer.","1495721441":"A tree with a leaf like Canada's, a symbol of the Serra Gaúcha in the fall.","1499304559":"A writer and journalist, she ran the women's literary paper “Corimbo” in Rio Grande.","1501657656":"The country's flag bears a cedar, its national tree.","1508574610":"It was the first country in the world created by a revolt of enslaved people, in 1804.","1508902654":"He was king of Portugal when Cabral reached Brazil.","1511314804":"A poet, philosopher and jurist from Sergipe, of the 19th century.","1515206954":"The real island, in Pará, is about the size of Switzerland.","1515540018":"It is the date of the Battle of Tuyutí, the largest of the Paraguayan War, in 1866.","1517735308":"He commanded expeditions to protect Brazil's coast in the early 16th century.","1519440842":"It recalls the city of the Campanha region, famous for horse breeding.","1520915047":"President of the United States, assassinated in 1963.","1535219161":"A soldier and teacher, he was one of the architects of the Republic.","1540375667":"A Guarani leader killed in 1756 in the fight for the lands of the Missions.","1550243803":"The real river is in the Middle East and watered ancient Mesopotamia.","1555480336":"It recalls an old European mystical and philosophical order.","1555932856":"It is the second largest country in the world by area.","1560672653":"It is the pedestrian street in the heart of the city's shopping area.","1577372048":"Born in Arroio Grande, he built Brazil's first railroad.","1580226166":"A writer and journalist, she ran the women's literary paper “Corimbo” in Rio Grande.","1584985082":"It honors the family that founded one of the state's first textile mills, in 1873.","1590522163":"The real sea lies between Europe, Africa and Asia.","1601359691":"The real archipelago is in the Pacific Ocean.","1616716481":"It has an emperor's name: Brazil had two with it.","1630958448":"He is the Baron of Itararé, a humorist and journalist born in Rio Grande.","1638543859":"The real sea is in northern Europe and isn't very salty.","1643703110":"He was the first civilian to head the Ministry of War under the Republic.","1649281741":"The president of Egypt who nationalized the Suez Canal, in 1956.","1650491802":"It is the largest island in the world, almost entirely covered in ice.","1658790288":"A general from the state who stood out in the Paraguayan War.","1661231871":"British prime minister in the Second World War.","1664763902":"He wrote “The Sad End of Policarpo Quaresma”.","1701718998":"They were the ships of the Portuguese voyages of discovery.","1703794992":"He flew the 14-Bis in Paris, in 1906.","1703846470":"It is the longest mountain range in the world on land.","1721357624":"The real river rises on the state's plateau and flows into the Guaíba.","1724948322":"A journalist and one of the greatest names in the fight for abolition.","1732964080":"He created the children's series Sítio do Picapau Amarelo.","1752580845":"A Romantic poet, author of “My Eight Years”.","1763683437":"The poplar, a silver-leaved tree often planted in rows against the wind.","1777198054":"America gets its name from his first name.","1777459816":"It is the capital of Portugal.","1780092282":"It recalls the falls on the border between Brazil and Argentina.","1786925133":"The real archipelago is Portuguese, and many settlers of the South came from there.","1787111112":"It is the country of Machu Picchu and the Nazca lines.","1789366937":"It is the capital of Uruguay.","1792421543":"A lieutenant who resisted the Paraguayan invasion with few men, in 1864.","1795065678":"A 19th-century playwright from Rio Grande, one of the most staged in the South at the time.","1795097142":"A deaf and blind American writer, a symbol of the struggle of people with disabilities.","1799015979":"It is the country Brazil's colonizers came from.","1801043647":"A sailor born in Rio Grande, he became a hero of the Battle of Riachuelo, in 1865.","1811739534":"He proclaimed the Riograndense Republic, in 1836.","1817251646":"It recalls the city of literature and of the singer Teixeirinha.","1825199630":"He commanded the Retreat from Laguna, in the Paraguayan War.","1832377091":"The first great demarcated Indigenous land in Brazil lies on the banks of the real river.","1833018187":"A Potiguara Indigenous leader in the fight against the Dutch.","1841207450":"The blue hydrangea became a symbol of the Serra Gaúcha.","1858472869":"An atoll is a ring-shaped coral island.","1860175056":"It recalls the peoples who came from abroad and helped shape the region.","1860328313":"The real island is in the Lagoa dos Patos.","1860637401":"It bears the name of a newspaper that circulated in Rio Grande for decades.","1868434801":"The real sea lies between Europe and Asia.","1878625035":"A sculptor from the state, author of the Laçador statue.","1879913960":"It recalls the city that was once the Ragamuffin capital.","1883144352":"He was the first president of the military regime, from 1964.","1896770552":"The real island held the Colossus, one of the seven wonders of the ancient world.","1918143512":"A German activist deported from Brazil and killed by the Nazis, in 1942.","1924512040":"It is All Souls' Day.","1926798367":"It is the name of the Amazon River between the border with Peru and the Rio Negro.","1931516737":"The poplar, a silver-leaved tree often planted in rows against the wind.","1933079315":"He is the “poet of the slaves”, author of “The Slave Ship”.","1935168752":"An engineer who studied opening the Rio Grande harbor entrance in the 19th century.","1953883474":"Brazil's second president, nicknamed the “Iron Marshal”.","1954482153":"In the 1960s, research rockets were launched from Cassino beach.","1957741577":"He reached the Americas in 1492.","1958945026":"It is the capital of Argentina.","1963692875":"An Italian philosopher burned by the Inquisition, in 1600.","1964684245":"It recalls the naval battle of 1865, in the Paraguayan War.","1965505820":"Composer of the opera “Il Guarany”.","1984717737":"A sanitary engineer who designed water and sewer systems in several Brazilian cities.","1989941188":"Getúlio Vargas governed Brazil for more than 18 years, in two periods.","1997761049":"He governed Rio Grande do Sul and wrote the state Constitution of 1891.","1998665319":"The Frenchman who organized the Spiritist doctrine.","2001177300":"He died defending the flag at the Battle of Riachuelo, in 1865.","2010837910":"The real river runs down the Serra Gaúcha and is later called the Taquari.","2014176033":"A cattle driver and explorer linked to the settling of the South, in the 18th century.","2023102378":"Brigadier José da Silva Paes founded Rio Grande, in 1737.","2026914429":"Backwoodsmen who set out in search of gold and of Indigenous people to enslave.","2031385784":"The nickname of Diogo Álvares, a Portuguese castaway who lived among the Tupinambá.","2041258720":"The hummingbird is the only bird that can fly backward.","2044522629":"He was regent of Brazil from 1835 to 1837.","2045878910":"It is the date the Republic was proclaimed, in 1889.","2049709009":"The title of Manuel de Araújo Porto-Alegre, painter, writer and diplomat.","2072973446":"It is the name for mate without sugar.","2088285523":"A frigate is a warship and also a seabird.","2094080692":"A politician of the Empire and federalist leader.","2113635092":"An American engineer linked to the works on Rio Grande's harbor entrance and port.","2128359057":"It recalls the city of seaside cliffs and hot-air balloons.","2129333993":"It recalls the birthplace of presidents Getúlio Vargas and João Goulart.","2135890548":"A Jesuit famous for his sermons, one of the great writers of the Portuguese language.","2141151980":"A jurist who drew up Brazil's first great draft civil code.","2143162510":"It is a department of Uruguay that claims to be Carlos Gardel's birthplace.","2144351054":"It recalls the city in the center of the state.","2145296029":"He governed Rio Grande do Sul in the 1930s."};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("en-US"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// regiões da cidade: [nome, cor, nome curto, outros jeitos de escrever]
const R=[["Center and surroundings",'hsl(41 90% 56%)',"Center",'centro','juncao','buchholz','cidade nova','santa rosa','carlos santos'],["Parque Marinha and São Pedro",'hsl(180 55% 48%)','Marinha','parque marinha','marinha','parque sao pedro','sao pedro'],['Cassino','hsl(334 78% 63%)','Cassino'],['Quinta','hsl(16 84% 60%)','Quinta','vila da quinta'],["Interior, Barra and islands",'hsl(82 50% 52%)','Interior','barra','ilhas','povo novo']];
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
  busy=store.set({ids:G.ids,epoch:G.epoch}).then(()=>saved("Progress saved to your account."),()=>saved("Couldn't save to your account; your progress is in this browser."));
  await busy;
}
addEventListener('visibilitychange',()=>{if(document.hidden&&timer)push()});
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}};
const conta={
  colecao:'progresso-ruas',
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
const len=n=>n>=1000?(n/1000).toLocaleString("en-US",{maximumFractionDigits:1})+' km':fmt(n)+' m';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  t.innerHTML=`<b>${has.has(m.id)?esc(m.n):"Not found yet"}</b>${R[m.u][0]}, ${len(m.p)}`;t.hidden=false;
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
const pct=x=>(100*x).toLocaleString("en-US",{maximumFractionDigits:x<.1?2:1})+'%';
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(inn),pool=M.filter(inn),A=sum(got),B=sum(pool);
  $('cnt').textContent=fmt(got.length);$('tot').textContent="of "+fmt(pool.length)+' streets';
  $('pct').innerHTML=`<b>${pct(A/B)}</b> of the kilometers: ${(A/1000).toLocaleString("en-US",{maximumFractionDigits:A<1e5?1:0})} of ${fmt(Math.round(B/1000))}`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=`<p class="note">${scope!==''?R[scope][0]+" is blank. Which street do you know there?":"The city is dark. Start with a street you know."}</p><p class="note">“Rua” (street) and “Avenida” (avenue) are optional, and abbreviations such as “Mal.” and “Gen.” work. If a name repeats, the longest street counts; for the other, add the region.</p><p class="note">Streets with only a number or letter, like “Rua 11”, don't count.</p>`;
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"en",{numeric:true}));
      h='<div class="bar">'+[['rec',"Recent"],['pop',"Size"],['az',"A to Z"]].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,m.u,1,esc(m.n),len(m.p))).join('');
    }
  }else if(tab==='uf'){
    h=R.map((r,u)=>{const n=all.filter(m=>m.u===u).length,t=states[u].n;return row('r'+u,u,n===t,r[0],`${n} of ${t}`,`<u><s style="width:${100*n/t}%"></s></u>`)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by).slice(0,40);
    h=l.length?`<p class="note">The longest ones still missing, with the first letter.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Hide names":"Show names"}</button></div>`+l.map(m=>row(m.id,m.u,0,spoil?esc(m.n):esc(m.n.replace(/^(\S+ (?:d[aeo]s? )?)(\S).*/,'$1$2…')),len(m.p))).join(''):"<p class=\"note\">None missing. You lit up everything.</p>";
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
const hint=()=>{pick.value=scope;$('sc').dataset.s=scope===''?"All":R[scope][2];$('guess').placeholder="Type a street"};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u!==''&&tab==='uf')tab='list';
  ui();fly(home());say(u===''?"Whole city.":`Only ${R[u][0]}: ${fmt(states[u].n)} streets.`);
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
  if(!hit){say(/^\S*\s*(\d+|[a-z])$/i.test(q.trim())&&TIPO.test(fold(q))?"Streets with only a number or letter aren't in the game.":near(q)?`Almost! Check the spelling of “${q}”.`:`I couldn't find “${q}”${scope===''?'':" in this region"}.`,true);return false}
  if(hit.many){say(`${hit.many} streets have “${q}” in the name. Type a bit more.`,true);return false}
  if(hit.out){say(`${hit.out.n} is in another region. You're playing only ${R[scope][0]}.`,true);return false}
  const m=hit.m,left=hit.all.filter(x=>x!==m&&!has.has(x.id)),same=left.filter(x=>x.n===m.n).length;
  const more=same?" There is another with that name: add the region.":left.length?" There is another with a similar name: type the full name.":'';
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n} is already lit.${more}`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();say(m.n+(more&&'.'+more))}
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
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();ui();draw();say(byId.get(i).n+" was undone.")};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();ask(false);say("The city is dark again.")};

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
  say("Streets of Rio Grande, Brazil",q,top,body(34,600),'soft');
  const name=u===''?"Whole city":R[u][0];let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say("of "+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say('streets',q+wn+22,top+250,cond(60,600),'soft');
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
  ["of the streets","of the kilometers"].forEach((t,i)=>{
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
  try{const b=await makeCard($('k-uf').value===''?'':+$('k-uf').value,+$('k-fmt').value);if(n!==shotN)return;shot=b}catch{kSay("Couldn't create the image.");return}
  URL.revokeObjectURL(shotUrl);$('k-img').src=shotUrl=URL.createObjectURL(shot);
  let can=false;try{can=!!navigator.canShare?.({files:[kFile()]})}catch{}
  $('k-send').hidden=!can;$('k-copy').hidden=!(window.ClipboardItem&&navigator.clipboard?.write);
}
$('share').onclick=()=>{if(!M.length)return;$('k-uf').innerHTML=pick.innerHTML;$('k-uf').value=scope;$('card').showModal();preview()};
$('k-uf').onchange=$('k-fmt').onchange=preview;
$('k-x').onclick=()=>$('card').close();
$('card').onclick=e=>{if(e.target===$('card')){const r=$('card').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('card').close()}};
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Streets of Rio Grande",text:"How many streets of Rio Grande can you name? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("Couldn't share from here. Use Download.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Image saved.")}catch{kSay("The image wasn't saved.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Image downloaded.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Image copied. Just paste it.")}catch{kSay("The browser didn't allow copying. Use Download.")}};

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
