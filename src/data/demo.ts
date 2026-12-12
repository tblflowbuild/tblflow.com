import type { Locale } from '@/config';

/**
 * Words of the /demo page and of the demo's frame (tabs, guide, end card), in
 * every language. Each tour keeps its own words next to its code
 * (src/demo/tours/<tour>/texts.ts).
 */
export interface DemoTexts {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  noscript: string;
  loading: string;
  soon: string;
  toursLabel: string;
  tours: { base: string; chat: string; agents: string; map: string };
  step: string;
  restart: string;
  nextTour: string;
  cta: string;
  ctaNote: string;
  simulated: string;
  /** The app's own top bar. */
  app: { map: string; view: string; automate: string; create: string; search: string };
  /** The preview card on the home page. */
  home: { title: string; text: string; cta: string };
}

export const DEMO: Record<Locale, DemoTexts> = {
  fr: {
    metaTitle: 'Démo interactive de TblFlow, sans inscription',
    metaDescription:
      'Essayez TblFlow dans votre navigateur : base de données, chat IA, agents avec approbation et cartographie des processus. Données fictives, sans compte.',
    breadcrumb: 'Démo',
    eyebrow: 'Démo interactive',
    title: 'Essayez TblFlow ici, sans créer de compte',
    subtitle:
      'Quatre parcours de deux minutes dans la vraie interface. Les données sont fictives et rien n’est enregistré.',
    noscript: 'La démo a besoin de JavaScript. Vous pouvez aussi essayer TblFlow directement.',
    loading: 'Chargement de la démo…',
    soon: 'Les parcours de la démo arrivent très bientôt.',
    toursLabel: 'Parcours de la démo',
    tours: { base: 'Base', chat: 'Chat IA', agents: 'Agents', map: 'Cartographie' },
    step: 'Étape {n} sur {total}',
    restart: 'Recommencer',
    nextTour: 'Parcours suivant',
    cta: 'Essayer gratuitement',
    ctaNote: '14 jours d’essai, sans carte bancaire',
    simulated: 'Démo simulée : rien n’est enregistré ni envoyé.',
    app: { map: 'Carte', view: 'Vue', automate: 'Automatiser', create: 'Créer', search: 'Rechercher' },
    home: { title: 'Essayez TblFlow sans créer de compte', text: 'Une base, un chat IA, des agents et la carte des processus, dans la vraie interface et sur des données fictives. Deux minutes suffisent.', cta: 'Tester la démo' },
  },
  en: {
    metaTitle: 'TblFlow interactive demo, no sign-up',
    metaDescription:
      'Try TblFlow in your browser: database, AI chat, agents with approval and process mapping. Sample data, no account needed.',
    breadcrumb: 'Demo',
    eyebrow: 'Interactive demo',
    title: 'Try TblFlow right here, no account needed',
    subtitle: 'Four two-minute tours of the real interface. The data is made up and nothing is saved.',
    noscript: 'The demo needs JavaScript. You can also try TblFlow directly.',
    loading: 'Loading the demo…',
    soon: 'The demo tours are coming very soon.',
    toursLabel: 'Demo tours',
    tours: { base: 'Base', chat: 'AI chat', agents: 'Agents', map: 'Process map' },
    step: 'Step {n} of {total}',
    restart: 'Start over',
    nextTour: 'Next tour',
    cta: 'Try it free',
    ctaNote: '14-day trial, no credit card',
    simulated: 'Simulated demo: nothing is saved or sent.',
    app: { map: 'Map', view: 'View', automate: 'Automate', create: 'Create', search: 'Search' },
    home: { title: 'Try TblFlow without an account', text: 'A database, AI chat, agents and the process map, in the real interface with made-up data. Two minutes is enough.', cta: 'Try the demo' },
  },
  de: {
    metaTitle: 'Interaktive TblFlow-Demo, ohne Anmeldung',
    metaDescription:
      'Testen Sie TblFlow im Browser: Datenbank, KI-Chat, Agenten mit Freigabe und Prozesslandkarte. Beispieldaten, kein Konto nötig.',
    breadcrumb: 'Demo',
    eyebrow: 'Interaktive Demo',
    title: 'Testen Sie TblFlow hier, ohne Konto',
    subtitle: 'Vier Rundgänge von zwei Minuten in der echten Oberfläche. Die Daten sind erfunden, nichts wird gespeichert.',
    noscript: 'Die Demo braucht JavaScript. Sie können TblFlow auch direkt testen.',
    loading: 'Demo wird geladen…',
    soon: 'Die Rundgänge der Demo kommen in Kürze.',
    toursLabel: 'Rundgänge der Demo',
    tours: { base: 'Base', chat: 'KI-Chat', agents: 'Agenten', map: 'Prozesslandkarte' },
    step: 'Schritt {n} von {total}',
    restart: 'Neu starten',
    nextTour: 'Nächster Rundgang',
    cta: 'Kostenlos testen',
    ctaNote: '14 Tage testen, ohne Kreditkarte',
    simulated: 'Simulierte Demo: Nichts wird gespeichert oder gesendet.',
    app: { map: 'Karte', view: 'Ansicht', automate: 'Automatisieren', create: 'Erstellen', search: 'Suchen' },
    home: { title: 'TblFlow testen, ganz ohne Konto', text: 'Datenbank, KI-Chat, Agenten und Prozesskarte in der echten Oberfläche, mit erfundenen Daten. Zwei Minuten genügen.', cta: 'Demo testen' },
  },
  es: {
    metaTitle: 'Demo interactiva de TblFlow, sin registro',
    metaDescription:
      'Prueba TblFlow en tu navegador: base de datos, chat con IA, agentes con aprobación y mapa de procesos. Datos de ejemplo, sin cuenta.',
    breadcrumb: 'Demo',
    eyebrow: 'Demo interactiva',
    title: 'Prueba TblFlow aquí, sin crear una cuenta',
    subtitle: 'Cuatro recorridos de dos minutos por la interfaz real. Los datos son ficticios y no se guarda nada.',
    noscript: 'La demo necesita JavaScript. También puedes probar TblFlow directamente.',
    loading: 'Cargando la demo…',
    soon: 'Los recorridos de la demo llegan muy pronto.',
    toursLabel: 'Recorridos de la demo',
    tours: { base: 'Base', chat: 'Chat IA', agents: 'Agentes', map: 'Mapa de procesos' },
    step: 'Paso {n} de {total}',
    restart: 'Volver a empezar',
    nextTour: 'Siguiente recorrido',
    cta: 'Probar gratis',
    ctaNote: '14 días de prueba, sin tarjeta',
    simulated: 'Demo simulada: no se guarda ni se envía nada.',
    app: { map: 'Mapa', view: 'Vista', automate: 'Automatizar', create: 'Crear', search: 'Buscar' },
    home: { title: 'Pruebe TblFlow sin crear una cuenta', text: 'Una base de datos, chat con IA, agentes y el mapa de procesos, en la interfaz real y con datos ficticios. Bastan dos minutos.', cta: 'Probar la demo' },
  },
  it: {
    metaTitle: 'Demo interattiva di TblFlow, senza registrazione',
    metaDescription:
      'Prova TblFlow nel browser: database, chat IA, agenti con approvazione e mappa dei processi. Dati di esempio, nessun account.',
    breadcrumb: 'Demo',
    eyebrow: 'Demo interattiva',
    title: 'Prova TblFlow qui, senza creare un account',
    subtitle: 'Quattro percorsi di due minuti nell’interfaccia reale. I dati sono fittizi e non viene salvato nulla.',
    noscript: 'La demo richiede JavaScript. Puoi anche provare TblFlow direttamente.',
    loading: 'Caricamento della demo…',
    soon: 'I percorsi della demo arrivano a breve.',
    toursLabel: 'Percorsi della demo',
    tours: { base: 'Base', chat: 'Chat IA', agents: 'Agenti', map: 'Mappa dei processi' },
    step: 'Passo {n} di {total}',
    restart: 'Ricomincia',
    nextTour: 'Percorso successivo',
    cta: 'Prova gratis',
    ctaNote: '14 giorni di prova, senza carta',
    simulated: 'Demo simulata: non viene salvato né inviato nulla.',
    app: { map: 'Mappa', view: 'Vista', automate: 'Automatizza', create: 'Crea', search: 'Cerca' },
    home: { title: 'Provi TblFlow senza creare un account', text: 'Un database, la chat IA, gli agenti e la mappa dei processi, nell\'interfaccia reale e con dati fittizi. Bastano due minuti.', cta: 'Prova la demo' },
  },
  ja: {
    metaTitle: 'TblFlow インタラクティブデモ（登録不要）',
    metaDescription:
      'ブラウザで TblFlow を体験：データベース、AI チャット、承認付きエージェント、業務プロセスマップ。サンプルデータ、アカウント不要。',
    breadcrumb: 'デモ',
    eyebrow: 'インタラクティブデモ',
    title: 'アカウントなしで TblFlow をここで試す',
    subtitle: '実際の画面を使った 2 分間のツアーが 4 つ。データは架空で、何も保存されません。',
    noscript: 'デモには JavaScript が必要です。TblFlow を直接お試しいただくこともできます。',
    loading: 'デモを読み込み中…',
    soon: 'デモのツアーはまもなく公開されます。',
    toursLabel: 'デモのツアー',
    tours: { base: 'ベース', chat: 'AI チャット', agents: 'エージェント', map: 'プロセスマップ' },
    step: 'ステップ {n} / {total}',
    restart: '最初から',
    nextTour: '次のツアー',
    cta: '無料で試す',
    ctaNote: '14 日間の無料トライアル、カード不要',
    simulated: 'シミュレーションです。何も保存・送信されません。',
    app: { map: 'マップ', view: 'ビュー', automate: '自動化', create: '作成', search: '検索' },
    home: { title: 'アカウント不要で TblFlow を試す', text: 'データベース、AIチャット、エージェント、プロセスマップを、実際の画面と架空のデータで体験できます。所要時間は2分ほどです。', cta: 'デモを試す' },
  },
  ru: {
    metaTitle: 'Интерактивное демо TblFlow без регистрации',
    metaDescription:
      'Попробуйте TblFlow в браузере: база данных, ИИ-чат, агенты с одобрением и карта процессов. Демо-данные, без аккаунта.',
    breadcrumb: 'Демо',
    eyebrow: 'Интерактивное демо',
    title: 'Попробуйте TblFlow здесь, без аккаунта',
    subtitle: 'Четыре двухминутных сценария в настоящем интерфейсе. Данные вымышлены, ничего не сохраняется.',
    noscript: 'Для демо нужен JavaScript. Вы также можете сразу попробовать TblFlow.',
    loading: 'Загрузка демо…',
    soon: 'Сценарии демо появятся совсем скоро.',
    toursLabel: 'Сценарии демо',
    tours: { base: 'База', chat: 'ИИ-чат', agents: 'Агенты', map: 'Карта процессов' },
    step: 'Шаг {n} из {total}',
    restart: 'Начать заново',
    nextTour: 'Следующий сценарий',
    cta: 'Попробовать бесплатно',
    ctaNote: '14 дней бесплатно, без карты',
    simulated: 'Симуляция: ничего не сохраняется и не отправляется.',
    app: { map: 'Карта', view: 'Вид', automate: 'Автоматизировать', create: 'Создать', search: 'Поиск' },
    home: { title: 'Попробуйте TblFlow без регистрации', text: 'База данных, ИИ-чат, агенты и карта процессов в настоящем интерфейсе, на вымышленных данных. Хватит двух минут.', cta: 'Попробовать демо' },
  },
  tr: {
    metaTitle: 'TblFlow etkileşimli demo, kayıt gerekmez',
    metaDescription:
      'TblFlow’u tarayıcınızda deneyin: veritabanı, yapay zekâ sohbeti, onaylı ajanlar ve süreç haritası. Örnek veriler, hesap gerekmez.',
    breadcrumb: 'Demo',
    eyebrow: 'Etkileşimli demo',
    title: 'TblFlow’u burada, hesap açmadan deneyin',
    subtitle: 'Gerçek arayüzde iki dakikalık dört tur. Veriler kurgusaldır, hiçbir şey kaydedilmez.',
    noscript: 'Demo için JavaScript gerekir. TblFlow’u doğrudan da deneyebilirsiniz.',
    loading: 'Demo yükleniyor…',
    soon: 'Demo turları çok yakında.',
    toursLabel: 'Demo turları',
    tours: { base: 'Base', chat: 'YZ sohbeti', agents: 'Ajanlar', map: 'Süreç haritası' },
    step: 'Adım {n} / {total}',
    restart: 'Baştan başla',
    nextTour: 'Sonraki tur',
    cta: 'Ücretsiz deneyin',
    ctaNote: '14 gün deneme, kart gerekmez',
    simulated: 'Simüle demo: hiçbir şey kaydedilmez veya gönderilmez.',
    app: { map: 'Harita', view: 'Görünüm', automate: 'Otomatikleştir', create: 'Oluştur', search: 'Ara' },
    home: { title: 'TblFlow\'u hesap açmadan deneyin', text: 'Veritabanı, yapay zekâ sohbeti, ajanlar ve süreç haritası; gerçek arayüzde ve kurgusal verilerle. İki dakika yeter.', cta: 'Demoyu deneyin' },
  },
  uk: {
    metaTitle: 'Інтерактивне демо TblFlow без реєстрації',
    metaDescription:
      'Спробуйте TblFlow у браузері: база даних, ШІ-чат, агенти з погодженням і карта процесів. Демо-дані, без облікового запису.',
    breadcrumb: 'Демо',
    eyebrow: 'Інтерактивне демо',
    title: 'Спробуйте TblFlow тут, без облікового запису',
    subtitle: 'Чотири двохвилинні сценарії у справжньому інтерфейсі. Дані вигадані, нічого не зберігається.',
    noscript: 'Для демо потрібен JavaScript. Ви також можете одразу спробувати TblFlow.',
    loading: 'Завантаження демо…',
    soon: 'Сценарії демо з’являться зовсім скоро.',
    toursLabel: 'Сценарії демо',
    tours: { base: 'База', chat: 'ШІ-чат', agents: 'Агенти', map: 'Карта процесів' },
    step: 'Крок {n} з {total}',
    restart: 'Почати знову',
    nextTour: 'Наступний сценарій',
    cta: 'Спробувати безкоштовно',
    ctaNote: '14 днів безкоштовно, без картки',
    simulated: 'Симуляція: нічого не зберігається і не надсилається.',
    app: { map: 'Карта', view: 'Вигляд', automate: 'Автоматизувати', create: 'Створити', search: 'Пошук' },
    home: { title: 'Спробуйте TblFlow без реєстрації', text: 'База даних, ШІ-чат, агенти та карта процесів у справжньому інтерфейсі, на вигаданих даних. Вистачить двох хвилин.', cta: 'Спробувати демо' },
  },
  zh: {
    metaTitle: 'TblFlow 交互式演示，无需注册',
    metaDescription: '在浏览器中体验 TblFlow：数据库、AI 对话、需审批的智能体和流程地图。示例数据，无需账号。',
    breadcrumb: '演示',
    eyebrow: '交互式演示',
    title: '无需注册，在这里直接试用 TblFlow',
    subtitle: '在真实界面中体验四个两分钟的流程。数据均为虚构，不会保存任何内容。',
    noscript: '演示需要 JavaScript。您也可以直接试用 TblFlow。',
    loading: '正在加载演示…',
    soon: '演示流程即将上线。',
    toursLabel: '演示流程',
    tours: { base: '数据库', chat: 'AI 对话', agents: '智能体', map: '流程地图' },
    step: '第 {n} 步，共 {total} 步',
    restart: '重新开始',
    nextTour: '下一个流程',
    cta: '免费试用',
    ctaNote: '14 天试用，无需信用卡',
    simulated: '模拟演示：不会保存或发送任何内容。',
    app: { map: '地图', view: '视图', automate: '自动化', create: '创建', search: '搜索' },
    home: { title: '无需注册，直接试用 TblFlow', text: '在真实界面中体验数据库、AI 聊天、智能体和流程地图，数据均为虚构。两分钟就够了。', cta: '试用演示' },
  },
};
