'use strict';
const $=id=>document.getElementById(id), L=localStorage;
const langs={uk:'Українська',en:'English',pl:'Polski',de:'Deutsch',ru:'Русский'};
const words={
uk:['Огляд','Вулики','Графіки','AI-помічник','Профіль','Сповіщення','Звіти','Журнал','Карта','Діагностика','Демонстраційні дані','Ваша пасіка','Поточна вага','Приріст сьогодні','Пристрої','Найкращий результат','Вага','Приріст','Температура','Вологість','Батарея','GSM','Вулик','Усі вулики','Показник','Період','Детальніше','Назад','Сьогодні','Учора','7 днів','Налаштування','Мова','Тема','Темна','Світла','Розмір тексту','Звичайний','Великий','Початковий екран','Одиниці ваги','Поріг батареї','Поріг температури','Сповіщення про батарею','Сповіщення про температуру','Тихі години','','','Зберегти','Експорт CSV','Друк / PDF','Дані не підключені','Історія вимірювань','Відкрийте графік','Локальний демо-помічник','Запитайте про вагу або приріст','Надіслати','Привіт! Запитайте про вагу, приріст або найпродуктивніший вулик.','','','','','','','','','','','','','Демо','Немає даних за цей період.','Ваші пристрої','Тестовий набір · не поточні вимірювання','Тестові координати не задані.','Немає сповіщень за заданими порогами.','Дані та налаштування збережені на цьому пристрої.','','Дані датчиків','Джерело','Стан підключення','API не підключено','Зміна ваги не дорівнює кількості зібраного меду.','Обліковий запис','Звук','Вібрація','Стандартна модель','Усі пристрої','Канали ваги','Локальна історія','Натисніть або наведіть на графік','Звіти за тестовими даними','Показувати приріст на головній'],
en:['Overview','Hives','Charts','AI assistant','Profile','Alerts','Reports','Journal','Map','Diagnostics','Demo data','Your apiary','Current weight','Gain today','Devices','Best result','Weight','Gain','Temperature','Humidity','Battery','GSM','Hive','All hives','Metric','Period','Details','Back','Today','Yesterday','7 days','Settings','Language','Theme','Dark','Light','Text size','Normal','Large','Start screen','Weight units','Battery threshold','Temperature threshold','Battery alerts','Temperature alerts','Quiet hours','','','Save','Export CSV','Print / PDF','Data not connected','Measurement history','Open chart','Local demo assistant','Ask about weight or gain','Send','Hello! Ask me about weight, gain or the most productive hive.','','','','','','','','','','','','','Demo','No data for this period.','Your devices','Test dataset · not live readings','No test coordinates supplied.','No alerts match your thresholds.','Data and settings are saved on this device.','','Sensor readings','Source','Connection status','API not connected','Weight change does not equal the amount of honey harvested.','Account','Sound','Vibration','Standard model','All devices','Weight channels','Local history','Tap or hover on chart','Reports from test data','Show gain on home'],
ru:['Обзор','Ульи','Графики','AI-помощник','Профиль','Уведомления','Отчёты','Журнал','Карта','Диагностика','Демонстрационные данные','Ваша пасека','Текущий вес','Прирост сегодня','Устройства','Лучший результат','Вес','Прирост','Температура','Влажность','Батарея','GSM','Улей','Все ульи','Показатель','Период','Подробнее','Назад','Сегодня','Вчера','7 дней','Настройки','Язык','Тема','Тёмная','Светлая','Размер текста','Обычный','Крупный','Начальный экран','Единицы веса','Порог батареи','Порог температуры','Уведомления о батарее','Уведомления о температуре','Тихие часы','','','Сохранить','Экспорт CSV','Печать / PDF','Данные не подключены','История измерений','Открыть график','Локальный демо-помощник','Спросите о весе или приросте','Отправить','Привет! Спросите о весе, приросте или самом продуктивном улье.','','','','','','','','','','','','','Демо','Нет данных за этот период.','Ваши устройства','Тестовый набор · не текущие измерения','Тестовые координаты не заданы.','Нет уведомлений по установленным порогам.','Данные и настройки сохранены на этом устройстве.','','Данные датчиков','Источник','Состояние подключения','API не подключён','Изменение веса не равно количеству собранного мёда.','Учётная запись','Звук','Вибрация','Стандартная модель','Все устройства','Каналы веса','Локальная история','Нажмите или наведите на график','Отчёты на тестовых данных','Показывать прирост на главной'],
pl:['Przegląd','Ule','Wykresy','Asystent AI','Profil','Powiadomienia','Raporty','Dziennik','Mapa','Diagnostyka','Dane demonstracyjne','Twoja pasieka','Aktualna masa','Przyrost dzisiaj','Urządzenia','Najlepszy wynik','Masa','Przyrost','Temperatura','Wilgotność','Bateria','GSM','Ul','Wszystkie ule','Wskaźnik','Okres','Szczegóły','Wstecz','Dzisiaj','Wczoraj','7 dni','Ustawienia','Język','Motyw','Ciemny','Jasny','Rozmiar tekstu','Normalny','Duży','Ekran startowy','Jednostki masy','Próg baterii','Próg temperatury','Alerty baterii','Alerty temperatury','Ciche godziny','','','Zapisz','Eksport CSV','Druk / PDF','Brak połączenia danych','Historia pomiarów','Otwórz wykres','Lokalny asystent demo','Zapytaj o masę lub przyrost','Wyślij','Witaj! Zapytaj o masę, przyrost lub najlepszy ul.','','','','','','','','','','','','','Demo','Brak danych dla tego okresu.','Twoje urządzenia','Dane testowe · nie bieżące','Brak współrzędnych testowych.','Brak alertów dla ustawionych progów.','Dane i ustawienia zapisano na urządzeniu.','','Odczyty czujników','Źródło','Stan połączenia','API niepodłączone','Zmiana masy nie oznacza ilości zebranego miodu.','Konto','Dźwięk','Wibracje','Model standardowy','Wszystkie urządzenia','Kanały wagi','Historia lokalna','Dotknij lub najedź na wykres','Raporty z danych testowych','Pokaż przyrost na stronie głównej'],
de:['Übersicht','Bienenstöcke','Diagramme','KI-Assistent','Profil','Meldungen','Berichte','Journal','Karte','Diagnose','Demodaten','Dein Bienenstand','Aktuelles Gewicht','Zunahme heute','Geräte','Bestes Ergebnis','Gewicht','Zunahme','Temperatur','Luftfeuchtigkeit','Akku','GSM','Bienenstock','Alle Bienenstöcke','Messwert','Zeitraum','Details','Zurück','Heute','Gestern','7 Tage','Einstellungen','Sprache','Design','Dunkel','Hell','Textgröße','Normal','Groß','Startseite','Gewichtseinheit','Akkugrenze','Temperaturgrenze','Akkuwarnungen','Temperaturwarnungen','Ruhezeit','','','Speichern','CSV exportieren','Drucken / PDF','Daten nicht verbunden','Messverlauf','Diagramm öffnen','Lokaler Demo-Assistent','Frage nach Gewicht oder Zunahme','Senden','Hallo! Frage nach Gewicht, Zunahme oder dem besten Bienenstock.','','','','','','','','','','','','','Demo','Keine Daten für diesen Zeitraum.','Deine Geräte','Testdaten · keine Live-Messungen','Keine Testkoordinaten vorhanden.','Keine Meldungen für diese Grenzwerte.','Daten und Einstellungen sind auf diesem Gerät gespeichert.','','Sensordaten','Quelle','Verbindungsstatus','API nicht verbunden','Gewichtsänderung entspricht nicht der Honigernte.','Konto','Ton','Vibration','Standardmodell','Alle Geräte','Gewichtskanäle','Lokaler Verlauf','Diagramm antippen oder Maus darüber bewegen','Berichte aus Testdaten','Zunahme auf Startseite anzeigen']
};
function load(key,def){try{return JSON.parse(L.getItem(key))??def}catch{return def}}
const defaults={lang:'uk',theme:'dark',size:'normal',start:'overview',unit:'kg',battery:30,temp:35,batteryAlert:true,tempAlert:true,quiet:'22:00',sound:true,vibration:false,showGain:true};
let pref={...defaults,...load('beehappy-mini-pref-v1',{})},page=pref.start, metric='weight',hive='all',range='7d',chosen=0,chat=[],pending=null,unlocked=false;
const API_BASE=String(window.BEEHAPPY_CONFIG?.apiBase||'').replace(/\/$/,'');
const apiURL=path=>API_BASE+path;
let aiStatus=API_BASE?'checking':'offline',aiBusy=false,aiDraft='',aiEpoch=0,aiError='',aiLastQuestion='';
const devices=[
{id:1,model:'BH-01',weight:42.4,gain:2.4,last:[1.2,1.5,.9,1.8,2,2.1,2.4],temperature:25.2,humidity:48.3,battery:69,gsm:94},
{id:2,model:'BH-04',weight:38.5,gain:1.5,last:[.8,1.1,.6,1.2,1.3,1.4,1.5],temperature:24.1,humidity:52.4,battery:45,gsm:81},
{id:3,model:'BH-01',weight:47.7,gain:2.7,last:[1.4,1.8,1.2,2.1,2.3,2.5,2.7],temperature:26.4,humidity:46.8,battery:82,gsm:91}
];
const navs=[['overview',0,'⌂'],['devices',1,'▣'],['charts',2,'▥'],['assistant',3,'✧'],['alerts',5,'♧'],['reports',6,'▤'],['journal',7,'≡'],['map',8,'⌖'],['diagnostics',9,'◉'],['profile',4,'⚙']];
const icoPaths={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',devices:'<path d="m12 2 5 3v6l-5 3-5-3V5zM6 11l5 3v6l-5 3-5-3v-6zM18 11l5 3v6l-5 3-5-3v-6z"/>',chart:'<path d="M3 20V11m5 9V7m5 13v-5m5 5V5M2 7l6-4 5 4 8-5"/>',ai:'<path d="M12 2 14.5 9.5 22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5zM20 2v5m-2.5-2.5h5"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',temperature:'<path d="M9 15V5a3 3 0 0 1 6 0v10a5 5 0 1 1-6 0zM12 9v9"/><circle cx="12" cy="18" r="1.5"/>',humidity:'<path d="M12 3c-3 4-7 8-7 12a7 7 0 0 0 14 0c0-4-4-8-7-12zM8 15a4 4 0 0 0 4 4"/>',battery:'<rect x="2" y="6" width="18" height="12" rx="3"/><path d="M22 10v4m-13-4-2 3h5l-2 3"/>',gsm:'<path d="M4 20v-3m5 3v-7m5 7V9m5 11V4"/>',hive:'<path d="m12 2 9 5v10l-9 5-9-5V7z"/>',chevron:'<path d="m9 18 6-6-6-6"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M8 10V6a4 4 0 1 1 8 0v4m-4 5v3"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2m10-10 2-2"/>',moon:'<path d="M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15z"/>',trend:'<path d="m3 17 6-6 4 4 8-8m-6 0h6v6"/>',orbit:'<circle cx="12" cy="12" r="2.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'};
icoPaths.logout='<path d="M10 17l5-5-5-5m5 5H3m10-8h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/>';
const icon=(k,cls='')=>'<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(icoPaths[k]||icoPaths.ai)+'</svg>';
const homeLabels={uk:['Головна','Пристрої','Аналітика','AI','Профіль','Загальна вага','за останню добу','Мої пристрої','Усі пристрої','Середнє','Ваша пасіка. Розумні рішення.','Демонстраційний AI-аналіз','Рівень GSM','Акумулятори'],en:['Home','Devices','Analytics','AI','Profile','Total weight','last 24 hours','My devices','All devices','Average','Your apiary. Smart decisions.','Demo AI analysis','GSM level','Batteries'],ru:['Главная','Устройства','Аналитика','AI','Профиль','Общий вес','за последние сутки','Мои устройства','Все устройства','Среднее','Ваша пасека. Умные решения.','Демонстрационный AI-анализ','Уровень GSM','Аккумуляторы'],pl:['Główna','Urządzenia','Analiza','AI','Profil','Łączna masa','ostatnie 24 godziny','Moje urządzenia','Wszystkie urządzenia','Średnia','Twoja pasieka. Mądre decyzje.','Analiza AI demo','Poziom GSM','Akumulatory'],de:['Start','Geräte','Analyse','KI','Profil','Gesamtgewicht','letzte 24 Stunden','Meine Geräte','Alle Geräte','Durchschnitt','Dein Bienenstand. Smarte Entscheidungen.','Demo-KI-Analyse','GSM-Pegel','Akkus']};
const ht=i=>(homeLabels[pref.lang]||homeLabels.uk)[i];
const aiLabels={
uk:['Запитайте про будь-що','Пасіка, техніка, навчання, програмування або інша тема.','AI через n8n','Підключення не налаштовано. Поки доступний лише демо-аналіз показників.','Підключення налаштоване','Перевірка підключення…','Відповідає…','Новий чат','Копіювати','Повторити','Модель не відповіла. Перевірте n8n або спробуйте пізніше.','Ліміт безкоштовної моделі. Спробуйте пізніше.','Як підготувати вулики до зими?','Як працює датчик температури?','Допоможи написати код','Локальна демо-відповідь','Помічник може помилятися. Дані пасіки демонстраційні.','Повідомлення скопійовано','Запит до AI ще не підключений.','Вхід не підтверджено. Оновіть сторінку.'],
ru:['Спросите о чём угодно','Пасека, техника, обучение, программирование или любая другая тема.','AI через n8n','Подключение не настроено. Пока доступен только демо-анализ показателей.','Подключение настроено','Проверяем подключение…','Отвечает…','Новый чат','Копировать','Повторить','Модель не ответила. Проверьте n8n или попробуйте позже.','Лимит бесплатной модели. Попробуйте позже.','Как подготовить ульи к зиме?','Как работает датчик температуры?','Помоги написать код','Локальный демо-ответ','Помощник может ошибаться. Данные пасеки демонстрационные.','Сообщение скопировано','AI ещё не подключён.','Вход не подтверждён. Обновите страницу.'],
en:['Ask anything','Beekeeping, electronics, learning, coding or another topic.','AI via n8n','Not configured. Only demo telemetry analysis is currently available.','Connection configured','Checking connection…','Thinking…','New chat','Copy','Retry','The model did not respond. Check n8n or try again later.','Free model rate limit. Try later.','How do I prepare hives for winter?','How does a temperature sensor work?','Help me write code','Local demo reply','AI can make mistakes. Apiary data is demonstrative.','Message copied','AI is not yet connected.','Sign-in not confirmed. Reload the page.'],
pl:['Zapytaj o wszystko','Pszczelarstwo, elektronika, nauka, programowanie lub inny temat.','AI przez n8n','Brak konfiguracji. Dostępna jest tylko analiza demo.','Połączenie skonfigurowane','Sprawdzanie połączenia…','Odpowiadanie…','Nowy czat','Kopiuj','Ponów','Model nie odpowiedział. Sprawdź n8n lub spróbuj później.','Limit modelu darmowego. Spróbuj później.','Jak przygotować ule do zimy?','Jak działa czujnik temperatury?','Pomóż napisać kod','Lokalna odpowiedź demo','AI może się mylić. Dane pasieki są demonstracyjne.','Skopiowano wiadomość','AI nie jest jeszcze połączone.','Logowanie niepotwierdzone. Odśwież stronę.'],
de:['Frag alles','Imkerei, Technik, Lernen, Programmieren oder ein anderes Thema.','KI über n8n','Nicht konfiguriert. Nur Demo-Messdaten verfügbar.','Verbindung konfiguriert','Verbindung wird geprüft…','Antwort wird erstellt…','Neuer Chat','Kopieren','Erneut versuchen','Das Modell antwortet nicht. Prüfe n8n oder versuche es später.','Limit des kostenlosen Modells. Versuche es später.','Wie bereite ich Bienenstöcke auf den Winter vor?','Wie funktioniert ein Temperatursensor?','Hilf mir beim Programmieren','Lokale Demo-Antwort','KI kann Fehler machen. Bienenstandsdaten sind Demodaten.','Nachricht kopiert','KI noch nicht verbunden.','Anmeldung nicht bestätigt. Lade die Seite neu.']
};
const at=i=>(aiLabels[pref.lang]||aiLabels.uk)[i];
const keys=['weight','gain','temperature','humidity','battery','gsm'];
const t=i=>(words[pref.lang]||words.uk)[i]||words.uk[i]||'';
const total=(a,k)=>a.reduce((s,x)=>s+x[k],0);
const format=(n,d=1)=>Number(n).toLocaleString(pref.lang,{maximumFractionDigits:d,minimumFractionDigits:d});
const mass=n=>format(n*(pref.unit==='lb'?2.2046226218:1))+' '+(pref.unit==='lb'?'lb':(pref.lang==='uk'||pref.lang==='ru'?'кг':'kg'));
const unit=k=>k==='weight'||k==='gain'?pref.unit==='lb'?'lb':'kg':k==='temperature'?'°C':'%';
const num=(n,k)=>k==='weight'||k==='gain'?mass(n):format(n,k==='battery'||k==='gsm'?0:1)+' '+unit(k);
const name=d=>t(22)+' '+d.id;
const metricName=k=>t(16+keys.indexOf(k));
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opt=(v,s,sel)=>'<option value="'+esc(v)+'"'+(v===sel?' selected':'')+'>'+esc(s)+'</option>';
const langOpts=()=>Object.entries(langs).map(([k,v])=>opt(k,v,pref.lang)).join('');
function apply(){document.documentElement.dataset.theme=pref.theme;document.documentElement.lang=pref.lang;document.documentElement.style.setProperty('--base',pref.size==='large'?'18px':'16px');$('theme').innerHTML=icon(pref.theme==='dark'?'sun':'moon');$('bell').innerHTML=icon('bell');$('logout').innerHTML=icon('logout');$('theme').title=t(33);$('bell').title=t(5);$('logout').title=ac(8);$('logout').setAttribute('aria-label',ac(8));try{L.setItem('beehappy-mini-pref-v1',JSON.stringify(pref))}catch{}}
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('toast').hidden=true,2400)}
const accountLabels={"uk": ["Вітаємо в BeeHappy", "Ваш особистий кабінет пасічника", "Увійти", "Зареєструватися", "Ваше ім’я", "Запам’ятати мене", "Створити профіль", "Продовжити", "Вийти", "Демонстраційний профіль · лише на цьому пристрої. Реальний кабінет BeeHappy ще не підключено.", "Профілю ще немає. Спершу зареєструйтеся.", "Профіль уже створено. Перейдіть на вкладку входу.", "Введіть ім’я (2–60 символів).", "Локальний профіль", "Профіль Telegram · демо", "Не вдалося зберегти профіль на пристрої.", "Профіль збережено", "Автовхід увімкнено", "Автовхід вимкнено"], "ru": ["Добро пожаловать в BeeHappy", "Ваш личный кабинет пасечника", "Войти", "Зарегистрироваться", "Ваше имя", "Запомнить меня", "Создать профиль", "Продолжить", "Выйти", "Демонстрационный профиль · только на этом устройстве. Реальный кабинет BeeHappy ещё не подключён.", "Профиля ещё нет. Сначала зарегистрируйтесь.", "Профиль уже создан. Перейдите на вкладку входа.", "Введите имя (2–60 символов).", "Локальный профиль", "Профиль Telegram · демо", "Не удалось сохранить профиль на устройстве.", "Профиль сохранён", "Автовход включён", "Автовход выключен"], "en": ["Welcome to BeeHappy", "Your personal apiary dashboard", "Sign in", "Register", "Your name", "Remember me", "Create profile", "Continue", "Sign out", "Demo profile · this device only. The real BeeHappy account service is not connected yet.", "No profile yet. Register first.", "A profile already exists. Switch to sign in.", "Enter a name (2–60 characters).", "Local profile", "Telegram profile · demo", "Could not save your profile on this device.", "Profile saved", "Automatic sign-in on", "Automatic sign-in off"], "pl": ["Witaj w BeeHappy", "Twój osobisty panel pasieki", "Zaloguj się", "Zarejestruj się", "Twoje imię", "Zapamiętaj mnie", "Utwórz profil", "Kontynuuj", "Wyloguj się", "Profil demonstracyjny · tylko na tym urządzeniu. Prawdziwe konto BeeHappy nie jest jeszcze połączone.", "Nie masz profilu. Najpierw się zarejestruj.", "Profil już istnieje. Przejdź do logowania.", "Wpisz imię (2–60 znaków).", "Profil lokalny", "Profil Telegram · demo", "Nie udało się zapisać profilu na urządzeniu.", "Profil zapisany", "Automatyczne logowanie włączone", "Automatyczne logowanie wyłączone"], "de": ["Willkommen bei BeeHappy", "Dein persönlicher Imkereibereich", "Anmelden", "Registrieren", "Dein Name", "Angemeldet bleiben", "Profil erstellen", "Weiter", "Abmelden", "Demoprofil · nur auf diesem Gerät. Das echte BeeHappy-Konto ist noch nicht verbunden.", "Noch kein Profil. Registriere dich zuerst.", "Ein Profil existiert bereits. Wechsle zur Anmeldung.", "Gib einen Namen ein (2–60 Zeichen).", "Lokales Profil", "Telegram-Profil · Demo", "Das Profil konnte nicht gespeichert werden.", "Profil gespeichert", "Automatische Anmeldung an", "Automatische Anmeldung aus"]};
const ac=i=>(accountLabels[pref.lang]||accountLabels.uk)[i];
// The Telegram identity here is only a UI hint for a DEMO profile. Never use
// initDataUnsafe or localStorage to authorize access to real devices or accounts.
const tg=window.Telegram?.WebApp;
const tgUser=tg?.initDataUnsafe?.user;
const tgId=tg?.initData && Number.isSafeInteger(tgUser?.id) && tgUser.id>0 ? String(tgUser.id) : '';
const suffix=tgId?'telegram-'+tgId:'web';
const profileKey='beehappy-demo-profile-v2:'+suffix;
const rememberKey='beehappy-demo-remember-v2:'+suffix;
function savedProfile(){
  const record=load(profileKey,null);
  return record && typeof record.name==='string' && record.name.trim().length>=2 && record.name.length<=60 ? record : null;
}
let account=null, authMode=savedProfile()?'login':'register';
const suggestedName=tgId?[tgUser.first_name,tgUser.last_name].filter(Boolean).join(' ').slice(0,60):'';
function openProfile(record,mode='demo'){
  accountMode=mode;account=record;unlocked=true;$('account-auth').hidden=true;$('app').className='';
  $('auth').hidden=true;$('app').hidden=false;$('bell').hidden=false;$('logout').hidden=false;
  page=pref.start;chosen=0;metric='weight';hive='all';range='7d';
  render();
  if(page==='assistant'){scrollChat();checkAI()}
  window.scrollTo({top:0,behavior:'instant'});
}
function paintAuth(){
  const record=savedProfile(), registering=authMode==='register', canRegister=registering&&!record;
  $('auth-title').textContent=ac(0);$('auth-desc').textContent=ac(1);
  $('login-tab').textContent=ac(2);$('register-tab').textContent=ac(3);
  $('login-tab').setAttribute('aria-pressed',String(!registering));
  $('register-tab').setAttribute('aria-pressed',String(registering));
  $('name-wrap').hidden=!canRegister;$('account-name').required=canRegister;
  $('name-label').textContent=ac(4);
  $('name-label').htmlFor='account-name';
  $('account-preview').hidden=!record;
  $('account-preview-name').textContent=record?.name||'';
  $('account-avatar').textContent=record?.name.trim().charAt(0).toUpperCase()||'';
  $('account-preview-type').textContent=ac(tgId?14:13);
  $('login-empty').hidden=registering?!record:!!record;
  $('login-empty').textContent=ac(registering?11:10);
  $('remember-label').textContent=ac(5);
  $('auth-submit').textContent=ac(registering?6:7);
  $('auth-submit').disabled=registering?!!record:!record;
  $('auth-lang').innerHTML=langOpts();
  $('auth-note').textContent=ac(9);$('auth-error').textContent='';$('demo-back').textContent=ga(18);
}
function auth(){
  clearAdmin();adminReturn=null;$('app').className='';aiEpoch++;aiBusy=false;aiError='';aiDraft='';aiLastQuestion='';chat=[];pending=null;unlocked=false;account=null;
  $('app').hidden=true;$('main').innerHTML='';$('auth').hidden=false;$('bell').hidden=true;$('logout').hidden=true;
  authMode=savedProfile()?'login':'register';
  $('account-name').value=suggestedName;$('remember-profile').checked=true;
  paintAuth();
}
function signOut(){
  if(accountMode==='admin-demo'){closeStandaloneAdmin();return}
  if(accountMode==='real'){realSignOut();return}
  try{L.removeItem(rememberKey);L.removeItem(demoChoiceKey())}catch{}
  showAccountGateway();
}
$('login-tab').onclick=()=>{authMode='login';paintAuth()};
$('register-tab').onclick=()=>{authMode='register';paintAuth()};
$('auth-form').addEventListener('submit',e=>{
  e.preventDefault();
  let record=savedProfile();
  if(authMode==='register'){
    if(record){$('auth-error').textContent=ac(11);return}
    const name=$('account-name').value.trim();
    if(name.length<2||name.length>60){$('auth-error').textContent=ac(12);return}
    record={name};
  }else if(!record){$('auth-error').textContent=ac(10);return}
  try{
    L.setItem(profileKey,JSON.stringify(record));
    if($('remember-profile').checked)L.setItem(rememberKey,'true');
    else L.removeItem(rememberKey);
  }catch{$('auth-error').textContent=ac(15);return}
  openProfile(record);
});
$('auth-lang').onchange=e=>{pref.lang=e.target.value;apply();paintAuth()};
$('theme').onclick=()=>{pref.theme=pref.theme==='dark'?'light':'dark';apply();if(unlocked)render()};
$('bell').onclick=()=>go('alerts');$('logout').onclick=signOut;
function nav(){const desktop=items=>items.map(([id,i,ico])=>'<button class="'+(page===id?'active':'')+'" data-page="'+id+'"><span class="nav-ico">'+ico+'</span><span>'+esc(t(i))+'</span></button>').join('');$('desktop-nav').innerHTML=desktop(navs);const sections=['overview','devices','charts','assistant','profile'],symbols=['home','devices','chart','ai','user'];$('mobile-nav').innerHTML=sections.map((id,i)=>'<button class="'+(page===id?'active':'')+'" data-page="'+id+'" aria-current="'+(page===id?'page':'false')+'">'+icon(symbols[i], 'nav-ico')+'<span>'+esc(ht(i))+'</span></button>').join('');$('side-status').textContent=t(10)}
function go(p){if(!unlocked)return;if(accountMode==='admin-demo'){if(p==='profile')closeStandaloneAdmin();return}if(p==='admin'){if(accountMode==='demo')openStandaloneAdmin();return}if(page==='admin'&&p!=='admin')clearAdmin();if(page==='assistant')rememberDraft();page=p;render();if(p==='assistant'){scrollChat();checkAI()}window.scrollTo({top:0,behavior:'instant'});}
const header=(title,sub=t(73))=>'<div class="page-head"><div><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div><span class="pill"><span class="dot"></span>'+esc(t(70))+'</span></div>';
const kpi=(label,value,desc='')=>'<div class="panel kpi"><div class="label">'+esc(label)+'</div><div class="value">'+esc(value)+'</div><small>'+esc(desc)+'</small></div>';
const stats=d=>'<div class="stats">'+[['temperature',d.temperature],['battery',d.battery],['gsm',d.gsm]].map(([k,v])=>'<div><span>'+esc(metricName(k))+'</span><strong>'+esc(num(v,k))+'</strong></div>').join('')+'</div>';
function deviceCard(d){return '<article class="panel hive-card"><div class="hive-top"><div class="hive-thumb" aria-hidden="true"></div><div class="hive-info"><h3>'+esc(name(d))+'</h3><p>'+d.model+' · '+esc(t(70))+'</p></div><span class="pill">'+esc(t(70))+'</span></div><div><span class="muted">'+esc(t(16))+'</span><div class="weight">'+mass(d.weight)+'</div><span style="color:var(--green);font-weight:650">+'+mass(d.gain)+' · '+esc(t(28))+'</span></div>'+stats(d)+'<button class="secondary" data-device="'+d.id+'">'+esc(t(26))+'</button></article>'}
const section=(title,action='',p='')=>'<div class="section-head"><h2>'+esc(title)+'</h2>'+(action?'<button class="link" data-page="'+p+'">'+esc(action)+'</button>':'')+'</div>';
const daySum=d=>d.last.reduce((a,b)=>a+b,0);
function weightCard(){const val=total(devices,'weight'), weight=mass(val), split=weight.lastIndexOf(' ');return '<section class="weight-hero"><div class="hero-label"><span>'+esc(ht(5))+'</span><span class="demo-dark">'+esc(t(70))+'</span></div><div class="hero-weight">'+esc(weight.slice(0,split))+' <span>'+esc(weight.slice(split+1))+'</span></div>'+(pref.showGain?'<div class="hero-gain"><span>'+icon('trend')+' +'+esc(mass(total(devices,'gain')))+'</span><small>'+esc(ht(6))+'</small></div>':'')+'<div class="chart-wrap hero-chart"><canvas id="chart" tabindex="0" role="img" aria-label="'+esc(ht(5)+' · '+ht(6))+'" data-overview="true"></canvas><div class="chart-tip" id="chart-tip" hidden></div></div></section>'}
function sensorTile(k,label){let avg=total(devices,k)/devices.length;return '<button class="sensor-tile" data-chart-metric="'+k+'" aria-label="'+esc(label+' · '+ht(9))+'"><div class="sensor-top"><span class="sensor-icon sensor-'+k+'">'+icon(k)+'</span>'+icon('chevron','tile-chevron')+'</div><div class="sensor-label">'+esc(label)+' <span class="sensor-average">· '+esc(ht(9))+'</span></div><div class="sensor-value">'+esc(format(avg,k==='temperature'?1:0))+' <span>'+esc(unit(k))+'</span></div></button>'}
function overviewDevice(d){return '<button class="device-row" data-device="'+d.id+'"><span class="device-glyph">'+icon('hive')+'</span><span class="device-name"><strong>'+esc(t(22)+' '+String(d.id).padStart(2,'0'))+'</strong><small>'+esc(d.model)+' · <span>'+esc(t(70))+'</span></small></span><span class="device-data"><strong>'+esc(mass(d.weight))+'</strong><small>'+icon('battery')+' '+esc(num(d.battery,'battery'))+'</small></span>'+icon('chevron','row-chevron')+'</button>'}
function overview(){return '<div class="home-dashboard">'+weightCard()+'<div class="sensor-grid">'+sensorTile('temperature',t(18))+sensorTile('humidity',t(19))+sensorTile('battery',ht(13))+sensorTile('gsm',ht(12))+'</div><div class="section-head home-section"><h2>'+esc(ht(7))+'</h2><button class="link" data-page="devices">'+esc(ht(8))+'</button></div><div class="device-list">'+devices.map(overviewDevice).join('')+'</div><button class="ai-banner" data-page="assistant"><span><span class="ai-caption">BEEHAPPY INTELLIGENCE</span><strong>'+esc(ht(10))+'</strong><small>'+esc(ht(11))+'</small></span>'+icon('orbit','ai-art')+'</button></div>'}
function devicesPage(){if(chosen){const d=devices.find(x=>x.id===chosen);return header(name(d))+'<div class="inline-actions"><button class="secondary" data-all-devices>'+esc(t(27))+'</button><button class="primary" data-chart-device="'+d.id+'">'+esc(t(53))+'</button></div><div class="section-head"></div><div class="kpi-grid">'+keys.map(k=>kpi(metricName(k),num(d[k],k),t(70))).join('')+'</div><div class="panel"><h2>'+esc(t(78))+'</h2><div class="setting-row"><span>'+esc(t(88))+'</span><b>m1</b></div><div class="setting-row"><span>'+esc(t(79))+'</span><b>'+esc(t(10))+'</b></div><div class="setting-row"><span>'+esc(t(80))+'</span><b>'+esc(t(81))+'</b></div></div>'}return header(t(72))+'<div class="hive-grid">'+devices.map(deviceCard).join('')+'</div>'}
function series(m=metric,h=hive,r=range){const arr=h==='all'?devices:devices.filter(d=>String(d.id)===String(h));if(r==='30d'||r==='90d')return [];if(!['weight','gain'].includes(m))return [{label:t(28),v:m==='temperature'||m==='humidity'||m==='battery'||m==='gsm'?total(arr,m)/arr.length:0}];const days=arr[0].last.map((_,i)=>arr.reduce((s,d)=>s+d.last[i],0));const end=total(arr,'weight');if(r==='24h'){const f=[0,.03,.15,.22,.18,.14,.25,.48,.55,.49,.51,.63,.59,.67,.76,.71,.75,.84,.88,.83,.89,.97,.95,.96,1];return f.map((v,i)=>({label:String(i).padStart(2,'0')+':00',v:m==='gain'?days[6]*v:end-days[6]+days[6]*v}));}return days.map((v,i)=>({label:i===6?t(28):'−'+(6-i)+'d',v:m==='gain'?v:end-days.slice(i+1).reduce((s,x)=>s+x,0)}))}
function chartPanel(isOverview=false){const m=isOverview?'gain':metric,h=isOverview?'all':hive,r=isOverview?'7d':range;const ds=series(m,h,r);const arr=h==='all'?devices:devices.filter(d=>String(d.id)===String(h));const value=m==='gain'?(r==='7d'?arr.reduce((n,d)=>n+daySum(d),0):total(arr,'gain')):['weight'].includes(m)?total(arr,m):total(arr,m)/arr.length;return '<div class="panel"><div class="chart-head"><div><div class="muted">'+esc(metricName(m))+' · '+esc(h==='all'?t(23):name(arr[0]))+'</div><div class="value">'+esc(num(value,m))+'</div></div><span class="pill">'+esc(r)+'</span></div>'+(ds.length?'<div class="chart-wrap"><canvas id="chart" tabindex="0" role="img" aria-label="'+esc(metricName(m))+'" data-overview="'+isOverview+'"></canvas><div class="chart-tip" id="chart-tip" hidden></div></div><p class="legend"><span class="dot"></span> '+esc(metricName(m))+' · '+esc(t(90))+'</p>':'<div class="empty">'+esc(t(71))+'</div>')+'</div>'}
function charts(){return header(t(2))+'<div class="filters"><div><label for="metric">'+esc(t(24))+'</label><select id="metric">'+keys.map(k=>opt(k,metricName(k),metric)).join('')+'</select></div><div><label for="hive">'+esc(t(22))+'</label><select id="hive">'+opt('all',t(23),hive)+devices.map(d=>opt(String(d.id),name(d)+' ('+d.model+')',hive)).join('')+'</select></div></div><div class="ranges">'+['24h','7d','30d','90d'].map(r=>'<button data-range="'+r+'" class="'+(range===r?'active':'')+'">'+r+'</button>').join('')+'</div>'+chartPanel()+'<p class="muted">'+esc(t(82))+'</p>'}
let redraw=null;
function drawChart(){
 const canvas=$('chart');if(!canvas)return;const overview=canvas.dataset.overview==='true',m=overview?'weight':metric,h=overview?'all':hive,r=overview?'24h':range,ds=series(m,h,r);if(!ds.length)return;let idx=-1;const ctx=canvas.getContext('2d'),tip=$('chart-tip');
 const pad=overview?{l:0,r:0,t:12,b:30}:{l:43,r:18,t:22,b:35};
 function paint(){
  const rect=canvas.getBoundingClientRect();if(!rect.width)return;const dpr=window.devicePixelRatio||1;canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const w=rect.width,ht=rect.height,p=pad;
  const vals=ds.map(x=>(['weight','gain'].includes(m)&&pref.unit==='lb')?x.v*2.2046226218:x.v),lo=Math.min(...vals),hi=Math.max(...vals),spread=Math.max(.1,hi-lo),min=overview?lo-spread*.13:0,max=overview?hi+spread*.14:Math.max(1,Math.ceil(hi*1.12/5)*5),x=i=>p.l+(w-p.l-p.r)*(ds.length===1?.5:i/(ds.length-1)),y=v=>ht-p.b-(ht-p.t-p.b)*(v-min)/(max-min);
  const css=getComputedStyle(document.documentElement),fg=overview?'#61501e':css.getPropertyValue('--muted').trim(),line=overview?'#7c611f38':css.getPropertyValue('--line').trim(),blue=overview?'#29271b':css.getPropertyValue('--blue').trim();
  ctx.font=(overview?'12':'12')+'px system-ui';ctx.textAlign='right';for(let j=overview?1:0;j<=(overview?3:4);j++){const v=min+(max-min)*j/4,yy=y(v);if(!overview){ctx.fillStyle=fg;ctx.fillText(Number(v.toFixed(1)),p.l-7,yy+4)}ctx.strokeStyle=line;ctx.setLineDash([6,7]);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.l,yy);ctx.lineTo(w-p.r,yy);ctx.stroke()}ctx.setLineDash([]);
  ds.forEach((d,i)=>{const show=overview?i%6===0:ds.length<=7||i%Math.max(1,Math.floor((ds.length-1)/4))===0||i===ds.length-1;if(show){ctx.fillStyle=fg;ctx.textAlign=i===0?'left':i===ds.length-1?'right':'center';ctx.fillText(d.label,x(i),ht-7)}});
  function curve(){ctx.moveTo(x(0),y(vals[0]));for(let i=1;i<ds.length;i++){const ax=x(i-1),bx=x(i),ay=y(vals[i-1]),by=y(vals[i]);if(overview){const mid=(ax+bx)/2;ctx.bezierCurveTo(mid,ay,mid,by,bx,by)}else ctx.lineTo(bx,by)}}
  if(ds.length>1){const g=ctx.createLinearGradient(0,p.t,0,ht-p.b);g.addColorStop(0,overview?'#6b511a32':'#297fea64');g.addColorStop(1,overview?'#e5ab1900':'#297fea00');ctx.beginPath();curve();ctx.lineTo(x(ds.length-1),ht-p.b);ctx.lineTo(x(0),ht-p.b);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.beginPath();curve();ctx.strokeStyle=blue;ctx.lineWidth=overview?4:3;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke()}
  ds.forEach((d,i)=>{if(overview&&i!==idx)return;ctx.beginPath();ctx.arc(x(i),y(vals[i]),i===idx?6:3.5,0,Math.PI*2);ctx.fillStyle=blue;ctx.fill()});if(idx>=0){ctx.strokeStyle=fg;ctx.setLineDash([4,4]);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x(idx),p.t);ctx.lineTo(x(idx),ht-p.b);ctx.stroke();ctx.setLineDash([]);tip.innerHTML='<b>'+esc(num(ds[idx].v,m))+'</b><br>'+esc(ds[idx].label);tip.hidden=false;tip.style.left=Math.max(3,Math.min(w-tip.offsetWidth-5,x(idx)+9))+'px';tip.style.top=Math.max(4,y(vals[idx])-48)+'px'}else tip.hidden=true;
 }
 function point(e){const rect=canvas.getBoundingClientRect(),px=e.clientX-rect.left;idx=Math.max(0,Math.min(ds.length-1,Math.round((px-pad.l)/(rect.width-pad.l-pad.r)*(ds.length-1))));paint()}
 canvas.onpointermove=point;canvas.onpointerdown=point;canvas.onpointerleave=()=>{idx=-1;paint()};canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();idx=Math.max(0,Math.min(ds.length-1,idx+(e.key==='ArrowLeft'?-1:1)));paint()}};redraw=paint;paint()
}
window.addEventListener('resize',()=>redraw&&redraw());
function alertItems(){return devices.flatMap(d=>[...(pref.batteryAlert&&d.battery<=pref.battery?[{d,k:'battery',v:d.battery}]:[]),...(pref.tempAlert&&d.temperature>=pref.temp?[{d,k:'temperature',v:d.temperature}]:[])])}
function alerts(){const a=alertItems();return header(t(5))+'<div class="panel">'+(a.length?a.map(x=>'<div class="alert-row"><h3>'+esc(name(x.d))+' · '+esc(metricName(x.k))+'</h3><p>'+esc(num(x.v,x.k))+'</p></div>').join(''):'<div class="empty">'+esc(t(75))+'</div>')+'<button class="secondary" data-page="profile">'+esc(t(31))+'</button></div>'}
function reportTable(){return '<div class="table-scroll"><table><thead><tr>'+[22,16,28,29,30,18,20,21].map(i=>'<th>'+esc(t(i))+'</th>').join('')+'</tr></thead><tbody>'+devices.map(d=>'<tr>'+[name(d),mass(d.weight),mass(d.gain),mass(d.last[5]),mass(daySum(d)),num(d.temperature,'temperature'),num(d.battery,'battery'),num(d.gsm,'gsm')].map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function reports(){return header(t(6),t(91))+'<div class="panel"><div class="inline-actions"><button class="primary" data-export>'+esc(t(49))+'</button><button class="secondary" data-print>'+esc(t(50))+'</button></div>'+reportTable()+'<p class="muted">'+esc(t(82))+'</p></div>'}
function journal(){return header(t(7),t(89))+'<div class="panel"><h2>'+esc(t(52))+'</h2>'+reportTable()+'</div>'}
function map(){return header(t(8))+'<div class="panel"><div class="empty" style="min-height:220px;display:grid;place-content:center"><span style="font-size:3rem;color:var(--yellow-text)">⌖</span>'+esc(t(74))+'</div></div>'}
function diagnostics(){return header(t(9))+'<div class="panel"><div class="setting-row"><label>'+esc(t(79))+'</label><b>'+esc(t(10))+'</b></div><div class="setting-row"><label>'+esc(t(80))+'</label><span class="pill">'+esc(t(81))+'</span></div><div class="setting-row"><label>Telegram Mini App</label><span class="pill">'+(window.Telegram?.WebApp?.initData?'Telegram':'Web demo')+'</span></div>'+reportTable()+'</div>'}
function assistant(){let status=aiStatus==='ready'?at(4):aiStatus==='checking'?at(5):aiStatus==='auth'?at(19):at(3);return header(t(3),at(2))+'<section class="panel ai-chat-panel"><div class="chat-toolbar"><span class="ai-connection '+(aiStatus==='ready'?'connected':'')+'"><span class="dot"></span>'+esc(status)+'</span><button class="secondary chat-reset" data-new-chat>'+esc(at(7))+'</button></div><div class="chat chat-full" id="chat" role="log" aria-live="polite">'+(chat.length?'':'<div class="chat-welcome">'+icon('ai')+'<h2>'+esc(at(0))+'</h2><p>'+esc(at(1))+'</p></div>')+chat.map((m,i)=>'<div class="chat-msg '+(m.user?'mine':'theirs')+'"><div class="msg '+(m.user?'user':'')+'">'+esc(m.text)+'</div>'+(!m.user?'<div class="chat-meta">'+(m.source==='demo'?'<span>'+esc(at(15))+'</span>':'<span>BeeHappy AI</span>')+'<button class="chat-copy" data-copy-msg="'+i+'">'+esc(at(8))+'</button></div>':'')+'</div>').join('')+(aiBusy?'<div class="chat-loading"><i></i><i></i><i></i> '+esc(at(6))+'</div>':'')+'</div>'+(aiError?'<div class="chat-error" role="alert">'+esc(aiError)+'<button class="secondary" data-retry '+(aiBusy?'disabled':'')+'>'+esc(at(9))+'</button></div>':'')+(!chat.length?'<div class="suggest ai-suggestions">'+[t(13)+' · '+t(23),at(12),at(13),at(14)].map(q=>'<button class="secondary" data-question="'+esc(q)+'">'+esc(q)+'</button>').join('')+'</div>':'')+'<form class="chat-form" id="chat-form"><textarea rows="2" id="chat-input" maxlength="2400" placeholder="'+esc(at(0))+'" required>'+esc(aiDraft)+'</textarea><button class="primary" '+(aiBusy?'disabled':'')+' type="submit">'+esc(t(56))+'</button></form><p class="chat-note">'+esc(at(16))+'</p></section>'}
async function checkAI(){if(!API_BASE){aiStatus='offline';return}if(aiStatus==='ready')return;try{const res=await fetch(apiURL('/api/chat/status'),{credentials:'same-origin',cache:'no-store'});if(res.status===401){aiStatus='auth'}else{const result=await res.json();aiStatus=result.configured?'ready':'offline'}}catch{aiStatus='offline'}if(page==='assistant'&&unlocked){rememberDraft();render();scrollChat()}}
function rememberDraft(){const field=$('chat-input');if(field)aiDraft=field.value}
function scrollChat(){const box=$('chat');if(box)box.scrollTop=box.scrollHeight}
function localReply(q){const x=answer(q);if(x===t(55)+'. '+t(10)+'.')return at(18);return x}
function answer(q){let s=q.toLowerCase();const id=/(?:^|\s)([123])(?:\s|$)/.exec(s)?.[1]||(/перш|перв|first|pierwsz|erst/.test(s)?'1':/друг|втор|second|drugi|zweit/.test(s)?'2':/трет|third|trzec|dritt/.test(s)?'3':null);let all=/усі|всіх|всі|все|всех|all|alle|wszyst/.test(s);let d=id?devices[Number(id)-1]:null;if(pending&&id){s=pending.toLowerCase()+' '+s;pending=null}else if(pending&&all){s=pending.toLowerCase()+' '+s;pending=null}const best=devices[2];if(/най|самый|best|produktiv|najlep/.test(s))return name(best)+': +'+mass(best.gain)+' · '+t(28)+'. '+t(23)+': +'+mass(total(devices,'gain'))+'.';if(/динамі|динами|history|trend|verlauf|wykres|7|tage|days|dni/.test(s))return t(30)+':\n'+(d?[d]:devices).map(x=>name(x)+': +'+mass(daySum(x))).join('\n')+'\n'+t(82);if(/приріст|прирост|gain|zunahme|przyrost/.test(s)&&!id&&!all){pending=q;return ({uk:'Для якого вулика показати приріст? Можу перевірити всі або конкретний.',ru:'Для какого улья показать прирост? Могу проверить все или конкретный.',en:'Which hive? I can check all hives or a specific one.',pl:'Który ul? Mogę sprawdzić wszystkie lub konkretny.',de:'Welcher Bienenstock? Alle oder ein bestimmter?'})[pref.lang]}const k=/темп|temp/.test(s)?'temperature':/батар|аккум|battery|akku/.test(s)?'battery':/волог|влаж|humid|wilgot|feucht/.test(s)?'humidity':/gsm/.test(s)?'gsm':/приріст|прирост|gain|zunahme|przyrost/.test(s)?'gain':/ваг|вес|weight|masa|gewicht/.test(s)?'weight':null;if(!k)return t(55)+'. '+t(10)+'.';const yesterday=/учора|вчера|yesterday|gestern|wczoraj/.test(s);return metricName(k)+' · '+t(yesterday?29:28)+':\n'+(d?[d]:devices).map(x=>name(x)+': '+num(k==='gain'&&yesterday?x.last[5]:x[k],k)).join('\n')+(!d&&(k==='gain'||k==='weight')?'\n'+t(23)+': '+num(k==='gain'&&yesterday?devices.reduce((a,x)=>a+x.last[5],0):total(devices,k),k):'')}
async function ask(q,retry=false){q=String(q||'').trim();if(!q||aiBusy)return;if(q.length>2400)q=q.slice(0,2400);aiDraft='';aiError='';aiLastQuestion=q;const epoch=aiEpoch;
 const history=chat.filter(m=>m.source!=='error').slice(-14).map(m=>({role:m.user?'user':'assistant',content:m.text}));if(retry&&history.at(-1)?.role==='user'&&history.at(-1).content===q)history.pop();
 if(!retry)chat.push({user:true,text:q});
 aiBusy=true;render();scrollChat();
 try{
  if(!API_BASE){chat.push({user:false,text:localReply(q),source:'demo'});return}
  if(aiStatus!=='ready'){const res=await fetch(apiURL('/api/chat/status'),{credentials:'same-origin',cache:'no-store'});if(res.status===401){aiStatus='auth';throw new Error('authentication_required')}const data=await res.json();aiStatus=data.configured?'ready':'offline'}
  if(epoch!==aiEpoch)return;
  if(aiStatus!=='ready'){chat.push({user:false,text:localReply(q),source:'demo'});return}
  const res=await fetch(apiURL('/api/chat'),{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history,locale:pref.lang})});const data=await res.json();
  if(!res.ok||typeof data.answer!=='string')throw new Error(data.error||'backend_error');
  if(epoch===aiEpoch)chat.push({user:false,text:data.answer,source:'n8n'});
 }catch(e){if(epoch===aiEpoch){const error=e?.message;aiError=error==='rate_limited'?at(11):error==='authentication_required'?at(19):error==='not_configured'?at(3):at(10);if(error==='not_configured')aiStatus='offline'}}
 finally{if(epoch===aiEpoch){rememberDraft();aiBusy=false;if(unlocked&&page==='assistant'){render();scrollChat()}}}
}
function setting(i,key,html){return '<div class="setting-row"><label for="f-'+key+'">'+esc(t(i))+'</label>'+html+'</div>'}
const sel=(key,options)=>'<select id="f-'+key+'" data-pref="'+key+'">'+options.map(([v,l])=>opt(v,l,pref[key])).join('')+'</select>';
const chk=key=>'<input class="switch" type="checkbox" id="f-'+key+'" data-pref="'+key+'" '+(pref[key]?'checked':'')+'>';
const inp=(key,type,min,max)=>'<input id="f-'+key+'" data-pref="'+key+'" type="'+type+'" value="'+esc(pref[key])+'" '+(min!==undefined?'min="'+min+'" max="'+max+'"':'')+'>';
function profile(){return header(t(4),t(76))+'<div class="two-col"><div class="panel"><h2>'+esc(t(31))+'</h2>'+setting(32,'lang',sel('lang',Object.entries(langs)))+setting(33,'theme',sel('theme',[['dark',t(34)],['light',t(35)]]))+setting(36,'size',sel('size',[['normal',t(37)],['large',t(38)]]))+setting(39,'start',sel('start',navs.filter(x=>['overview','devices','charts'].includes(x[0])).map(x=>[x[0],t(x[1])])))+setting(40,'unit',sel('unit',[['kg','kg'],['lb','lb']]))+setting(92,'showGain',chk('showGain'))+'</div><div class="panel"><h2>'+esc(t(5))+'</h2>'+setting(41,'battery',inp('battery','number',0,100))+setting(42,'temp',inp('temp','number',-30,70))+setting(43,'batteryAlert',chk('batteryAlert'))+setting(44,'tempAlert',chk('tempAlert'))+setting(45,'quiet',inp('quiet','time'))+setting(84,'sound',chk('sound'))+setting(85,'vibration',chk('vibration'))+'<p class="tiny">'+esc(t(81))+' · '+esc(t(70))+'</p></div><div class="panel"><h2>'+esc(t(83))+'</h2><div class="profile-account"><span class="account-avatar">'+esc(account?.name?.charAt(0).toUpperCase()||'')+'</span><div><strong>'+esc(account?.name||'')+'</strong><div class="tiny">'+esc(accountMode==='real'?ga(31):ac(tgId?14:13))+'</div></div></div><p class="tiny">'+esc(accountMode==='real'?ga(32):ac(9))+'</p><p class="tiny">'+esc(ac((accountMode==='real'?authRemembered():load(rememberKey,false))?17:18))+'</p><div class="inline-actions"><button class="secondary" data-logout>'+esc(ac(8))+'</button></div></div><div class="panel"><h2>'+esc(t(31))+'</h2><div class="stack">'+navs.filter(x=>['alerts','reports','journal','map','diagnostics'].includes(x[0])).map(x=>'<button class="secondary" data-page="'+x[0]+'">'+x[2]+' '+esc(t(x[1]))+'</button>').join('')+'</div></div></div>'+(accountMode==='demo'?adminEntryHTML():'')}
// DEMONSTRATION ONLY: this panel must never be used to authorize real accounts.
// A client-side password is a UI gate, not an access-control boundary.
const adminLabels={
uk:['Адміністрування','Панель адміністратора','Захищений демо-вхід','Створіть окремий тестовий пароль адміністратора','Введіть тестовий пароль адміністратора','Пароль адміністратора','Повторіть пароль','Створити пароль та увійти','Увійти','Не менше 10 символів. Не використовуйте справжні паролі.','Паролі не збігаються.','Неправильний пароль.','Зберегти пароль не вдалося. Потрібен HTTPS.','Тільки демонстрація: усі користувачі й показники вигадані. Реальний доступ потребує серверних прав адміністратора.','Користувачі','Пошук за назвою або ID','Відкрити кабінет','Перегляд · лише читання','Повернутися до користувачів','Вийти з адмін-панелі','Пасіка','Кабінет користувача','Немає результатів','Журнал переглядів (поточний сеанс)','Кабінет відкрито','Зачекайте 30 секунд перед наступною спробою.','Повернутися до профілю','Пароль має містити 10–128 символів.'],
ru:['Администрирование','Панель администратора','Вход в демо-панель','Создайте отдельный тестовый пароль администратора','Введите тестовый пароль администратора','Пароль администратора','Повторите пароль','Создать пароль и войти','Войти','Не менее 10 символов. Не используйте настоящие пароли.','Пароли не совпадают.','Неверный пароль.','Не удалось сохранить пароль. Требуется HTTPS.','Только демонстрация: все пользователи и показания вымышлены. Реальный доступ требует серверных прав администратора.','Пользователи','Поиск по имени или ID','Открыть кабинет','Просмотр · только чтение','Вернуться к пользователям','Выйти из админ-панели','Пасека','Кабинет пользователя','Нет результатов','Журнал просмотров (текущий сеанс)','Кабинет открыт','Подождите 30 секунд до следующей попытки.','Вернуться к профилю','Пароль должен содержать 10–128 символов.'],
en:['Administration','Admin panel','Demo admin access','Create a separate demo admin password','Enter your demo admin password','Admin password','Confirm password','Create password and sign in','Sign in','At least 10 characters. Do not use real passwords.','Passwords do not match.','Incorrect password.','Could not store the password. HTTPS is required.','Demo only: all users and readings are fictional. Real access requires server-side administrator permissions.','Users','Search by name or ID','Open dashboard','View · read only','Back to users','Leave admin panel','Apiary','User dashboard','No results','View log (current session)','Dashboard opened','Wait 30 seconds before trying again.','Back to profile','Password must contain 10–128 characters.'],
pl:['Administracja','Panel administratora','Dostęp do panelu demo','Utwórz osobne testowe hasło administratora','Wpisz testowe hasło administratora','Hasło administratora','Powtórz hasło','Utwórz hasło i zaloguj się','Zaloguj się','Min. 10 znaków. Nie używaj prawdziwych haseł.','Hasła się nie zgadzają.','Nieprawidłowe hasło.','Nie można zapisać hasła. Wymagany HTTPS.','Tylko demo: użytkownicy i odczyty są fikcyjni. Prawdziwy dostęp wymaga uprawnień administratora na serwerze.','Użytkownicy','Szukaj nazwy lub ID','Otwórz panel','Podgląd · tylko odczyt','Wróć do użytkowników','Wyjdź z panelu admina','Pasieka','Panel użytkownika','Brak wyników','Dziennik podglądów (sesja)','Panel otwarty','Odczekaj 30 sekund przed kolejną próbą.','Wróć do profilu','Hasło musi mieć 10–128 znaków.'],
de:['Verwaltung','Admin-Bereich','Demo-Admin-Zugang','Erstelle ein separates Demo-Admin-Passwort','Gib dein Demo-Admin-Passwort ein','Admin-Passwort','Passwort bestätigen','Passwort erstellen und anmelden','Anmelden','Mindestens 10 Zeichen. Keine echten Passwörter verwenden.','Passwörter stimmen nicht überein.','Falsches Passwort.','Passwort konnte nicht gespeichert werden. HTTPS erforderlich.','Nur Demo: alle Nutzer und Messwerte sind fiktiv. Echter Zugriff erfordert serverseitige Admin-Rechte.','Nutzer','Nach Name oder ID suchen','Bereich öffnen','Ansicht · nur lesen','Zurück zu den Nutzern','Admin-Bereich verlassen','Bienenstand','Nutzerbereich','Keine Ergebnisse','Ansichtsprotokoll (Sitzung)','Bereich geöffnet','Warte 30 Sekunden vor dem nächsten Versuch.','Zurück zum Profil','Passwort muss 10–128 Zeichen lang sein.']
};
const ad=i=>(adminLabels[pref.lang]||adminLabels.uk)[i];
const adminAccessLabels={
 uk:['Вхід адміністратора','Окремий вхід за паролем','Відкрити адмін-панель','Згенерувати пароль','Збережіть згенерований пароль у своєму менеджері паролів. Не надсилайте його нікому.','Повернутися до входу','Демонстраційний доступ · справжні облікові записи не підключено','Окремий адміністративний кабінет','Не вдалося згенерувати пароль. Відкрийте через HTTPS.'],
 ru:['Вход администратора','Отдельный вход по паролю','Открыть админ-панель','Сгенерировать пароль','Сохраните сгенерированный пароль в своём менеджере паролей. Никому его не отправляйте.','Вернуться ко входу','Демонстрационный доступ · настоящие аккаунты не подключены','Отдельный административный кабинет','Не удалось сгенерировать пароль. Откройте через HTTPS.'],
 en:['Administrator sign-in','Separate password entry','Open admin panel','Generate password','Save the generated password in your password manager. Do not share it.','Back to sign in','Demo access · real accounts are not connected','Separate administration workspace','Could not generate a password. Open via HTTPS.'],
 pl:['Logowanie administratora','Osobny dostęp na hasło','Otwórz panel admina','Wygeneruj hasło','Zapisz wygenerowane hasło w menedżerze haseł. Nie udostępniaj go.','Wróć do logowania','Dostęp demo · prawdziwe konta nie są połączone','Osobny panel administracyjny','Nie można wygenerować hasła. Otwórz przez HTTPS.'],
 de:['Admin-Anmeldung','Separater Passwortzugang','Admin-Bereich öffnen','Passwort generieren','Speichere das generierte Passwort im Passwortmanager. Teile es nicht.','Zur Anmeldung','Demo-Zugang · echte Konten sind nicht verbunden','Separater Admin-Bereich','Passwort konnte nicht generiert werden. Öffne über HTTPS.']
};
const aa=i=>(adminAccessLabels[pref.lang]||adminAccessLabels.uk)[i];
let adminReturn=null;
function adminEntryHTML(disabled=false){
 return '<section class="admin-entry-panel"><div class="admin-entry-heading"><span class="admin-shield">'+icon('lock')+'</span><div><h2>'+esc(aa(0))+'</h2><p>'+esc(aa(1))+'</p></div></div><button type="button" class="admin-entry-button" data-admin-open '+(disabled?'disabled':'')+'>'+esc(aa(2))+' '+icon('chevron')+'</button><p class="tiny">'+esc(aa(6))+'</p></section>';
}
// This standalone workspace uses mock accounts only; it never impersonates a real user.
function openStandaloneAdmin(){
 if(accountMode==='real'||accountMode==='admin-demo'||gatewayBusy||gatewayMode==='reset'||gatewayState==='loading')return;
 adminReturn=unlocked&&accountMode==='demo'&&account?{record:account}:null;
 clearAdmin();aiEpoch++;aiBusy=false;aiError='';accountMode='admin-demo';account=null;unlocked=true;
 $('account-auth').hidden=true;$('auth').hidden=true;$('app').hidden=false;$('app').className='admin-only';$('bell').hidden=true;$('logout').hidden=false;
 page='admin';render();window.scrollTo({top:0,behavior:'instant'});
}
function closeStandaloneAdmin(){
 if(accountMode!=='admin-demo')return;
 const previous=adminReturn;adminReturn=null;clearAdmin();
 if(previous){openProfile(previous.record,'demo');page='profile';render();window.scrollTo({top:0,behavior:'instant'})}
 else showAccountGateway();
}
function generateAdminPassword(){
 if(accountMode!=='admin-demo'||page!=='admin'||adminUnlocked||adminBusy||adminCredential())return;
 try{
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const secret=Array.from(crypto.getRandomValues(new Uint8Array(20)),n=>chars[n&31]).join('');
  const input=$('admin-password');input.type='text';input.value=secret;$('admin-confirm').value=secret;
  $('admin-generated-note').hidden=false;$('admin-generated-note').textContent=aa(4);
 }catch{$('admin-error').textContent=aa(8)}
}

const adminPasswordKey='beehappy-demo-admin-v1:'+suffix;
const demoAdminUsers=[
 {id:'DEMO-001',n:'01',hives:[
  {id:1,model:'BH-01',weight:42.4,gain:2.4,temperature:25.2,humidity:48.3,battery:69,gsm:94},
  {id:2,model:'BH-04',weight:38.5,gain:1.5,temperature:24.1,humidity:52.4,battery:45,gsm:81}
 ]},
 {id:'DEMO-002',n:'02',hives:[
  {id:1,model:'BH-04',weight:36.8,gain:1.1,temperature:22.6,humidity:51.0,battery:86,gsm:96},
  {id:2,model:'BH-01',weight:52.1,gain:3.2,temperature:23.9,humidity:46.5,battery:74,gsm:89},
  {id:3,model:'BH-04',weight:44.3,gain:2.0,temperature:24.5,humidity:48.1,battery:63,gsm:88}
 ]},
 {id:'DEMO-003',n:'03',hives:[
  {id:1,model:'BH-01',weight:29.7,gain:0.8,temperature:21.7,humidity:55.6,battery:32,gsm:77}
 ]}
];
let adminUnlocked=false,adminSelected=null,adminSearch='',adminLog=[],adminEpoch=0,adminFailures=0,adminBlockedUntil=0,adminBusy=false;
function clearAdmin(){adminEpoch++;adminUnlocked=false;adminSelected=null;adminSearch='';adminLog=[];adminBusy=false}
function adminCredential(){
 const c=load(adminPasswordKey,null);
 return c && Array.isArray(c.salt) && c.salt.length===16 && c.salt.every(x=>Number.isInteger(x)&&x>=0&&x<=255) && /^[0-9a-f]{64}$/.test(c.hash||'') ? c:null;
}
async function adminHash(password,salt){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
 const result=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(salt),iterations:310000,hash:'SHA-256'},key,256);
 return Array.from(new Uint8Array(result),x=>x.toString(16).padStart(2,'0')).join('');
}
function adminName(u){return ad(20)+' '+u.n}
function adminUserRows(){
 const q=adminSearch.trim().toLocaleLowerCase();
 const list=demoAdminUsers.filter(u=>(adminName(u)+' '+u.id).toLocaleLowerCase().includes(q));
 return list.length?list.map(u=>'<button type="button" class="admin-user" data-admin-user="'+u.id+'"><span class="account-avatar">'+u.n+'</span><span class="admin-user-meta"><strong>'+esc(adminName(u))+'</strong><small>'+u.id+' · '+u.hives.length+' '+esc(t(14).toLowerCase())+'</small></span><span class="admin-user-action">'+esc(ad(16))+' '+icon('chevron')+'</span></button>').join(''):'<p class="muted">'+esc(ad(22))+'</p>';
}
function adminGate(){
 const exists=!!adminCredential();
 return '<div class="panel admin-gate"><div class="admin-shield">'+icon('lock')+'</div><h2>'+esc(ad(2))+'</h2><p class="muted">'+esc(ad(exists?4:3))+'</p><form id="admin-form"><label for="admin-password">'+esc(ad(5))+'</label><input type="password" id="admin-password" required minlength="10" maxlength="128" autocomplete="'+(exists?'current-password':'new-password')+'">'+(exists?'':'<label for="admin-confirm">'+esc(ad(6))+'</label><input type="password" id="admin-confirm" required minlength="10" maxlength="128" autocomplete="new-password">')+(exists?'':'<button type="button" class="secondary admin-generate" data-admin-generate>'+esc(aa(3))+'</button><p class="tiny" id="admin-generated-note" hidden></p>')+'<p class="tiny">'+esc(ad(9))+'</p><p class="admin-error" id="admin-error" role="alert"></p><button type="submit" class="primary" id="admin-submit">'+esc(ad(exists?8:7))+'</button></form></div>';
}
function adminDevice(d){
 return '<article class="panel admin-device"><div class="admin-device-heading"><span class="device-glyph">'+icon('hive')+'</span><div><h3>'+esc(name(d))+'</h3><small class="muted">'+esc(d.model)+' · '+esc(t(70))+'</small></div><div class="admin-device-weight"><strong>'+esc(mass(d.weight))+'</strong><small>'+esc((d.gain>=0?'+':'')+mass(d.gain))+'</small></div></div><div class="admin-readings">'+['temperature','humidity','battery','gsm'].map(k=>'<div><span>'+icon(k)+' '+esc(metricName(k))+'</span><strong>'+esc(num(d[k],k))+'</strong></div>').join('')+'</div></article>';
}
function adminCabinet(u){
 return '<section class="admin-cabinet"><div class="section-head"><div><h2>'+esc(ad(21))+' · '+esc(adminName(u))+'</h2><p class="tiny">'+u.id+' · '+esc(ad(17))+'</p></div></div><div class="admin-totals">'+kpi(t(12),mass(total(u.hives,'weight')),t(10))+kpi(t(13),mass(total(u.hives,'gain')),t(10))+kpi(t(14),String(u.hives.length),t(10))+'</div><div class="section-head"><h2>'+esc(t(72))+'</h2></div><div class="admin-devices">'+u.hives.map(adminDevice).join('')+'</div></section>';
}
function adminPage(){
 const selected=adminUnlocked?demoAdminUsers.find(u=>u.id===adminSelected):null;
 const base='<div class="admin-workspace-heading"><div class="admin-shield">'+icon('lock')+'</div><div><h1>'+esc(ad(1))+'</h1><p>'+esc(aa(7))+'</p></div><span class="pill">'+esc(t(70))+'</span></div><p class="admin-demo-notice">'+esc(ad(13))+'</p><div class="inline-actions admin-toolbar"><button class="secondary" data-admin-exit>'+esc(adminReturn?ad(26):aa(5))+'</button>'+(adminUnlocked?'<button class="secondary" data-admin-lock>'+esc(ad(19))+'</button>':'')+'</div>';
 if(!adminUnlocked)return base+adminGate();
 if(selected)return base+'<div class="inline-actions"><button class="secondary" data-admin-back>'+esc(ad(18))+'</button></div>'+adminCabinet(selected);
 return base+'<div class="admin-totals">'+kpi(ad(14),String(demoAdminUsers.length),t(10))+kpi(t(14),String(demoAdminUsers.reduce((s,u)=>s+u.hives.length,0)),t(10))+'</div><section class="panel admin-list"><h2>'+esc(ad(14))+'</h2><input type="search" id="admin-search" aria-label="'+esc(ad(15))+'" placeholder="'+esc(ad(15))+'" value="'+esc(adminSearch)+'"><div class="admin-users" id="admin-users">'+adminUserRows()+'</div></section>'+(adminLog.length?'<section class="panel admin-log"><h2>'+esc(ad(23))+'</h2>'+adminLog.map(l=>'<div><span>'+esc(ad(24))+' · '+esc(l.id)+'</span><time>'+esc(new Date(l.when).toLocaleTimeString(pref.lang,{hour:'2-digit',minute:'2-digit',second:'2-digit'}))+'</time></div>').join('')+'</section>':'');
}
async function adminSubmit(e){
 e.preventDefault();
 if(!unlocked||accountMode!=='admin-demo'||page!=='admin'||adminUnlocked||adminBusy)return;
 const error=$('admin-error'),btn=$('admin-submit');
 if(Date.now()<adminBlockedUntil){error.textContent=ad(25);return}
 error.textContent='';
 const pass=$('admin-password').value,existing=adminCredential();
 if(pass.length<10||pass.length>128){error.textContent=ad(27);return}
 if(!existing&&pass!==$('admin-confirm').value){error.textContent=ad(10);return}
 const epoch=adminEpoch;adminBusy=true;btn.disabled=true;
 try{
  const salt=existing?existing.salt:Array.from(crypto.getRandomValues(new Uint8Array(16)));
  const hash=await adminHash(pass,salt);
  if(epoch!==adminEpoch||page!=='admin'||!unlocked)return;
  if(existing&&hash!==existing.hash){
   adminFailures++;if(adminFailures>=5){adminBlockedUntil=Date.now()+30000;adminFailures=0;error.textContent=ad(25)}else error.textContent=ad(11);
   $('admin-password').value='';return;
  }
  if(!existing)L.setItem(adminPasswordKey,JSON.stringify({salt,hash}));
  adminFailures=0;adminBlockedUntil=0;adminUnlocked=true;render();
 }catch{if(epoch===adminEpoch&&page==='admin')error.textContent=ad(12)}
 finally{if(epoch===adminEpoch){adminBusy=false;btn.disabled=false}}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&accountMode==='admin-demo'&&adminUnlocked){clearAdmin();render()}});
function bindAdmin(){
 $('admin-form')?.addEventListener('submit',adminSubmit);
 const search=$('admin-search');
 if(search)search.oninput=()=>{adminSearch=search.value;$('admin-users').innerHTML=adminUserRows()};
}
function adminAction(d){
 if('adminOpen'in d){openStandaloneAdmin();return}
 if(!unlocked||accountMode!=='admin-demo'||page!=='admin')return;
 if('adminExit'in d){closeStandaloneAdmin();return}
 if('adminGenerate'in d){generateAdminPassword();return}
 if(!adminUnlocked)return;
 if('adminLock'in d){clearAdmin();render();return}
 if('adminBack'in d){adminSelected=null;render();return}
 const user=demoAdminUsers.find(u=>u.id===d.adminUser);
 if(user){adminSelected=user.id;adminLog.unshift({id:user.id,when:Date.now()});adminLog=adminLog.slice(0,20);render();window.scrollTo({top:0,behavior:'instant'})}
}

const pages={overview,devices:devicesPage,charts,assistant,alerts,reports,journal,map,diagnostics,profile,admin:adminPage};
function render(){if(!unlocked)return;redraw=null;$('main').className=page==='overview'?'home-main':'';nav();$('main').innerHTML=(pages[page]||overview)();const el=$('metric');if(el)el.onchange=e=>{metric=e.target.value;render()};const h=$('hive');if(h)h.onchange=e=>{hive=e.target.value;render()};$('chat-form')?.addEventListener('submit',e=>{e.preventDefault();ask($('chat-input').value)});const q=$('chat-input');if(q){q.oninput=()=>{aiDraft=q.value};q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!aiBusy)ask(q.value)}}}drawChart();if(page==='admin')bindAdmin()}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!unlocked)return;const d=b.dataset;if('adminOpen'in d||'adminExit'in d||'adminGenerate'in d||'adminUser'in d||'adminLock'in d||'adminBack'in d){adminAction(d);return}if(accountMode==='admin-demo')return;if(d.page){if(d.page==='devices')chosen=0;go(d.page)}else if(d.device){chosen=Number(d.device);go('devices')}else if('allDevices'in d){chosen=0;render()}else if(d.chartMetric){metric=d.chartMetric;hive='all';range='24h';go('charts')}else if(d.chartDevice){hive=d.chartDevice;metric='weight';range='7d';go('charts')}else if(d.range){range=d.range;render()}else if('export'in d){const rows=[['device','model','weight_kg','gain_today_kg','gain_yesterday_kg','gain_7d_kg','temperature_C','humidity_pct','battery_pct','gsm_pct','source'],...devices.map(x=>[x.id,x.model,x.weight,x.gain,x.last[5],daySum(x).toFixed(1),x.temperature,x.humidity,x.battery,x.gsm,'DEMO'])];const blob=new Blob([rows.map(r=>r.join(',')).join('\n')],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='BeeHappy-demo.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}else if('print'in d)window.print();else if(d.question)ask(d.question);else if('newChat'in d){aiEpoch++;chat=[];pending=null;aiBusy=false;aiError='';aiDraft='';aiLastQuestion='';render()}else if('retry'in d){ask(aiLastQuestion,true)}else if('copyMsg'in d){const msg=chat[Number(d.copyMsg)];if(msg)try{await navigator.clipboard.writeText(msg.text);toast(at(17))}catch{toast(at(10))}}else if('logout'in d)signOut();});
document.addEventListener('change',e=>{const k=e.target.dataset.pref;if(!k)return;const el=e.target;const val=el.type==='checkbox'?el.checked:el.type==='number'?Math.max(Number(el.min),Math.min(Number(el.max),Number(el.value))):el.value;pref[k]=val;apply();render();toast(t(76))});
// Migrate away from the obsolete demo password. No credentials are collected.
try{L.removeItem('beehappy-mini-password-v1')}catch{}
apply();
initAccountGateway();
tg?.ready?.();
