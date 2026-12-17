'use strict';
// Authentication adapter for the static client. No server secrets or demo OTPs.
// This module is loaded before app.js; initialization happens after app.js boots.
const gatewayLabels={
uk:['Вхід до BeeHappy','Ваш особистий кабінет пасічника','Увійти','Зареєструватися','Email','Номер телефону','Пароль','Повторіть пароль','Ваше ім’я','Запам’ятати мене','Забули пароль?','Відновлення доступу','Надіслати код','Введіть код','Перевірити код','Новий пароль','Зберегти пароль та увійти','Увійти за кодом без зміни пароля','Назад','Демо-режим','Сервер авторизації ще не налаштовано. Реальні дані не вводьте.','Підключаємо авторизацію…','Не вдалося підключити сервер. Спробуйте пізніше.','Якщо обліковий запис існує, код буде надіслано на вказаний контакт.','Введіть код із повідомлення для підтвердження реєстрації.','Невірний або прострочений код. Спробуйте знову.','Не вдалося увійти. Перевірте дані або відновіть пароль.','Не вдалося виконати запит. Перевірте підключення або спробуйте пізніше.','Паролі не збігаються.','Введіть дійсний email або номер у форматі +380…','Пароль має містити щонайменше 8 символів.','Захищений обліковий запис','Поточні показники пасіки залишаються демонстраційними.','Підтвердіть контакт перед входом.','Запит виконується…','Не вдалося вийти. Спробуйте ще раз.','Демонстраційний вхід','Код підтвердження','Отримати новий код'],
ru:['Вход в BeeHappy','Ваш личный кабинет пасечника','Войти','Зарегистрироваться','Email','Номер телефона','Пароль','Повторите пароль','Ваше имя','Запомнить меня','Забыли пароль?','Восстановление доступа','Отправить код','Введите код','Проверить код','Новый пароль','Сохранить пароль и войти','Войти по коду без смены пароля','Назад','Демо-режим','Сервер авторизации ещё не настроен. Реальные данные не вводите.','Подключаем авторизацию…','Не удалось подключить сервер. Попробуйте позже.','Если аккаунт существует, код будет отправлен на указанный контакт.','Введите код из сообщения для подтверждения регистрации.','Неверный или просроченный код. Попробуйте снова.','Не удалось войти. Проверьте данные или восстановите пароль.','Не удалось выполнить запрос. Проверьте подключение или попробуйте позже.','Пароли не совпадают.','Введите действительный email или номер в формате +380…','Пароль должен содержать не менее 8 символов.','Подтверждённый аккаунт','Показатели пасеки пока остаются демонстрационными.','Подтвердите контакт перед входом.','Запрос выполняется…','Не удалось выйти. Попробуйте ещё раз.','Демо-вход','Код подтверждения','Получить новый код'],
en:['Sign in to BeeHappy','Your personal apiary dashboard','Sign in','Register','Email','Phone number','Password','Confirm password','Your name','Remember me','Forgot password?','Recover access','Send code','Enter code','Verify code','New password','Save password and sign in','Sign in with code without changing password','Back','Demo mode','Authentication is not configured yet. Do not enter real details.','Connecting authentication…','Could not connect. Try again later.','If the account exists, a code will be sent to the contact you entered.','Enter the code from your message to confirm registration.','Invalid or expired code. Try again.','Sign-in failed. Check your details or recover your password.','Request failed. Check your connection or try again later.','Passwords do not match.','Enter a valid email or international phone number, e.g. +380…','Password must contain at least 8 characters.','Verified account','Apiary readings are still demonstration data.','Confirm your contact before signing in.','Working…','Sign-out failed. Try again.','Demo sign-in','Verification code','Request a new code'],
pl:['Zaloguj się do BeeHappy','Twój osobisty panel pasieki','Zaloguj się','Zarejestruj się','Email','Numer telefonu','Hasło','Powtórz hasło','Twoje imię','Zapamiętaj mnie','Nie pamiętasz hasła?','Odzyskaj dostęp','Wyślij kod','Wpisz kod','Sprawdź kod','Nowe hasło','Zapisz hasło i zaloguj się','Zaloguj się kodem bez zmiany hasła','Wstecz','Tryb demo','Uwierzytelnianie nie jest skonfigurowane. Nie wpisuj prawdziwych danych.','Łączenie z serwerem…','Nie udało się połączyć. Spróbuj później.','Jeśli konto istnieje, kod zostanie wysłany na podany kontakt.','Wpisz kod z wiadomości, aby potwierdzić rejestrację.','Kod jest błędny lub wygasł. Spróbuj ponownie.','Logowanie nie powiodło się. Sprawdź dane lub odzyskaj hasło.','Żądanie nie powiodło się. Sprawdź połączenie.','Hasła nie są takie same.','Wpisz poprawny email lub numer z prefiksem +380…','Hasło musi mieć co najmniej 8 znaków.','Zweryfikowane konto','Odczyty pasieki są nadal demonstracyjne.','Potwierdź kontakt przed logowaniem.','Trwa żądanie…','Nie udało się wylogować. Spróbuj ponownie.','Logowanie demo','Kod weryfikacyjny','Poproś o nowy kod'],
de:['Bei BeeHappy anmelden','Dein persönlicher Imkereibereich','Anmelden','Registrieren','E-Mail','Telefonnummer','Passwort','Passwort bestätigen','Dein Name','Angemeldet bleiben','Passwort vergessen?','Zugang wiederherstellen','Code senden','Code eingeben','Code prüfen','Neues Passwort','Passwort speichern und anmelden','Mit Code anmelden, ohne Passwortänderung','Zurück','Demo-Modus','Die Anmeldung ist noch nicht eingerichtet. Keine echten Daten eingeben.','Anmeldung wird verbunden…','Verbindung fehlgeschlagen. Versuche es später.','Wenn das Konto existiert, wird ein Code an den angegebenen Kontakt gesendet.','Gib den Code aus der Nachricht ein, um die Registrierung zu bestätigen.','Ungültiger oder abgelaufener Code. Versuche es erneut.','Anmeldung fehlgeschlagen. Prüfe deine Daten oder stelle den Zugang wieder her.','Anfrage fehlgeschlagen. Prüfe die Verbindung.','Passwörter stimmen nicht überein.','Gib eine gültige E-Mail oder internationale Nummer ein, z. B. +380…','Das Passwort muss mindestens 8 Zeichen enthalten.','Bestätigtes Konto','Imkereidaten sind weiterhin Demodaten.','Bestätige deinen Kontakt vor der Anmeldung.','Anfrage läuft…','Abmeldung fehlgeschlagen. Versuche es erneut.','Demo-Anmeldung','Bestätigungscode','Neuen Code anfordern']
};
const ga=i=>(gatewayLabels[pref.lang]||gatewayLabels.uk)[i];
let authClient=null,gatewayState='unconfigured',gatewayMode='login',gatewayChannel='email',gatewayContact='',gatewayName='',gatewayRemember=true,gatewayBusy=false,gatewayError='',gatewayNotice='',gatewayPurpose='',gatewayEpoch=0,gatewaySigningOut=false;
let accountMode=null,verifiedAccount=null;
const authSettings=()=>window.BEEHAPPY_CONFIG||{};
function authConfig(){
 try{
  const raw=String(authSettings().authUrl||'').trim(),key=String(authSettings().authPublishableKey||'').trim(),url=new URL(raw);
  if(url.protocol!=='https:'||!url.hostname.endsWith('.supabase.co')||url.pathname!=='/'||url.search||url.hash||url.username||url.password||!/^sb_publishable_[A-Za-z0-9_-]{10,}$/.test(key))return null;
  return {url:url.origin,key};
 }catch{return null}
}
function choiceKey(){return 'beehappy-auth-remember-v1:'+suffix}
function authRemembered(){return load(choiceKey(),true)===true}
function demoChoiceKey(){return 'beehappy-use-demo-v1:'+suffix}
function sessionStore(){
 return authRemembered()?localStorage:sessionStorage;
}
const gatewayStorage={
 getItem(key){try{return sessionStore().getItem(key)}catch{return null}},
 setItem(key,value){sessionStore().setItem(key,value)},
 removeItem(key){for(const s of [localStorage,sessionStorage])try{s.removeItem(key)}catch{}}
};
function setAuthRemember(value){gatewayRemember=!!value;L.setItem(choiceKey(),JSON.stringify(gatewayRemember))}
function renderGateway(){
 if(!$('account-auth')||$('account-auth').hidden)return;
 const ready=gatewayState==='ready', disabled=!ready||gatewayBusy?' disabled':'';
 const tab=gatewayMode==='login'||gatewayMode==='register';
 const fields=tab||gatewayMode==='forgot';
 const register=gatewayMode==='register';
 const contactField='<label for="gateway-contact">'+esc(ga(gatewayChannel==='email'?4:5))+'</label><input id="gateway-contact" type="'+(gatewayChannel==='email'?'email':'tel')+'" autocomplete="'+(gatewayChannel==='email'?'email':'tel')+'" maxlength="254" placeholder="'+(gatewayChannel==='email'?'name@example.com':'+380…')+'" value="'+esc(gatewayContact)+'" required'+disabled+'>';
 const pwd=(id,label,autocomplete)=>'<label for="'+id+'">'+esc(ga(label))+'</label><input id="'+id+'" type="password" required minlength="8" maxlength="128" autocomplete="'+autocomplete+'"'+disabled+'>';
 const remember='<label class="remember-row"><input type="checkbox" id="gateway-remember" '+(gatewayRemember?'checked':'')+disabled+'><span>'+esc(ga(9))+'</span></label>';
 const modeTitle=gatewayMode==='forgot'?11:gatewayMode==='code'?13:gatewayMode==='reset'?15:0;
 $('gateway-card').innerHTML='<h1>'+esc(ga(modeTitle))+'</h1><p>'+esc(gatewayMode==='code'||gatewayMode==='reset'?ga(37):ga(1))+'</p>'+
 (tab?'<div class="auth-tabs"><button type="button" data-gateway-mode="login" class="auth-tab" aria-pressed="'+(gatewayMode==='login')+'">'+esc(ga(2))+'</button><button type="button" data-gateway-mode="register" class="auth-tab" aria-pressed="'+register+'">'+esc(ga(3))+'</button></div>':'')+
 (!ready?'<div class="gateway-notice" role="status">'+esc(ga(gatewayState==='loading'?21:gatewayState==='failed'?22:20))+'</div>':'')+
 '<form id="gateway-form">'+
 (fields?'<div class="gateway-channels"><button type="button" class="auth-tab" data-gateway-channel="email" aria-pressed="'+(gatewayChannel==='email')+'">'+esc(ga(4))+'</button><button type="button" class="auth-tab" data-gateway-channel="phone" aria-pressed="'+(gatewayChannel==='phone')+'">'+esc(ga(5))+'</button></div>'+ (register?'<label for="gateway-name">'+esc(ga(8))+'</label><input id="gateway-name" autocomplete="name" maxlength="60" minlength="2" required value="'+esc(gatewayName)+'"'+disabled+'>':'')+contactField:'')+
 (tab?pwd('gateway-password',6,register?'new-password':'current-password')+(register?pwd('gateway-confirm',7,'new-password'):'')+remember:gatewayMode==='forgot'?remember:gatewayMode==='code'?'<p class="tiny">'+esc(gatewayNotice)+'</p><label for="gateway-code">'+esc(ga(37))+'</label><input id="gateway-code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,8}" maxlength="8" required'+disabled+'>':gatewayMode==='reset'?pwd('gateway-password',15,'new-password')+pwd('gateway-confirm',7,'new-password'):'')+
 '<p id="gateway-error" class="error" role="alert">'+esc(gatewayError)+'</p>'+
 '<button type="submit" class="primary"'+disabled+'>'+esc(ga(gatewayBusy?34:gatewayMode==='login'?2:register?3:gatewayMode==='forgot'?12:gatewayMode==='code'?14:16))+'</button></form>'+
 (gatewayMode==='login'?'<button type="button" class="gateway-link" data-gateway-mode="forgot">'+esc(ga(10))+'</button>':gatewayMode==='reset'?'<button type="button" class="gateway-link" data-gateway-skip'+disabled+'>'+esc(ga(17))+'</button><button type="button" class="gateway-link" data-gateway-cancel>'+esc(ga(18))+'</button>':gatewayMode==='code'?'<button type="button" class="gateway-link" data-gateway-resend'+disabled+'>'+esc(ga(38))+'</button><button type="button" class="gateway-link" data-gateway-mode="'+(gatewayPurpose==='signup'?'register':'forgot')+'">'+esc(ga(18))+'</button>':!tab?'<button type="button" class="gateway-link" data-gateway-mode="login">'+esc(ga(18))+'</button>':'')+
 '<div class="auth-settings"><button type="button" class="secondary" data-gateway-demo'+(gatewayBusy||gatewayMode==='reset'||gatewayState==='loading'?' disabled':'')+'>'+esc(ga(19))+'</button><select id="gateway-lang" aria-label="Language">'+langOpts()+'</select></div>';
 $('gateway-admin').hidden=gatewayMode==='reset';$('gateway-admin').innerHTML=adminEntryHTML(gatewayBusy||gatewayState==='loading');
 $('gateway-form').addEventListener('submit',submitGateway);
 const rememberInput=$('gateway-remember');if(rememberInput)rememberInput.onchange=()=>{gatewayRemember=rememberInput.checked};
 const input=$('gateway-contact');if(input)input.oninput=()=>gatewayContact=input.value;
 const name=$('gateway-name');if(name)name.oninput=()=>gatewayName=name.value;
 $('gateway-lang').onchange=e=>{pref.lang=e.target.value;apply();renderGateway()};
}
function showAccountGateway(){
 gatewayEpoch++;gatewayBusy=false;gatewayError='';gatewayNotice='';gatewayPurpose='';gatewayMode='login';gatewayChannel='email';gatewayContact='';gatewayName='';gatewayRemember=authRemembered();
 accountMode=null;verifiedAccount=null;auth();
 $('auth').hidden=true;$('account-auth').hidden=false;renderGateway();
}
function chooseDemo(){
 if(gatewayBusy||gatewayMode==='reset'||gatewayState==='loading')return;
 try{L.setItem(demoChoiceKey(),'true')}catch{}
 $('account-auth').hidden=true;accountMode='demo';
 const record=savedProfile();
 if(record&&load(rememberKey,false)===true)openProfile(record);
 else auth();
}
function setGatewayMode(mode){
 if(gatewayBusy||gatewayMode==='reset')return;
 gatewayEpoch++;gatewayMode=mode;gatewayError='';gatewayNotice='';renderGateway();
}
function contactValue(){
 const value=gatewayContact.trim();
 if(gatewayChannel==='email')return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&value.length<=254?{email:value.toLowerCase()}:null;
 const phone=value.replace(/[\s()-]/g,'');
 return /^\+[1-9]\d{7,14}$/.test(phone)?{phone}:null;
}
function contactConfirmed(user){return !!(user?.email_confirmed_at||user?.phone_confirmed_at)}
function verifiedProfile(user){
 const name=String(user?.user_metadata?.name||user?.email||user?.phone||'BeeHappy').slice(0,60);
 return {name};
}
async function verifyCurrentUser(){
 const result=await authClient.auth.getUser();
 if(result.error||!result.data?.user||!contactConfirmed(result.data.user))return null;
 return result.data.user;
}
function enterVerified(user){
 verifiedAccount=user;accountMode='real';gatewayEpoch++;gatewayBusy=false;gatewayContact='';gatewayName='';
 $('account-auth').hidden=true;
 try{L.removeItem(demoChoiceKey())}catch{}
 openProfile(verifiedProfile(user),'real');
}
function gatewayMessage(index){
 gatewayError=ga(index);const el=$('gateway-error');if(el)el.textContent=gatewayError;
}
async function submitGateway(e){
 e.preventDefault();if(gatewayBusy||gatewayState!=='ready'||!authClient)return;
 const mode=gatewayMode,contact=contactValue(),pass=$('gateway-password')?.value||'',confirm=$('gateway-confirm')?.value||'',code=$('gateway-code')?.value||'',name=gatewayName.trim();
 gatewayError='';const error=$('gateway-error');if(error)error.textContent='';
 if(mode!=='reset'&&!contact){gatewayMessage(29);return}
 if(['register','reset'].includes(mode)){
  if(pass.length<8||pass.length>128){gatewayMessage(30);return}
  if(pass!==confirm){gatewayMessage(28);return}
  if(mode==='register'&&(name.length<2||name.length>60)){gatewayMessage(27);return}
 }
 if(mode==='code'&&!/^\d{6,8}$/.test(code)){gatewayMessage(25);return}
 const epoch=gatewayEpoch;gatewayBusy=true;renderGateway();
 try{
  if(['login','register','forgot'].includes(mode))setAuthRemember(gatewayRemember);
  if(mode==='login'){
   const {error}=await authClient.auth.signInWithPassword({...contact,password:pass});
   if(error){gatewayMessage(26);return}
   const user=await verifyCurrentUser();
   if(!user){await authClient.auth.signOut({scope:'local'});gatewayMessage(33);return}
   if(epoch===gatewayEpoch)enterVerified(user);
  }else if(mode==='register'){
   const result=await authClient.auth.signUp({...contact,password:pass,options:{data:{name},...(contact.phone?{channel:'sms'}:{})}});
   if(result.error){gatewayMessage(27);return}
   // Confirmation is required; an auto-confirmed registration is a project configuration error.
   if(result.data?.session){await authClient.auth.signOut({scope:'local'});gatewayMessage(33);return}
   gatewayPurpose='signup';gatewayNotice=ga(24);gatewayMode='code';
  }else if(mode==='forgot'){
   const result=await authClient.auth.signInWithOtp({...contact,options:{shouldCreateUser:false,...(contact.phone?{channel:'sms'}:{})}});
   // Do not reveal whether an account exists. Network/rate errors are shown generically.
   if(result.error && (result.error.status===429||Number(result.error.status)>=500)){gatewayMessage(27);return}
   gatewayPurpose='recovery';gatewayNotice=ga(23);gatewayMode='code';
  }else if(mode==='code'){
   const {error}=await authClient.auth.verifyOtp({...contact,token:code,type:contact.phone?'sms':'email'});
   if(error){gatewayMessage(25);return}
   const user=await verifyCurrentUser();
   if(!user){await authClient.auth.signOut({scope:'local'});gatewayMessage(25);return}
   if(gatewayPurpose==='recovery'){verifiedAccount=user;gatewayMode='reset'}
   else if(epoch===gatewayEpoch)enterVerified(user);
  }else if(mode==='reset'){
   const user=await verifyCurrentUser();
   if(!user){gatewayMode='login';gatewayMessage(26);return}
   const {error}=await authClient.auth.updateUser({password:pass});
   if(error){gatewayMessage(27);return}
   if(epoch===gatewayEpoch)enterVerified(user);
  }
 }catch{if(epoch===gatewayEpoch)gatewayMessage(27)}
 finally{if(epoch===gatewayEpoch){gatewayBusy=false;renderGateway()}}
}
async function resendGateway(){
 if(gatewayBusy||gatewayMode!=='code'||!authClient)return;
 const contact=contactValue();if(!contact)return;
 const epoch=gatewayEpoch;gatewayBusy=true;gatewayError='';renderGateway();
 try{
  let result;
  if(gatewayPurpose==='signup')result=await authClient.auth.resend({...contact,type:contact.phone?'sms':'signup'});
  else result=await authClient.auth.signInWithOtp({...contact,options:{shouldCreateUser:false,...(contact.phone?{channel:'sms'}:{})}});
  if(result.error&&(gatewayPurpose==='signup'||result.error.status===429||Number(result.error.status)>=500))gatewayMessage(27);
  else gatewayNotice=ga(gatewayPurpose==='signup'?24:23);
 }catch{gatewayMessage(27)}
 finally{if(epoch===gatewayEpoch){gatewayBusy=false;renderGateway()}}
}
async function skipGatewayReset(){
 if(gatewayMode!=='reset'||gatewayBusy||!authClient)return;
 gatewayBusy=true;renderGateway();
 try{const user=await verifyCurrentUser();if(user)enterVerified(user);else gatewayMessage(26)}catch{gatewayMessage(27)}
 finally{gatewayBusy=false;renderGateway()}
}
async function realSignOut(){
 if(gatewaySigningOut)return;
 gatewaySigningOut=true;
 try{
  const result=await authClient.auth.signOut({scope:'local'});
  if(result.error){if(unlocked)toast(ga(35));else gatewayMessage(35);return}
  showAccountGateway();
 }catch{if(unlocked)toast(ga(35));else gatewayMessage(35)}
 finally{gatewaySigningOut=false}
}
function gatewayClick(e){
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('adminOpen'in d)openStandaloneAdmin();
 else if(d.gatewayMode)setGatewayMode(d.gatewayMode);
 else if(d.gatewayChannel&&!gatewayBusy){gatewayChannel=d.gatewayChannel;gatewayContact='';gatewayError='';renderGateway()}
 else if('gatewayDemo'in d)chooseDemo();
 else if('gatewayResend'in d)resendGateway();
 else if('gatewaySkip'in d)skipGatewayReset();
 else if('gatewayCancel'in d)realSignOut();
}
function loadAuthSdk(){
 if(window.supabase?.createClient)return Promise.resolve(window.supabase);
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';script.async=true;
  const timer=setTimeout(()=>{script.remove();reject(new Error('SDK timeout'))},12000);
  script.onload=()=>{clearTimeout(timer);window.supabase?.createClient?resolve(window.supabase):reject(new Error('SDK unavailable'))};
  script.onerror=()=>{clearTimeout(timer);reject(new Error('SDK unavailable'))};
  document.head.appendChild(script);
 });
}
async function initAccountGateway(){
 $('account-auth').addEventListener('click',gatewayClick);
 $('demo-back').onclick=showAccountGateway;
 gatewayRemember=authRemembered();
 const cfg=authConfig();
 if(!cfg){
  gatewayState='unconfigured';
  if(load(demoChoiceKey(),false)&&savedProfile()&&load(rememberKey,false)===true){openProfile(savedProfile());return}
  showAccountGateway();return;
 }
 gatewayState='loading';showAccountGateway();
 try{
  const sdk=await loadAuthSdk();
  authClient=sdk.createClient(cfg.url,cfg.key,{auth:{storage:gatewayStorage,storageKey:'beehappy-session-v1:'+suffix,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
  authClient.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'&&accountMode==='real'&&!gatewaySigningOut)showAccountGateway()});
  const {data,error}=await authClient.auth.getSession();
  if(!error&&data?.session && !$('account-auth').hidden){
   const user=await verifyCurrentUser();
   gatewayState='ready';
   if(user){enterVerified(user);return}
   await authClient.auth.signOut({scope:'local'});
  }
  gatewayState='ready';
  renderGateway();
 }catch{gatewayState='failed';renderGateway()}
}
