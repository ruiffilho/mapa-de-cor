document.documentElement.lang='en';document.title="Languages of the world";
document.body.insertAdjacentHTML('afterbegin',"<style>\n#app{height:100%;position:relative}\n#stage{position:absolute;inset:0;overflow:hidden}\n#map{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}\n#map:active{cursor:grabbing}\n#top{position:absolute;top:16px;left:16px;width:min(352px,calc(100% - 400px));padding:16px;display:grid;gap:10px}\nh1{font-size:27px}\nform{display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--field);border:1px solid var(--rule);border-radius:14px;padding:4px}\nform:focus-within{box-shadow:0 0 0 2px var(--ink)}\n#sc{position:relative;flex:none;width:100%}#sc::after{content:attr(data-s);display:none;position:absolute;left:12px;top:11px;font-weight:600;pointer-events:none}\n#scope{appearance:none;border:0;border-radius:10px;height:46px;width:100%;padding:0 30px 0 12px;font:600 16px Barlow,system-ui,sans-serif;color:var(--ink);text-overflow:ellipsis;cursor:pointer;background:linear-gradient(45deg,#0000 50%,currentColor 50%) calc(100% - 17px) 21px/5px 5px no-repeat,linear-gradient(-45deg,#0000 50%,currentColor 50%) calc(100% - 12px) 21px/5px 5px no-repeat,var(--rule)}\n#scope option{background:var(--inv);color:var(--ink)}\n#guess{flex:1 1 120px;border:0;background:none;padding:0 12px;font-size:18px;font-weight:500;outline:0;height:46px}\n#guess::placeholder{color:var(--soft);opacity:1}\nform button{border:0;border-radius:10px;height:46px;background:var(--ink);color:var(--inv);font-weight:600;padding:0 18px}\n#msg{justify-self:start;font-weight:500;padding:2px 4px}\n#fact{margin:0;padding:10px 4px 0;border-top:1px solid var(--rule);font-size:16px;line-height:1.4}#fact a{color:var(--soft);white-space:nowrap}\n#msg.bad{background:var(--ink);color:var(--inv);border-radius:9px;padding:4px 10px;animation:no .3s}\n@keyframes no{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\n#zoom{position:absolute;right:390px;bottom:16px;display:grid;padding:4px;border-radius:16px}\n#zoom button{width:44px;height:44px;border:0;border-radius:12px;background:none;display:grid;place-items:center}\n#zoom button:hover{background:var(--rule)}\n#zoom svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}\n#tip{position:absolute;pointer-events:none;border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.3;max-width:230px}\n#tip b{display:block;font-size:16px}\n[hidden]{display:none!important}\n</style>\n<div id=\"app\">\n<main id=\"stage\">\n  <canvas id=\"map\" role=\"img\" aria-label=\"World map\"></canvas>\n  <div id=\"top\" class=\"glass\">\n    <div class=\"hd\"><h1>Languages of the world</h1><a id=\"menu\" href=\"../\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"7\" height=\"7\" rx=\"2\"/></svg>Games</a></div>\n    <form id=\"form\" autocomplete=\"off\"><span id=\"sc\" data-s=\"World\"><select id=\"scope\" aria-label=\"Scope\"><option value=\"\">Whole world</option></select></span><input id=\"guess\" type=\"text\" placeholder=\"Type a language\" aria-label=\"Type a language\" autocapitalize=\"words\" autocorrect=\"off\" spellcheck=\"false\" enterkeyhint=\"go\"><button>Paint</button></form>\n    <div id=\"msg\" role=\"status\">Loading the map…</div>\n    <p id=\"fact\" aria-live=\"polite\" hidden></p>\n  </div>\n  <div id=\"zoom\" class=\"glass\">\n    <button id=\"zin\" aria-label=\"Zoom in\"><svg viewBox=\"0 0 20 20\"><path d=\"M10 3v14M3 10h14\"/></svg></button>\n    <button id=\"zout\" aria-label=\"Zoom out\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 10h14\"/></svg></button>\n    <button id=\"zfit\" aria-label=\"See the whole world\"><svg viewBox=\"0 0 20 20\"><path d=\"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4\"/></svg></button><select id=\"lang\" aria-label=\"Language\"><option value=\"pt\">PT</option><option value=\"en\" selected>EN</option><option value=\"es\">ES</option></select>\n  </div>\n  <div id=\"tip\" class=\"glass\" hidden></div>\n</main>\n<style>\naside{position:absolute;top:16px;right:16px;bottom:16px;width:358px;display:flex;flex-direction:column;overflow:hidden}\n#score{padding:18px 18px 12px}\n#score .num{font-size:60px}#score .num small{font-size:24px;font-weight:600;color:var(--soft)}\n#score p{margin:4px 0 0;color:var(--soft)}#score p b{color:var(--ink)}\n#tabs{display:flex;border-bottom:2px solid var(--rule);padding:0 10px}\n#tabs button{flex:1;border:0;background:none;height:44px;font-weight:600;color:var(--soft);border-bottom:3px solid transparent;margin-bottom:-2px}\n#tabs [aria-selected=true]{color:var(--ink);border-color:var(--ink)}\n#body{flex:1;overflow-y:auto;padding:8px 10px}\n.row{display:grid;grid-template-columns:14px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:7px 8px;min-height:44px;border-radius:8px}\n.item{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center}.tira{width:40px;height:44px;border:0;border-radius:8px;background:none;color:var(--soft);display:grid;place-items:center;cursor:pointer}.tira:hover{background:var(--rule);color:var(--ink)}.tira svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}\n#body .item,#body>.row{content-visibility:auto;contain-intrinsic-size:auto 44px}\n.row:hover{background:var(--rule)}\n.row i{width:12px;height:12px;border-radius:4px;border:2px solid var(--c)}.row i.f{background:var(--c)}\n.row span:last-child{color:var(--soft);font-variant-numeric:tabular-nums;font-size:15px}\n.row u{display:block;height:6px;border-radius:3px;background:var(--rule);margin-top:4px;overflow:hidden;text-decoration:none}\n.row u s{display:block;height:100%;background:var(--c)}\n.note{color:var(--soft);padding:6px 8px;margin:0}\n.bar{display:flex;gap:8px;flex-wrap:wrap;padding:4px 8px 8px}\n.btn{border:2px solid var(--rule);background:none;border-radius:8px;min-height:44px;padding:0 14px;font-weight:600}\n.btn.on{border-color:var(--ink)}.btn.red{background:var(--ink);border-color:var(--ink);color:var(--inv)}\nfooter{border-top:2px solid var(--rule);padding:10px 18px;font-size:13px;color:var(--soft)}\nfooter .bar{padding:0 0 8px}footer .btn{flex:1;font-size:15px;color:var(--ink)}\nfooter a{color:inherit}\n#puxa{display:none}\n@media(max-width:760px){#top{top:8px;left:8px;width:calc(100% - 16px);padding:8px 10px;gap:4px;border-radius:18px}h1{font-size:21px;padding-left:4px}\nform{flex-wrap:nowrap}#sc{width:86px}#sc[data-s]::after{display:block}#sc[data-s] #scope{color:transparent;background-image:none;background-color:var(--rule)}#guess{padding:0 8px;font-size:17px}form button{padding:0 12px}#fact{padding-top:6px;font-size:15px}\naside{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-height:66%;overflow-y:auto;display:block}#zoom{right:8px;bottom:102px}#zin,#zout{display:none!important}\n#score{padding:10px 64px 10px 16px}#score .num{font-size:36px}#score p{margin:0;font-size:15px}#body{overflow:visible}\n#puxa{display:grid;place-items:center;position:absolute;right:10px;top:16px;width:48px;height:48px;border:0;border-radius:14px;background:var(--rule)}#puxa svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\naside.aberto #puxa svg{transform:rotate(180deg)}aside.aberto #share{width:calc(100% + 48px)}\naside:not(.aberto)>:not(#score):not(#puxa),aside:not(.aberto) #share{display:none!important}}\n</style>\n<aside class=\"glass\">\n  <button id=\"puxa\" aria-label=\"Open or close the list\" aria-expanded=\"false\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"m4 13 6-6 6 6\"/></svg></button>\n  <div id=\"score\"><div class=\"num\"><span id=\"cnt\">0</span> <small id=\"tot\">of 135 languages</small></div><p id=\"pct\"></p>\n  <button id=\"share\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M10 13V3M6 6.5 10 2.5l4 4M4 11v6h12v-6\"/></svg>Share my map</button></div>\n  <div id=\"conta\" hidden><button class=\"btn\" id=\"c-in\">Sign in to save your progress</button>\n  <div id=\"c-user\" hidden><span id=\"c-mail\"></span><button class=\"lk\" id=\"c-out\">Sign out</button><button class=\"lk\" id=\"c-del\">Delete account</button></div></div>\n  <div id=\"tabs\" role=\"tablist\"><button role=\"tab\" id=\"t-list\" aria-selected=\"true\">Painted</button><button role=\"tab\" id=\"t-uf\" aria-selected=\"false\">Continents</button><button role=\"tab\" id=\"t-miss\" aria-selected=\"false\">Missing</button></div>\n  <div id=\"body\" role=\"tabpanel\"></div>\n  <footer>\n    <div class=\"bar\" id=\"acts\"><button class=\"btn\" id=\"undo\">Undo</button><button class=\"btn\" id=\"reset\">Start over</button></div>\n    <div id=\"sure\" hidden><p style=\"margin:0 0 6px\">Erase all your progress, on every continent?</p><div class=\"bar\"><button class=\"btn\" id=\"no\">Cancel</button><button class=\"btn red\" id=\"yes\">Erase</button></div></div>\n    <div><button type=\"button\" class=\"lk\" id=\"e-abre\">Found a mistake?</button> <span id=\"saved\"></span> Languages that are official or in official use, without sign languages. Map: Natural Earth. Population: Unicode CLDR. Inspired by <a href=\"https://cityquiz.io\">cityquiz.io</a>.</div>\n  </footer>\n</aside>\n<style>\n#conta{padding:0 18px 12px}#conta>.btn{width:100%;border-color:var(--ink)}\n#c-user{display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap}#c-mail{flex:1 1 120px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lk{border:0;background:none;padding:0;min-height:44px;text-decoration:underline;color:var(--soft)}\ndialog{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:22px;width:min(380px,calc(100vw - 32px))}\ndialog::backdrop{background:#0006}\ndialog h2{font-size:32px;margin-bottom:14px}\ndialog form{display:grid;height:auto;padding:0;gap:10px;border:0;border-radius:0;background:none;overflow:visible;box-shadow:none!important}\ndialog label{display:grid;gap:4px;font-weight:600}\ndialog input{height:46px;border:1px solid var(--line);border-radius:10px;background:var(--field);padding:0 12px;width:100%;font-weight:400}\ndialog form button,#l-google{height:48px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600;width:100%}\n#l-google{background:none;color:var(--ink);margin-bottom:14px}\ndialog[data-busy]{opacity:.6;pointer-events:none}\n.err{border-left:3px solid var(--ink);padding-left:8px;font-weight:600;margin:0}.err:empty{display:none}\n.links{display:flex;flex-wrap:wrap;gap:0 18px}dialog small{color:var(--soft);font-size:13px;display:block}\n@media(max-width:760px){#conta{padding:0 16px 4px}}\n</style>\n<dialog id=\"login\" aria-labelledby=\"l-title\">\n  <h2 id=\"l-title\">Sign in</h2>\n  <button id=\"l-google\" type=\"button\">Continue with Google</button>\n  <form id=\"l-form\"><label>Email<input id=\"l-mail\" type=\"email\" autocomplete=\"email\" required></label><label>Password<input id=\"l-pass\" type=\"password\" minlength=\"6\" autocomplete=\"current-password\" required></label><p class=\"err\" id=\"l-err\" role=\"alert\"></p><button id=\"l-go\">Sign in</button></form>\n  <div class=\"links\"><button class=\"lk\" id=\"l-swap\" type=\"button\">Create account</button><button class=\"lk\" id=\"l-forgot\" type=\"button\">Forgot password</button><button class=\"lk\" id=\"l-close\" type=\"button\">Close</button></div>\n  <small>We only keep your sign-in data (email and, with Google, name and profile photo) and your answers in the games. You can delete your account whenever you want.</small>\n</dialog>\n<dialog id=\"erro\" aria-labelledby=\"e-t\"><h2 id=\"e-t\">Report a mistake</h2><form id=\"e-form\"><label>What's wrong? If a name wasn't accepted, say which one.<textarea id=\"e-txt\" rows=\"4\" minlength=\"3\" maxlength=\"1000\" required></textarea></label><p class=\"err\" id=\"e-msg\" role=\"status\"></p><button id=\"e-ok\">Send</button></form><div class=\"links\"><button class=\"lk\" type=\"button\" id=\"e-nao\">Cancel</button></div><small>Only the game, the language and the last message on screen go with it. Nothing about you.</small></dialog><dialog id=\"fim\" aria-labelledby=\"f-t\"><b id=\"f-n\">100%</b><h2 id=\"f-t\">Map complete!</h2><p id=\"f-q\"></p><p id=\"f-p\">You got them all.</p><div id=\"f-h\" hidden><span></span><b></b><p></p></div><div class=\"bar\"><button class=\"btn red\" type=\"button\" id=\"f-s\">Share</button><button class=\"btn\" type=\"button\" id=\"f-c\">Close</button></div></dialog><dialog id=\"apaga\" aria-labelledby=\"d-t\"><h2 id=\"d-t\">Delete account?</h2><p>Your account and your progress in every game will be erased. This can't be undone.</p><p class=\"err\" id=\"d-err\" role=\"alert\"></p><div class=\"bar\" style=\"padding:8px 0 0\"><button class=\"btn\" id=\"d-no\">Cancel</button><button class=\"btn red\" id=\"d-yes\">Delete</button></div></dialog>\n<style>\n#share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border:0;border-radius:10px;background:var(--ink);color:var(--inv);font-weight:600}\n#share svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n#card{border:1px solid var(--edge);border-radius:22px;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(0);backdrop-filter:blur(30px) saturate(0);box-shadow:inset 0 1px 0 var(--edge),0 20px 60px #0006;color:var(--ink);padding:18px;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}\n#card::backdrop{background:#0008}\n#card[open]{display:grid;gap:12px}\n#card header{display:flex;justify-content:space-between;align-items:center}#card h2{font-size:28px;margin:0}\n#k-x{width:44px;height:44px;margin:-6px -8px -6px 0;border:0;background:none;font-size:26px;line-height:1}\n#k-opts{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}\n#k-opts select{height:46px;border:1px solid var(--rule);border-radius:10px;background:var(--field);color:var(--ink);padding:0 10px;font:600 16px Barlow,system-ui,sans-serif;width:100%}\n#k-opts option{background:var(--inv);color:var(--ink)}\n#k-img{display:block;width:auto;max-width:100%;max-height:min(56dvh,520px);margin:auto;border-radius:14px;box-shadow:0 8px 28px #0005}\n#k-act{display:flex;gap:8px;flex-wrap:wrap}#k-act .btn{flex:1 1 110px;border-color:var(--ink);padding:0 10px}#k-act .main{background:var(--ink);color:var(--inv)}\n#k-msg{margin:0;font-weight:500;min-height:1.45em;text-align:center}\n</style>\n<dialog id=\"card\" aria-labelledby=\"k-t\">\n  <header><h2 id=\"k-t\">Share map</h2><button id=\"k-x\" aria-label=\"Close\">×</button></header>\n  <div id=\"k-opts\"><select id=\"k-uf\" aria-label=\"Card map\"></select><select id=\"k-fmt\" aria-label=\"Format\"><option value=\"1350\">Post 4:5</option><option value=\"1920\">Story 9:16</option></select></div>\n  <img id=\"k-img\" alt=\"Card preview\">\n  <div id=\"k-act\"><button class=\"btn main\" id=\"k-send\" hidden>Share</button><button class=\"btn\" id=\"k-down\">Download</button><button class=\"btn\" id=\"k-copy\" hidden>Copy</button></div>\n  <p id=\"k-msg\" role=\"status\"></p>\n</dialog>\n</div>");
document.getElementById('lang').onchange=e=>{try{localStorage.setItem('idioma',e.target.value)}catch{}location.reload()};
try{const d="idiomas";localStorage.setItem('recentes',JSON.stringify([d,...(JSON.parse(localStorage.getItem('recentes'))||[]).filter(x=>x!==d)].slice(0,12)))}catch{}
{const q=i=>document.getElementById(i),m=q('e-msg'),T=["Thank you! Your report was sent.","Couldn't send it. Try again."];let cx='';
q('e-abre').onclick=()=>{const s=q('scope');cx=[s&&s.selectedOptions[0]?.text,q('msg').textContent,q('fact').hidden?'':q('fact').textContent].filter(Boolean).join(' | ').slice(0,300);m.textContent='';q('e-ok').hidden=false;q('erro').showModal()};
q('e-nao').onclick=()=>q('erro').close();
q('e-form').onsubmit=async e=>{e.preventDefault();const t=q('e-txt').value.trim();if(t.length<3)return;q('e-ok').disabled=true;const S=v=>({stringValue:v});let ok=false;
try{ok=(await fetch('https://firestore.googleapis.com/v1/projects/municipios-brasil-e2570/databases/(default)/documents/avisos?key=AIzaSyDew5wbEOIm-qdV-CQdy3Tfa2UruZ2jq0s',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({fields:{jogo:S('idiomas'),idioma:S('en'),texto:S(t.slice(0,1000)),contexto:S(cx)}})})).ok}catch{}
q('e-ok').disabled=false;m.textContent=T[ok?0:1];if(ok){q('e-txt').value='';q('e-ok').hidden=true}}}
const TR={"L683141269":["South Africa"],"L157104342":["Algeria"],"L947796521":["Botswana"],"L892224286":["Cape Verde"],"L221244187":["Cameroon"],"L1041352241":["Chad"],"L840008812":["Comoros"],"L314862962":["Republic of the Congo"],"L774826502":["Ivory Coast"],"L222601909":["Djibouti"],"L614442667":["Egypt"],"L245190875":["Eritrea"],"L805255810":["Eswatini"],"L801163211":["Ethiopia"],"L992222383":["Gabon"],"L395400099":["Gambia"],"L871364188":["Ghana"],"L978049676":["Guinea"],"L1018953824":["Guinea-Bissau"],"L939671998":["Equatorial Guinea"],"L825556768":["Lesotho"],"L32223465":["Liberia"],"L372861281":["Libya"],"L721717533":["Morocco"],"L850226910":["Mauritius"],"L596143546":["Mauritania"],"L995896481":["Mozambique"],"L608844465":["Namibia"],"L221180480":["Niger"],"L1000788252":["Nigeria"],"L535063780":["Kenya"],"L994078826":["Central African Republic"],"L197999816":["Democratic Republic of the Congo"],"L609786201":["Rwanda"],"L604471391":["São Tomé and Príncipe"],"L197262573":["Sierra Leone"],"L353877964":["Seychelles"],"L775366428":["Somalia"],"L348827501":["Sudan"],"L832357093":["South Sudan"],"L360422310":["Tanzania"],"L39623416":["Tunisia"],"L57631616":["Zambia"],"L757468408":["Zimbabwe"],"L947286662":["Antigua and Barbuda"],"L899414104":["Canada"],"L91966168":["United States"],"L866711560":["Grenada"],"L800957703":["Mexico"],"L187407806":["Nicaragua"],"L737928561":["Panama"],"L928944873":["Dominican Republic"],"L474923126":["Saint Lucia"],"L749709502":["Saint Kitts and Nevis"],"L539099707":["Saint Vincent and the Grenadines"],"L742431535":["Trinidad and Tobago"],"L81059533":["Bolivia"],"L84528748":["Brazil"],"L85374202":["Colombia"],"L155529092":["Ecuador"],"L535757334":["Guyana"],"L164045092":["Paraguay"],"L252502991":["Uruguay"],"L8520277":["Afghanistan"],"L601395908":["Saudi Arabia"],"L251214878":["Armenia"],"L150683172":["Azerbaijan"],"L832206185":["Bahrain"],"L65827963":["Bhutan"],"L860046099":["Cambodia"],"L559054237":["Kazakhstan"],"L99140045":["Singapore"],"L981356652":["North Korea"],"L822794273":["South Korea"],"L2274348":["United Arab Emirates"],"L339164948":["Philippines"],"L570008854":["Georgia"],"L424626752":["Yemen"],"L524388447":["India"],"L91982283":["Indonesia"],"L434322460":["Iran"],"L350958057":["Iraq"],"L697557191":["Japan"],"L818459158":["Jordan"],"L367717542":["Lebanon"],"L504898002":["Malaysia"],"L287226177":["Maldives"],"L21066041":["Mongolia"],"L129091089":["Myanmar"],"L271863344":["Oman"],"L462492158":["Pakistan"],"L81611818":["Palestine"],"L391870012":["Qatar"],"L923327003":["Kyrgyzstan"],"L1067949886":["Syria"],"L1064067305":["Tajikistan"],"L764406645":["Thailand"],"L253031581":["Turkmenistan"],"L375244471":["Turkey"],"L229679147":["Uzbekistan"],"L837276854":["Vietnam"],"L168238672":["Albania"],"L517857845":["Germany"],"L634585625":["Austria"],"L1044067911":["Belgium"],"L367246674":["Bosnia and Herzegovina"],"L906127782":["Bulgaria"],"L227499362":["Cyprus"],"L189648509":["Croatia"],"L119932573":["Denmark"],"L475278129":["Slovakia"],"L742318014":["Slovenia"],"L871221594":["Spain"],"L880807235":["Estonia"],"L998879419":["Finland"],"L33580720":["France"],"L768372139":["Greece"],"L392216812":["Hungary"],"L938302768":["Ireland"],"L787901553":["Iceland"],"L520521227":["Italy"],"L737879650":["Latvia"],"L51875997":["Lithuania"],"L616422753":["Luxembourg"],"L624940230":["North Macedonia"],"L315440262":["Moldova"],"L976521030":["Monaco"],"L935402186":["Norway"],"L674823256":["Netherlands"],"L460761555":["Poland"],"L230579976":["United Kingdom"],"L192932426":["Czechia"],"L1016714621":["Romania"],"L634882707":["Russia"],"L31741585":["Serbia"],"L586626935":["Sweden"],"L864787097":["Switzerland"],"L64918367":["Ukraine"],"L303325369":["Vatican City"],"L1001887674":["Australia"],"L13176631":["Marshall Islands"],"L363161934":["Solomon Islands"],"L313334746":["Micronesia"],"L981189053":["New Zealand"],"L364855578":["Papua New Guinea"],"L319705066":["Åland Islands"],"L400690527":["American Samoa"],"L419347864":["Saint Barthélemy"],"L310973583":["Bermuda"],"L858995634":["Caribbean Netherlands"],"L935816789":["Cocos Islands"],"L460464473":["Cook Islands"],"L983174415":["Christmas Island"],"L780743099":["Cayman Islands"],"L545345804":["Western Sahara"],"L915714161":["Falkland Islands"],"L632834999":["Faroe Islands"],"L1026757546":["Guadeloupe"],"L1030975546":["Greenland"],"L317132771":["French Guiana"],"L347681410":["Isle of Man"],"L836656480":["Saint Martin"],"L43185406":["Northern Mariana Islands"],"L95960755":["Martinique"],"L561735845":["New Caledonia"],"L40372547":["Norfolk Island"],"L432900083":["Pitcairn Islands"],"L342896960":["Puerto Rico"],"L658240794":["French Polynesia"],"L108412407":["Réunion"],"L947904609":["Saint Helena, Ascension and Tristan da Cunha"],"L594356610":["Saint Pierre and Miquelon"],"L242954942":["Turks and Caicos Islands"],"L815428206":["British Virgin Islands"],"L867061636":["US Virgin Islands"],"L364971403":["Wallis and Futuna"],"X172151649":["English","It is the most spoken language in the world, counting those who learned it later."],"X235564084":["French","It is the only one, besides the most spoken in the world, taught in practically every country."],"X189102769":["Arabic","It is written from right to left, and letters change shape depending on their position."],"X651259693":["Spanish","It is the only major language that opens questions with the sign ¿."],"X762551860":["Portuguese","More than three quarters of its speakers live in a single country."],"X88691103":["Dutch","It allows huge compound words, dozens of letters long."],"X409567607":["German","It writes every noun with a capital letter."],"X909630518":["Chinese","It is the language with the most native speakers. It has no alphabet: it uses thousands of characters."],"X319589519":["Italian","It is the language of music: allegro, piano and soprano come from it."],"X702382103":["Russian","It was the first language spoken in space, by Gagarin."],"X422048252":["Swahili","It is the language of “hakuna matata”."],"X101520596":["Albanian","It forms a branch of the Indo-European family on its own."],"X486653690":["Malay","It is the origin of the word “orangutan”, which means person of the forest."],"X525306655":["Quechua","It was the language of the Inca empire. It gave us the word “condor”."],"X366659815":["Serbian","It uses two alphabets in daily life, Cyrillic and Latin."],"X584972401":["Sotho"],"X483090289":["Swedish","It is the origin of the word “ombudsman”."],"X403453946":["Tswana"],"X734395648":["Aymara","It treats the future as something behind the speaker."],"X138281376":["Berber","It has its own very old alphabet, Tifinagh."],"X856916765":["Korean","Its alphabet was created in the 15th century so that people could learn it quickly."],"X796492760":["Croatian"],"X872902225":["Danish","It counts by twenties: 50 is “two and a half times twenty”."],"X1073382990":["Fula"],"X145080858":["Greek","It has the longest written record of any living European language, 3,400 years."],"X9015492":["Guarani","It is the Indigenous language most spoken by people who aren't Indigenous."],"X92854753":["Ndebele","It is known for the houses its people paint with geometric shapes."],"X1003163726":["Norwegian","It has two official written forms."],"X503239318":["Papiamento","It mixes Iberian, African and northern European roots."],"X396129982":["Persian","It is the origin of the word “paradise”."],"X603932591":["Romanian","It is the most spoken Romance language in eastern Europe."],"X431817521":["Samoan","It is the likely origin of the word “tattoo”."],"X574434712":["Somali"],"X463903592":["Swazi"],"X301823365":["Tigrinya"],"X574843145":["Tamil","It is one of the oldest living languages in the world."],"X441961523":["Turkish","It switched alphabets in 1928, in a few months."],"X254227858":["Xhosa","It was Nelson Mandela's mother tongue. It has click sounds."],"X559279162":["Afrikaans","It grew out of the language of 17th-century settlers."],"X1069796491":["Amharic","It has its own script, with more than 200 signs."],"X49493658":["Armenian","Its alphabet was created in the year 405 by a monk."],"X82916512":["Azerbaijani"],"X473914863":["Bengali","It has a Nobel-winning poet, Tagore. A world day remembers those who died for it."],"X660130667":["Belarusian"],"X613109420":["Burmese","Its letters are round because writing began on palm leaves."],"X327974458":["Bislama","It is a creole born among plantation workers."],"X97966524":["Bosnian"],"X955461266":["Bulgarian"],"X764456595":["Carolinian"],"X631524315":["Catalan"],"X592127649":["Kazakh","It is switching alphabets, from Cyrillic to Latin."],"X826833108":["Sinhala"],"X1041993448":["Comorian"],"X381115271":["Seychellois Creole"],"X54426054":["Kurdish","It is spoken by tens of millions of people without a country of their own."],"X661386759":["Dhivehi","It is the origin of the word “atoll”."],"X99155645":["Slovene","It has a form just for two people or things, the dual."],"X148960072":["Slovak"],"X948570055":["Estonian"],"X255306108":["Faroese"],"X820936230":["Fijian"],"X931379775":["Finnish","It has 15 grammatical cases and doesn't distinguish “he” from “she”."],"X770944914":["Georgian","It has an alphabet all its own, with no capital letters."],"X407875876":["Gilbertese","Its alphabet has only 13 letters."],"X678439684":["Greenlandic","It is the origin of the word “igloo”, by way of sister languages."],"X731941022":["Haitian Creole","It is the most spoken creole language in the world."],"X1067570385":["Hausa"],"X404657170":["Hebrew","It returned to daily speech after almost two thousand years."],"X868622087":["Fiji Hindi"],"X211511225":["Hindi","It is the origin of the words “shampoo” and “pajamas”."],"X689752954":["Hiri Motu"],"X459983464":["Hungarian","It isn't related to its neighboring languages."],"X323715803":["Indonesian"],"X1005017012":["Irish","It has no words for “yes” and “no”: you repeat the verb."],"X586966773":["Icelandic","It has changed so little that 13th-century texts can still be read."],"X206566448":["Japanese","It mixes three writing systems in the same sentence."],"X1061767575":["Khmer","It has the longest alphabet in the world, with 74 letters."],"X727348515":["Kirundi"],"X605807588":["Kinyarwanda"],"X97158519":["Lao"],"X263146651":["Latin","It has no native speakers, but once had an ATM with instructions in it."],"X734235039":["Latvian"],"X125224595":["Lithuanian","It is considered the living language closest to the mother of the Indo-European ones."],"X683136997":["Luxembourgish"],"X230597483":["Macedonian"],"X856678358":["Manx","It lost its last native speaker in 1974 and was revived."],"X67694400":["Māori","It is the language of the haka."],"X827541979":["Cook Islands Māori"],"X1065163071":["Malagasy","It came from Southeast Asia, thousands of kilometers away."],"X1002658017":["Maltese","It is the only Semitic language written in the Latin alphabet."],"X591731345":["Montenegrin","It gained two letters of its own in 2009."],"X764211800":["Mongolian"],"X445366990":["Mooré"],"X837218973":["Marshallese"],"X992782435":["Nauruan"],"X791321064":["Nepali"],"X241304519":["Norfuk","It was born among the mutineers of the Bounty."],"X871703147":["Niuean"],"X167743193":["Palauan"],"X83329836":["Pashto"],"X394044247":["Polish"],"X306677482":["Kyrgyz"],"X71789224":["Romansh","About 60,000 people in the Alps speak it."],"X1019084822":["Sámi","It is known for its dozens of words for snow and reindeer."],"X1003792843":["Northern Sotho"],"X468972999":["Songhay"],"X791101590":["Soninke"],"X1050464906":["Thai","It doesn't separate words with spaces."],"X664109872":["Tajik"],"X972101267":["Tamasheq"],"X1001226398":["Czech","It is the origin of the word “robot”."],"X972454743":["Tetum"],"X874106511":["Tokelauan"],"X236035624":["Tok Pisin","It calls a helicopter “mixmaster bilong Jesus Christ”, or so the joke goes."],"X1048275623":["Tongan","It is the origin of the word “taboo”."],"X404641537":["Turkmen"],"X490342442":["Tuvaluan"],"X118297555":["Ukrainian"],"X536905106":["Urdu","It is almost the same as another language in speech, but uses another script."],"X29010607":["Uzbek"],"X1014481095":["Vietnamese","It uses Latin letters thanks to Portuguese missionaries."],"X929141699":["Shona"],"X717675610":["Zulu","It has clicks among its sounds."]};
const trad=(l,k)=>{for(const m of l){const t=TR[k+m.i];if(!t)continue;if(t[0]){m.al=[m.n,...m.al||[]];m.n=t[0]}if(t[1])m.f=t[1];if(t[2])m.cap=t[2];if(t[3])m.g=t[3]}};

{
const $=i=>document.getElementById(i),fmt=n=>n.toLocaleString("en-US"),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const MODO='idiomas',LUGAR=false; // LUGAR: a resposta é o próprio país ou território
const UF={A:"Africa",N:"North America",S:"South America",I:"Asia",E:"Europe",O:'Oceania'}; // continentes; Norte inclui Central e Caribe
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
const KEY='mundo-idiomas-v1';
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
  busy=store.set({ids:G.ids,epoch:G.epoch}).then(()=>saved("Progress saved to your account."),()=>saved("Couldn't save to your account; your progress is in this browser."));
  await busy;
}
addEventListener('visibilitychange',()=>{if(document.hidden&&timer)push()});
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch{}};
const conta={
  colecao:'jogos/idiomas/pessoas',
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
function connect(){saved("Progress saved in this browser.");import('../conta.en.js?v=590e86e9').then(m=>m.iniciar(conta)).catch(()=>{})}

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
const hab=n=>n>=1e6?(n/1e6).toLocaleString("en-US",{maximumFractionDigits:1})+"M people":n>=1e4?fmt(Math.round(n/1e3)*1e3)+' people':fmt(n)+' people';
function tip(x,y){
  const m=land&&at(x,y),t=$('tip');if(!m){t.hidden=true;return}
  const l=certas(m),n=m.R.length-l.length;
  if(LUGAR){const a=m.R[0];t.innerHTML=l.length?`<b>${esc(a.n)}</b>${a.l[0]===m?UF[m.c]+', '+hab(m.p):esc(m.n)+", territory"}`:`<b>Not found yet</b>${UF[a.c]}, ${hab(a.p)}`}
  else t.innerHTML=`<b>${esc(m.n)}</b>${l.map(a=>esc(a.n)).join(', ')}${n?(l.length?'. ':'')+(l.length||n>1?(' ')+n+' missing':"Not found yet"):''}`;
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
const ART='the',UM="language",UNS="languages",NOTA=["Your map is blank. Start with the language you're reading.", "Each language paints every place where it is official. If a place has several, it gets stripes in the colors of the ones you got.", "In countries with dozens of official languages, only the main ones are included.", " Names in English, Spanish, Portuguese and the local language all count, with or without accents."];
const puxa=v=>{const a=document.querySelector('aside');a.classList.toggle('aberto',v);a.scrollTop=0;$('puxa').setAttribute('aria-expanded',a.classList.contains('aberto'))};
$('puxa').onclick=()=>puxa();$('body').addEventListener('click',e=>{if(e.target.closest('[data-go]'))puxa(false)});

const row=(id,f,a,b,x='')=>`<button class="row" data-go="${id}" style="--c:${UF[id]?tint(id):cor(byId.get(id))}"><i class="${f?'f':''}"></i><span>${a}${x}</span><span>${b}</span></button>`;
const by=LUGAR?(a,b)=>b.p-a.p:(a,b)=>b.l.length-a.l.length||a.n.localeCompare(b.n,"en"),lado=m=>LUGAR?hab(m.p):m.l.length===1?'1 place':m.l.length+' places';
const inicial=s=>s.replace(/^((?:Democratic Republic of the|Chapada d[aeo]s?|Estreito d[aeo]|Deserto d[aeo]|Serra d[aeo]s?|Canato d[aeo]|Cidade d[aeo]|Mar d[aeo]s?|Golfo d[aeo]|Canal d[aeo]|Lagoa d[ao]s|Reino d[aeo]|Nascentes do|Praça d[aeo]|Barra d[aeo]|Territory of|Cook Islands|Rio d[ao]s?|Baía d[aeo]|Vila d[aeo]|Republic of|Engenheiro|Kingdom of|Strait of|Empire of|Temperate|Floresta|Marechal|State of|Northern|Southern|Tropical|American|Império|Estados|Senador|Gulf of|Isle of|City of|Eastern|Western|Central|Greater|Montane|Flooded|British|Haitian|Oceano|Grande|Reinos|Campos|Parque|Cidade|Jardim|Sea of|Bay of|United|Prince|Jewish|Serra|Santa|Santo|Porto|Campo|Praça|River|Great|Mount|North|South|Upper|Lower|Saint|Papua|Outer|Lago|Vila|Nova|Port|Alto|Lake|East|West|Isle|Côte|Rio|Mar|São|Bom|Boa|New|The|Sri|El|US) )?(.).*/,'$1$2…');
// população e área dos lugares já pintados, e do total em jogo
function soma(s){const pool=P.filter(p=>inP(p,s)),got=pool.filter(p=>certas(p,s).length),f=(l,k)=>l.reduce((t,p)=>t+p[k],0);return{p:f(got,'p')/f(pool,'p'),k:f(got,'k')/f(pool,'k')}}
const pcm=x=>x?(100*x).toLocaleString("en-US",{maximumFractionDigits:x<.1?2:1})+'%':'0%';
function ui(){
  const all=G.ids.map(i=>byId.get(i)).filter(Boolean),got=all.filter(m=>inn(m)),pool=M.filter(m=>inn(m)),t=soma(scope);
  $('cnt').textContent=got.length;$('tot').textContent="of "+pool.length+' '+(pool.length>1?UNS:UM);
  $('pct').innerHTML=`<b>${pcm(t.p)}</b> of the population, <b>${pcm(t.k)}</b> of the territory`;
  $('undo').disabled=!got.length;
  for(const t of ['list','uf','miss'])$('t-'+t).setAttribute('aria-selected',t===tab);
  let h='';
  if(tab==='list'){
    if(!got.length)h=NOTA.map(x=>`<p class="note">${x}</p>`).join('');
    else{
      const l=sort==='rec'?[...got].reverse():sort==='pop'?[...got].sort(by):[...got].sort((a,b)=>a.n.localeCompare(b.n,"en"));
      h='<div class="bar">'+[['rec',"Recent"],['pop',LUGAR?"Population":"Places"],['az',"A to Z"]].map(([k,t])=>`<button class="btn ${sort===k?'on':''}" data-sort="${k}">${t}</button>`).join('')+'</div>'+l.map(m=>row(m.id,1,esc(m.n),lado(m))).join('');
    }
  }else if(tab==='uf'){
    h=Object.keys(UF).map(u=>{const t=M.filter(m=>inn(m,u)),n=t.filter(m=>has.has(m.id)).length;return row(u,n===t.length,UF[u],`${n} of ${t.length}`,`<u><s style="width:${100*n/t.length}%"></s></u>`)}).join('');
  }else{
    const l=pool.filter(m=>!has.has(m.id)).sort(by);
    h=l.length?`<p class="note">What's still missing, ${LUGAR?"from most to least populous":"from most to least widespread"}, with the first letter.</p><div class="bar"><button class="btn ${spoil?'on':''}" id="spoil">${spoil?"Hide names":"Show names"}</button></div>`+l.map(m=>row(m.id,0,esc(spoil?m.n:inicial(m.n)),lado(m))).join(''):"<p class=\"note\">Nothing missing. You completed the map.</p>";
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
const hint=()=>{pick.value=scope;$('sc').dataset.s=(x=>({'Whole country':'All','Whole city':'All','Whole world':'World','North America':'N. America','South America':'S. America','Seas and oceans':'Seas','National parks':'Parks','Central-West':'C.-West','South Central':'S. Central','Central West':'C.-West','Between center and west':'Middle','Islands and districts':'Districts','Center and south':'Center','Center and west':'Center','South and islands':'South','Northern Ireland':'N. Ireland','Avenida Itália':"Italy"}[x]||x.replace(/ Zone$/,'').replace(/^Year /,'')))(scope?UF[scope]:'Whole world')};hint();
function setScope(u){
  scope=u;try{localStorage.setItem(KEY+'-area',u)}catch{}
  hint();if(!M.length)return;
  $('tip').hidden=$('fact').hidden=true;spoil=false;if(u&&tab==='uf')tab='list';
  ui();fly(home());{const n=M.filter(m=>inn(m)).length;say(u?`Only ${UF[u]}: ${n} ${n>1?UNS:UM}.${u==='O'?" Some Pacific islands are at the left edge of the map.":''}`:"Whole world.")};
}
pick.onchange=()=>{setScope(pick.value);$('guess').focus({preventScroll:true})};

/* ---------- curiosidades ---------- */
function tell(m){const t=(m.l.length>1?`Official in ${m.l.length} countries and territories. `:"It is official in only one place on the map. ")+(m.f||'');$('fact').textContent=t;$('fact').hidden=!t}

/* ---------- palpites ---------- */
function say(t,bad){const m=$('msg');m.textContent=t;m.className=bad?'bad':''}
function guess(q){
  if(!norm(q))return false;
  $('fact').hidden=true;
  let hit=find(q),l=comeco(q);const k=norm(limpa(q));
  if(hit&&hit.length>1){say(`“${q}” matches more than one. Type the full name.`,true);return false}
  if(!hit&&MODO==='religioes'&&RAMO.has(k)){say("Almost! Type the branch of that religion.",true);return false}
  if(!hit&&!LUGAR&&l.length===1)hit=l;
  if(!hit){
    if(LUGAR&&outros.has(k))say(`${outros.get(k)} is a territory. Only countries count here.`,true);
    else if(LUGAR&&FORA.has(k))say(`“${q}” is part of a country and doesn't count here.`,true);
    else if(parte(q)>1)say(`${parte(q)} ${UNS} have “${q}” in the name. Type the full name.`,true);
    else say(l.length||near(q)?`Almost! ${l.length?"Type the full name":`Check the spelling of “${q}”`}.`:`I couldn't find “${q}” among ${ART} ${UNS} on this map.`,true);
    return false;
  }
  const m=hit[0];
  if(!inn(m)){say(`${m.n} is outside this area. You're playing only ${UF[scope]}.`,true);return false}
  tell(m);pulses.push({m,t:performance.now()});
  if(has.has(m.id))say(`${m.n} is already on the map.`);
  else{has.add(m.id);G.ids.push(m.id);G.gone=G.gone.filter(i=>i!==m.id);save();ui();say(has.size===M.length?`${m.n}. You completed the map!`:m.n+(l.some(x=>x!==m&&!has.has(x.id))?". There is another similar name.":''))}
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
$('undo').onclick=()=>{const at=G.ids.findLastIndex(i=>byId.has(i)&&inn(byId.get(i)));if(at<0)return;const i=G.ids.splice(at,1)[0];has.delete(i);G.gone.push(i);save();ui();draw();say(`${byId.get(i).n} was removed from the map.`)};
const ask=v=>{$('sure').hidden=!v;$('acts').hidden=v};
$('reset').onclick=()=>ask(true);$('no').onclick=()=>ask(false);
$('yes').onclick=()=>{G={ids:[],epoch:G.epoch+1,gone:[],uid:G.uid};has.clear();save();ui();draw();ask(false);say("Blank map again.")};

/* ---------- card para compartilhar ---------- */
const LINK='ruiffilho.github.io/namedrop/idiomas';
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
  say("Languages of the world",q,top,body(34,600),'soft');
  const name=u?UF[u]:"Whole world";let z=96;c.font=cond(z);while(c.measureText(name).width>w-2*q)c.font=cond(--z);
  say(name,q,top+98,cond(z));
  const n=fmt(got.length),wn=say(n,q,top+254,cond(172));
  say("of "+fmt(pool.length),q+wn+22,top+196,cond(60,600),'soft');say(pool.length>1?UNS:UM,q+wn+22,top+250,cond(60,600),'soft');
  // mapa
  const by=hgt-(story?250:96),sy=by-206,y0=top+290,y1=sy-34,b=u?caixa(u):BR,k=Math.min((w-2*q+(u?0:80))/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)),tx=w/2-k*(b.x0+b.x1)/2,ty=(y0+y1)/2-k*(b.y0+b.y1)/2;
  c.save();c.beginPath();c.rect(u?q-20:0,y0-12,u?w-2*q+40:w,y1-y0+24);c.clip();
  c.transform(k,0,0,k,tx,ty);c.lineJoin='round';
  c.globalAlpha=.45;c.fillStyle=col.viz;c.fill(globo);c.globalAlpha=1;mapa(c,k,u,()=>true,u?1.7:1.5);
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
const kSay=t=>$('k-msg').textContent=t,kName=()=>`idiomas${$('k-uf').value?'-'+fold(UF[$('k-uf').value]).replace(/ /g,'-'):''}.png`;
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
$('k-send').onclick=async()=>{if(!shot)return;try{await navigator.share({files:[kFile()],title:"Languages of the world",text:"How many languages can you name? https://"+LINK})}catch(e){if(e.name!=='AbortError')kSay("Couldn't share from here. Use Download.")}};
$('k-down').onclick=async()=>{
  if(!shot)return;
  if(saver){try{await saver.save({filename:kName(),data:shot});kSay("Image saved.")}catch{kSay("The image wasn't saved.")}return}
  const a=document.createElement('a');a.href=shotUrl;a.download=kName();document.body.append(a);a.click();a.remove();kSay("Image downloaded.");
};
$('k-copy').onclick=async()=>{if(!shot)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':shot})]);kSay("Image copied. Just paste it.")}catch{kSay("The browser didn't allow copying. Use Download.")}};

/* ---------- carga ---------- */
async function load(){
  const r=await fetch('../mundo/mundo.json?v=2');if(!r.ok)throw 0;
  const d=await r.json();trad(d.lugares,'L');trad(d[MODO],'X');const t=d.topo,T=t.objects.m.geometries,DL=new Map(d.lugares.map(x=>[x.iso,x])),V1=topojson.neighbors(T);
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
const mostra=()=>{const v=recs().t['idiomas'];let p=q('melhor');if(!p){p=document.createElement('p');p.id='melhor';q('pct').after(p)}p.hidden=!v;p.innerHTML=v?TT[0]+': <b>'+tempo(v)+'</b>':''};
mostra();addEventListener('tempos',mostra);
addEventListener('pagehide',()=>{t0=0});q('yes').addEventListener('click',()=>{t0=0;visto=false;n=has.size});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#spoil')){visto=true;t0=0}},true);
q('form').addEventListener('submit',()=>{antes=tudo();inteiro=cheio();z=has.size;if(z>n)t0=0},true); // cresceu fora daqui: veio de outra sessão
q('form').addEventListener('submit',()=>{const a=antes;feito=0;n=has.size;if(!z&&n&&!visto)t0=Date.now();
if(t0&&!inteiro&&cheio()){feito=Math.max(1,Math.floor((Date.now()-t0)/100));t0=0;const l=recs();velho=l.t['idiomas']||0;if(!velho||feito<velho){l.t['idiomas']=feito;try{localStorage.setItem('tempos',JSON.stringify(l))}catch{}mostra();dispatchEvent(new Event('tempo-novo'))}}
const f=feito,w=velho;setTimeout(()=>{if(a||!tudo())return;const s=q('scope'),o=s&&s.selectedOptions[0];q('f-q').textContent=[document.title,o&&s.value?o.text:''].filter(Boolean).join(', ')+': '+q('cnt').textContent+' '+q('tot').textContent;
q('f-h').hidden=!f;if(f){const[x,b,p]=q('f-h').children;x.textContent=TT[1];b.textContent=tempo(f);p.textContent=!w?'':f<w?TT[2]+' '+TT[3]+' '+tempo(w)+'.':TT[0]+': '+tempo(w)}
setTimeout(()=>{if(!document.querySelector('dialog[open]')&&tudo())q('fim').showModal()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:900)})});
q('f-c').onclick=()=>q('fim').close();q('fim').onclick=e=>{if(e.target===q('fim'))q('fim').close()};
q('f-s').onclick=()=>{q('fim').close();q('share').click()}}
{const v=window.visualViewport,r=document.documentElement,a=document.getElementById('app');if(v){let era=false,alt=0;const f=()=>{const on=innerWidth<=950&&innerHeight-v.height*v.scale>150&&!document.querySelector('dialog[open]'),h=on?Math.round(v.height):0;
if(on!==era||h!==alt){const casa=M.length&&W&&V.k/home().k<1.02;era=on;alt=h;r.classList.toggle('tec',on);a.style.height=on?h+'px':'';if(casa)W=0;size()}
a.style.transform=on&&v.offsetTop?'translateY('+Math.round(v.offsetTop)+'px)':''};v.addEventListener('resize',f);v.addEventListener('scroll',f)}}

}
