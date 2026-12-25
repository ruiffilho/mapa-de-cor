// Login e progresso na nuvem (Firebase Authentication + Firestore)
import config from './config.js?v=2';
const $=i=>document.getElementById(i);
const ERR={'auth/invalid-credential':"Correo o contraseña incorrectos.",'auth/wrong-password':"Correo o contraseña incorrectos.",'auth/user-not-found':"Correo o contraseña incorrectos.",'auth/email-already-in-use':"Ese correo ya tiene cuenta. Usa “Entrar”.",'auth/weak-password':"Usa una contraseña de al menos 6 caracteres.",'auth/invalid-email':"Revisa el correo que escribiste.",'auth/popup-blocked':"El navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo de nuevo.",'auth/too-many-requests':"Demasiados intentos. Espera unos minutos.",'auth/network-request-failed':"Sin conexión. Inténtalo de nuevo.",'auth/unauthorized-domain':"Esta dirección todavía no fue autorizada en Firebase.",'auth/operation-not-allowed':"Esta forma de inicio de sesión todavía no fue activada en Firebase."};

export async function iniciar(jogo){
  if(!config.apiKey)return; // sem configuração, o jogo funciona só com o salvamento local
  const F=await import('./firebase.js'),app=F.initializeApp(config),auth=F.getAuth(app),db=F.getFirestore(app);
  if(config.emulador){F.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',8080)}
  auth.languageCode="es";
  const dlg=$('login'),err=t=>{$('l-err').textContent=t||''};
  let novo=false;
  const modo=v=>{novo=v;err();$('l-title').textContent=v?"Crear cuenta":"Entrar";$('l-go').textContent=v?"Crear cuenta":"Entrar";$('l-swap').textContent=v?"Ya tengo cuenta":"Crear cuenta";$('l-pass').autocomplete=v?'new-password':'current-password';$('l-forgot').hidden=v};
  const tenta=async f=>{err();dlg.toggleAttribute('data-busy',true);try{await f();return true}catch(e){if(!/popup-closed|cancelled-popup/.test(e.code))err(ERR[e.code]||"No funcionó. Inténtalo de nuevo.");return false}finally{dlg.removeAttribute('data-busy')}};
  $('conta').hidden=false;
  $('c-in').onclick=()=>{modo(false);dlg.showModal()};
  $('l-close').onclick=()=>dlg.close();
  $('l-swap').onclick=()=>modo(!novo);
  $('l-google').onclick=()=>tenta(()=>F.signInWithPopup(auth,new F.GoogleAuthProvider()));
  $('l-form').onsubmit=e=>{e.preventDefault();const m=$('l-mail').value.trim(),p=$('l-pass').value;tenta(()=>(novo?F.createUserWithEmailAndPassword:F.signInWithEmailAndPassword)(auth,m,p))};
  $('l-forgot').onclick=async()=>{const m=$('l-mail').value.trim();if(!m)return err("Escribe primero tu correo arriba.");if(await tenta(()=>F.sendPasswordResetEmail(auth,m)))err("Si hay una cuenta con ese correo, el enlace para cambiar la contraseña llegará en instantes.")};
  $('c-out').onclick=async()=>{await jogo.descarrega();await Promise.race([recordes(),new Promise(r=>setTimeout(r,4000))]);jogo.solta();await F.signOut(auth)};
  $('c-del').onclick=()=>{$('d-err').textContent='';$('apaga').showModal()};
  $('d-no').onclick=()=>$('apaga').close();
  $('d-yes').onclick=async()=>{
    const u=auth.currentUser;
    if(Date.now()-new Date(u.metadata.lastSignInTime)>4*60e3){$('d-err').textContent="Por seguridad, sal, entra de nuevo y repite.";return}
    try{jogo.solta(true);for(const n of ['progresso','progresso-ruas','progresso-sp','jogos/recordes/pessoas',...['trilhos-sp','paises','paises-e-territorios','idiomas','moedas','religioes','capitais','natureza','biomas-do-mundo','antiguidade','idade-media','tempo-dos-imperios','seculo-20','biomas-do-brasil','universidades','ddds','porto-alegre','rio-de-janeiro','bairros-rio-grande','distritos-de-lima','brasil','estados-unidos','canada','mexico','peru','argentina','uruguai','espanha','provincias-da-espanha','portugal','franca','reino-unido','italia','alemanha','grecia','russia','china','japao','india','australia','colombia','chile','bolivia','equador','paraguai','turquia','coreia-do-sul','indonesia','bandeiras','ilhas','montanhas','maiores-cidades','unesco','natureza-do-brasil','rodovias','pratos-tipicos','clubes-e-estadios','gauchao','campeoes-do-brasileirao','brasileirao-ano-a-ano','campeoes-da-copa-do-brasil','copa-do-brasil-ano-a-ano','campeoes-da-libertadores','campeoes-da-champions','campeoes-da-copa-do-mundo','vices-da-copa-do-mundo','sedes-da-copa-do-mundo','selecoes-da-copa','liga-da-espanha','liga-da-inglaterra','liga-da-italia','liga-da-alemanha','liga-da-franca','liga-de-portugal','de-quem-e-o-estadio','classicos','metro-de-londres','metro-de-valencia','distritos-de-londres','bairros-de-valencia'].map(j=>'jogos/'+j+'/pessoas')])await F.deleteDoc(F.doc(db,n,u.uid));await F.deleteUser(u);$('apaga').close()}
    catch{$('d-err').textContent="No pude eliminarla ahora. Inténtalo de nuevo."}
  };
  // melhores tempos: junta os deste navegador aos da conta, ficando com o menor de cada jogo
  let quem=null;
  const guarda=v=>{try{localStorage.setItem('tempos',JSON.stringify(v))}catch{}dispatchEvent(new Event('tempos'))};
  async function recordes(){
    const uid=quem;if(!uid)return;
    try{
      const ref=F.doc(db,'jogos/recordes/pessoas',uid),d=await new Promise((ok,no)=>{const f=F.onSnapshot(ref,s=>{if(s.metadata.fromCache)return;f();ok(s.exists()?s.data():null)},no)});
      if(quem!==uid)return;
      let l;try{l=JSON.parse(localStorage.getItem('tempos'))}catch{}
      const t=l&&(!l.uid||l.uid===uid)?{...l.t}:{},la={};
      for(const x of d?.ids||[]){const[j,v]=String(x).split(':');if(+v>0)la[j]=+v}
      for(const j in la)if(!(t[j]<=la[j]))t[j]=la[j];
      guarda({uid,t});
      if(Object.keys(t).some(j=>t[j]!==la[j]))await F.setDoc(ref,{ids:Object.entries(t).map(([j,v])=>j+':'+v),epoch:0});
    }catch{}
  }
  addEventListener('tempo-novo',recordes);
  F.onAuthStateChanged(auth,u=>{
    quem=u?u.uid:null;
    if(u)recordes();else{let l;try{l=JSON.parse(localStorage.getItem('tempos'))}catch{}if(l?.uid)guarda({t:{}})}
    $('c-in').hidden=!!u;$('c-user').hidden=!u;
    try{u?localStorage.setItem('logado','1'):localStorage.removeItem('logado')}catch{}
    if(!u){jogo.para();return}
    $('c-mail').textContent=u.displayName||u.email;$('l-pass').value='';if(dlg.open)dlg.close();
    // a tela inicial lê todos os jogos uma vez só
    if(jogo.todos){jogo.todos(u.uid,c=>new Promise((ok,no)=>{const f=F.onSnapshot(F.doc(db,c,u.uid),s=>{if(s.metadata.fromCache)return;f();ok(s.exists()?s.data():null)},no)}));return}
    const ref=F.doc(db,jogo.colecao,u.uid);
    jogo.liga(u.uid,{set:d=>F.setDoc(ref,d),onSnapshot:(f,e)=>F.onSnapshot(ref,f,e)});
  });
}
