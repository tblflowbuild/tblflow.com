/**
 * Copy of the re-keying calculator of /v2 (Calculator.astro). Placeholders:
 * `{q}` quotes, `{r}` re-keys, `{m}` minutes, `{h}` hours, `{rate}` hourly rate,
 * `{c}` cost. Non-French translations are to be reviewed by a native speaker.
 */
import type { Locale } from '@/config';

export interface CalculatorCopy {
  /** Short paragraph above the fields. */
  intro: string;
  legend: string;
  quotes: string;
  redo: string;
  minutes: string;
  rate: string;
  /** Says the volumes shown are starting values to replace. */
  startValues: string;
  /** The default hourly rate is an assumption, said as such. */
  rateHint: string;
  hoursLabel: string;
  costLabel: string;
  /** "{h} h" with the locale's own unit. */
  hoursFormat: string;
  formulaTitle: string;
  formulaHours: string;
  formulaCost: string;
  /** Announced when a field is empty, negative or out of range. */
  invalid: string;
  /** Shown only when JavaScript is off. */
  noscript: string;
}

const fr: CalculatorCopy = {
  intro: 'Saisissez vos propres volumes : le calcul donne les heures et les euros que les ressaisies vous coûtent chaque mois.',
  legend: 'Vos volumes mensuels',
  quotes: 'Devis par mois',
  redo: 'Ressaisies par devis',
  minutes: 'Minutes par ressaisie',
  rate: 'Taux horaire (€ par heure)',
  startValues: 'Valeurs de départ, à remplacer par les vôtres.',
  rateHint: 'Le taux de {rate} par heure est une hypothèse modifiable, pas une statistique de marché : saisissez votre coût horaire réel.',
  hoursLabel: 'Heures perdues par mois',
  costLabel: 'Coût estimé par mois',
  hoursFormat: '{h} h',
  formulaTitle: 'Le calcul',
  formulaHours: '{q} devis × {r} ressaisies × {m} min ÷ 60 = {h} h',
  formulaCost: '{h} h × {rate} par heure = {c}',
  invalid: 'Renseignez des nombres positifs dans les quatre champs pour obtenir le calcul.',
  noscript: 'Sans JavaScript, le calcul ci-dessous reste celui des valeurs de départ ; activez JavaScript pour saisir les vôtres.',
};

const en: CalculatorCopy = {
  intro: 'Enter your own volumes: the calculation gives the hours and euros that re-keying costs you each month.',
  legend: 'Your monthly volumes',
  quotes: 'Quotes per month',
  redo: 'Re-keys per quote',
  minutes: 'Minutes per re-key',
  rate: 'Hourly rate (€ per hour)',
  startValues: 'Starting values, to be replaced with your own.',
  rateHint: 'The rate of {rate} per hour is an editable assumption, not a market statistic: enter your real hourly cost.',
  hoursLabel: 'Hours lost per month',
  costLabel: 'Estimated cost per month',
  hoursFormat: '{h} h',
  formulaTitle: 'The calculation',
  formulaHours: '{q} quotes × {r} re-keys × {m} min ÷ 60 = {h} h',
  formulaCost: '{h} h × {rate} per hour = {c}',
  invalid: 'Enter positive numbers in all four fields to get the calculation.',
  noscript: 'Without JavaScript, the calculation below stays on the starting values; turn JavaScript on to enter your own.',
};

const de: CalculatorCopy = {
  intro: 'Geben Sie Ihre eigenen Mengen ein: Die Rechnung zeigt die Stunden und Euro, die Sie das erneute Erfassen jeden Monat kostet.',
  legend: 'Ihre monatlichen Mengen',
  quotes: 'Angebote pro Monat',
  redo: 'Neuerfassungen pro Angebot',
  minutes: 'Minuten pro Neuerfassung',
  rate: 'Stundensatz (€ pro Stunde)',
  startValues: 'Startwerte, die Sie durch Ihre eigenen ersetzen.',
  rateHint: 'Der Satz von {rate} pro Stunde ist eine änderbare Annahme und keine Marktstatistik: Tragen Sie Ihre tatsächlichen Stundenkosten ein.',
  hoursLabel: 'Verlorene Stunden pro Monat',
  costLabel: 'Geschätzte Kosten pro Monat',
  hoursFormat: '{h} Std.',
  formulaTitle: 'Die Rechnung',
  formulaHours: '{q} Angebote × {r} Neuerfassungen × {m} Min. ÷ 60 = {h} Std.',
  formulaCost: '{h} Std. × {rate} pro Stunde = {c}',
  invalid: 'Tragen Sie in allen vier Feldern positive Zahlen ein, um die Rechnung zu erhalten.',
  noscript: 'Ohne JavaScript bleibt die Rechnung unten bei den Startwerten; aktivieren Sie JavaScript, um Ihre eigenen Werte einzugeben.',
};

const es: CalculatorCopy = {
  intro: 'Introduzca sus propios volúmenes: el cálculo da las horas y los euros que le cuesta cada mes volver a introducir datos.',
  legend: 'Sus volúmenes mensuales',
  quotes: 'Presupuestos al mes',
  redo: 'Reintroducciones por presupuesto',
  minutes: 'Minutos por reintroducción',
  rate: 'Tarifa por hora (€ por hora)',
  startValues: 'Valores de partida, para sustituir por los suyos.',
  rateHint: 'La tarifa de {rate} por hora es una hipótesis modificable, no una estadística de mercado: introduzca su coste horario real.',
  hoursLabel: 'Horas perdidas al mes',
  costLabel: 'Coste estimado al mes',
  hoursFormat: '{h} h',
  formulaTitle: 'El cálculo',
  formulaHours: '{q} presupuestos × {r} reintroducciones × {m} min ÷ 60 = {h} h',
  formulaCost: '{h} h × {rate} por hora = {c}',
  invalid: 'Introduzca números positivos en los cuatro campos para obtener el cálculo.',
  noscript: 'Sin JavaScript, el cálculo de abajo se queda en los valores de partida; active JavaScript para introducir los suyos.',
};

const it: CalculatorCopy = {
  intro: 'Inserisci i tuoi volumi: il calcolo restituisce le ore e gli euro che il reinserimento dei dati ti costa ogni mese.',
  legend: 'I tuoi volumi mensili',
  quotes: 'Preventivi al mese',
  redo: 'Reinserimenti per preventivo',
  minutes: 'Minuti per reinserimento',
  rate: 'Tariffa oraria (€ all’ora)',
  startValues: 'Valori di partenza, da sostituire con i tuoi.',
  rateHint: 'La tariffa di {rate} all’ora è un’ipotesi modificabile, non una statistica di mercato: inserisci il tuo costo orario reale.',
  hoursLabel: 'Ore perse al mese',
  costLabel: 'Costo stimato al mese',
  hoursFormat: '{h} h',
  formulaTitle: 'Il calcolo',
  formulaHours: '{q} preventivi × {r} reinserimenti × {m} min ÷ 60 = {h} h',
  formulaCost: '{h} h × {rate} all’ora = {c}',
  invalid: 'Inserisci numeri positivi nei quattro campi per ottenere il calcolo.',
  noscript: 'Senza JavaScript, il calcolo qui sotto resta sui valori di partenza; attiva JavaScript per inserire i tuoi.',
};

const ja: CalculatorCopy = {
  intro: 'ご自身の件数を入力してください。再入力に毎月かかっている時間と金額を計算します。',
  legend: '月ごとの件数',
  quotes: '月あたりの見積件数',
  redo: '見積1件あたりの再入力回数',
  minutes: '再入力1回あたりの分数',
  rate: '時間単価（1時間あたり€）',
  startValues: '初期値です。ご自身の値に置き換えてください。',
  rateHint: '1時間あたり{rate}という単価は変更できる仮定であり、市場統計ではありません。実際の時間単価を入力してください。',
  hoursLabel: '月あたりの損失時間',
  costLabel: '月あたりの概算コスト',
  hoursFormat: '{h} 時間',
  formulaTitle: '計算式',
  formulaHours: '{q} 件 × {r} 回 × {m} 分 ÷ 60 = {h} 時間',
  formulaCost: '{h} 時間 × 1時間あたり{rate} = {c}',
  invalid: '4つの欄すべてに正の数を入力すると計算できます。',
  noscript: 'JavaScript が無効の場合、下の計算は初期値のままです。ご自身の値を入力するには JavaScript を有効にしてください。',
};

const ru: CalculatorCopy = {
  intro: 'Введите свои объёмы: расчёт покажет, сколько часов и евро в месяц вам стоит повторный ввод данных.',
  legend: 'Ваши месячные объёмы',
  quotes: 'Коммерческих предложений в месяц',
  redo: 'Повторных вводов на предложение',
  minutes: 'Минут на один повторный ввод',
  rate: 'Часовая ставка (€ в час)',
  startValues: 'Начальные значения, замените их своими.',
  rateHint: 'Ставка {rate} в час — это изменяемое допущение, а не рыночная статистика: введите свою реальную часовую стоимость.',
  hoursLabel: 'Потеряно часов в месяц',
  costLabel: 'Ориентировочная стоимость в месяц',
  hoursFormat: '{h} ч',
  formulaTitle: 'Расчёт',
  formulaHours: '{q} предложений × {r} вводов × {m} мин ÷ 60 = {h} ч',
  formulaCost: '{h} ч × {rate} в час = {c}',
  invalid: 'Укажите положительные числа во всех четырёх полях, чтобы получить расчёт.',
  noscript: 'Без JavaScript расчёт ниже остаётся на начальных значениях; включите JavaScript, чтобы ввести свои.',
};

const tr: CalculatorCopy = {
  intro: 'Kendi hacimlerinizi girin: hesap, verileri yeniden girmenin size her ay kaç saat ve kaç avroya mal olduğunu gösterir.',
  legend: 'Aylık hacimleriniz',
  quotes: 'Aylık teklif sayısı',
  redo: 'Teklif başına yeniden giriş',
  minutes: 'Yeniden giriş başına dakika',
  rate: 'Saatlik ücret (saat başına €)',
  startValues: 'Başlangıç değerleridir; kendi değerlerinizle değiştirin.',
  rateHint: 'Saat başına {rate} ücreti değiştirilebilir bir varsayımdır, piyasa istatistiği değildir: gerçek saatlik maliyetinizi girin.',
  hoursLabel: 'Aylık kayıp saat',
  costLabel: 'Aylık tahmini maliyet',
  hoursFormat: '{h} sa',
  formulaTitle: 'Hesap',
  formulaHours: '{q} teklif × {r} yeniden giriş × {m} dk ÷ 60 = {h} sa',
  formulaCost: '{h} sa × saat başına {rate} = {c}',
  invalid: 'Hesabı almak için dört alana da pozitif sayılar girin.',
  noscript: 'JavaScript kapalıyken aşağıdaki hesap başlangıç değerlerinde kalır; kendi değerlerinizi girmek için JavaScript’i açın.',
};

const uk: CalculatorCopy = {
  intro: 'Введіть власні обсяги: розрахунок покаже, скільки годин і євро щомісяця коштує вам повторне введення даних.',
  legend: 'Ваші місячні обсяги',
  quotes: 'Комерційних пропозицій на місяць',
  redo: 'Повторних введень на пропозицію',
  minutes: 'Хвилин на одне повторне введення',
  rate: 'Погодинна ставка (€ за годину)',
  startValues: 'Початкові значення, замініть їх своїми.',
  rateHint: 'Ставка {rate} за годину — це припущення, яке можна змінити, а не ринкова статистика: введіть свою реальну погодинну вартість.',
  hoursLabel: 'Втрачено годин на місяць',
  costLabel: 'Орієнтовна вартість на місяць',
  hoursFormat: '{h} год',
  formulaTitle: 'Розрахунок',
  formulaHours: '{q} пропозицій × {r} введень × {m} хв ÷ 60 = {h} год',
  formulaCost: '{h} год × {rate} за годину = {c}',
  invalid: 'Вкажіть додатні числа в усіх чотирьох полях, щоб отримати розрахунок.',
  noscript: 'Без JavaScript розрахунок нижче залишається на початкових значеннях; увімкніть JavaScript, щоб ввести свої.',
};

const zh: CalculatorCopy = {
  intro: '输入您自己的业务量：计算结果会显示重复录入每月让您损失的小时数和欧元金额。',
  legend: '您的每月业务量',
  quotes: '每月报价单数量',
  redo: '每份报价单的重复录入次数',
  minutes: '每次重复录入的分钟数',
  rate: '时薪（每小时 €）',
  startValues: '这是起始值，请替换为您自己的数值。',
  rateHint: '每小时 {rate} 的时薪是可修改的假设，不是市场统计数据：请填写您实际的每小时成本。',
  hoursLabel: '每月损失的小时数',
  costLabel: '每月预估成本',
  hoursFormat: '{h} 小时',
  formulaTitle: '计算方式',
  formulaHours: '{q} 份报价单 × {r} 次录入 × {m} 分钟 ÷ 60 = {h} 小时',
  formulaCost: '{h} 小时 × 每小时 {rate} = {c}',
  invalid: '请在四个字段中都填写正数，以获得计算结果。',
  noscript: '未启用 JavaScript 时，下方计算保持为起始值；请启用 JavaScript 以输入您自己的数值。',
};

const COPY: Record<Locale, CalculatorCopy> = { de, en, es, fr, it, ja, ru, tr, uk, zh };

export const calculatorCopy = (locale: Locale): CalculatorCopy => COPY[locale];
