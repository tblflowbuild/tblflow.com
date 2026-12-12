import { X } from 'lucide-react';
import type { Locale } from '@/config';
import { Button } from '../../ui/button';

/** Words of the properties panel. Placeholders: {table}. */
export interface PropsTexts {
  title: string;
  close: string;
  hint: string;
  table: string;
  field: string;
  value: string;
  model: string;
  modelValue: string;
  prompt: string;
  promptValue: string;
  reads: string;
  approver: string;
  delay: string;
  delayValue: string;
  ifRefused: string;
  ifRefusedValue: string;
  recipient: string;
  recipientValue: string;
  body: string;
  bodyValue: string;
}

export const PROPS: Record<Locale, PropsTexts> = {
  fr: {
    title: 'Propriétés',
    close: 'Fermer les propriétés',
    hint: 'Cliquez sur une étape pour voir ses réglages.',
    table: 'Table',
    field: 'Champ',
    value: 'Valeur',
    model: 'Modèle',
    modelValue: 'Au choix de l’IA',
    prompt: 'Instructions',
    promptValue: 'Rédige un e-mail court et poli au client : excuse le retard et donne la nouvelle date de livraison.',
    reads: 'Données lues',
    approver: 'Approbateur',
    delay: 'Délai',
    delayValue: '48 h, puis rappel',
    ifRefused: 'Si refus',
    ifRefusedValue: 'Arrêter l’exécution',
    recipient: 'Destinataire',
    recipientValue: 'E-mail du contact (table {table})',
    body: 'Corps',
    bodyValue: 'Brouillon de l’agent, après approbation',
  },
  en: {
    title: 'Properties',
    close: 'Close properties',
    hint: 'Click a step to see its settings.',
    table: 'Table',
    field: 'Field',
    value: 'Value',
    model: 'Model',
    modelValue: 'AI’s choice',
    prompt: 'Instructions',
    promptValue: 'Write a short, polite email to the client: apologise for the delay and give the new delivery date.',
    reads: 'Data read',
    approver: 'Approver',
    delay: 'Timeout',
    delayValue: '48 h, then a reminder',
    ifRefused: 'If refused',
    ifRefusedValue: 'Stop the run',
    recipient: 'Recipient',
    recipientValue: 'Contact email ({table} table)',
    body: 'Body',
    bodyValue: 'The agent’s draft, once approved',
  },
  de: {
    title: 'Eigenschaften',
    close: 'Eigenschaften schließen',
    hint: 'Klicken Sie auf einen Schritt, um seine Einstellungen zu sehen.',
    table: 'Tabelle',
    field: 'Feld',
    value: 'Wert',
    model: 'Modell',
    modelValue: 'Wahl der KI',
    prompt: 'Anweisungen',
    promptValue: 'Schreibe eine kurze, höfliche E-Mail an den Kunden: Entschuldige die Verspätung und nenne das neue Lieferdatum.',
    reads: 'Gelesene Daten',
    approver: 'Freigabe durch',
    delay: 'Frist',
    delayValue: '48 Std., dann Erinnerung',
    ifRefused: 'Bei Ablehnung',
    ifRefusedValue: 'Ausführung beenden',
    recipient: 'Empfänger',
    recipientValue: 'E-Mail des Kontakts (Tabelle {table})',
    body: 'Text',
    bodyValue: 'Entwurf des Agenten, nach Freigabe',
  },
  es: {
    title: 'Propiedades',
    close: 'Cerrar propiedades',
    hint: 'Haga clic en un paso para ver su configuración.',
    table: 'Tabla',
    field: 'Campo',
    value: 'Valor',
    model: 'Modelo',
    modelValue: 'A elección de la IA',
    prompt: 'Instrucciones',
    promptValue: 'Redacta un correo breve y cortés al cliente: discúlpate por el retraso e indica la nueva fecha de entrega.',
    reads: 'Datos leídos',
    approver: 'Aprobador',
    delay: 'Plazo',
    delayValue: '48 h, luego recordatorio',
    ifRefused: 'Si se rechaza',
    ifRefusedValue: 'Detener la ejecución',
    recipient: 'Destinatario',
    recipientValue: 'Correo del contacto (tabla {table})',
    body: 'Cuerpo',
    bodyValue: 'Borrador del agente, tras la aprobación',
  },
  it: {
    title: 'Proprietà',
    close: 'Chiudi le proprietà',
    hint: 'Fai clic su un passaggio per vederne le impostazioni.',
    table: 'Tabella',
    field: 'Campo',
    value: 'Valore',
    model: 'Modello',
    modelValue: 'A scelta dell’IA',
    prompt: 'Istruzioni',
    promptValue: 'Scrivi un’e-mail breve e cortese al cliente: scusati per il ritardo e indica la nuova data di consegna.',
    reads: 'Dati letti',
    approver: 'Approvatore',
    delay: 'Scadenza',
    delayValue: '48 h, poi promemoria',
    ifRefused: 'Se rifiutato',
    ifRefusedValue: 'Interrompi l’esecuzione',
    recipient: 'Destinatario',
    recipientValue: 'E-mail del contatto (tabella {table})',
    body: 'Testo',
    bodyValue: 'Bozza dell’agente, dopo l’approvazione',
  },
  ja: {
    title: 'プロパティ',
    close: 'プロパティを閉じる',
    hint: 'ステップをクリックすると設定が表示されます。',
    table: 'テーブル',
    field: 'フィールド',
    value: '値',
    model: 'モデル',
    modelValue: 'AI におまかせ',
    prompt: '指示',
    promptValue: '顧客に短く丁寧なメールを書いてください。遅延をお詫びし、新しい納品日を伝えてください。',
    reads: '参照するデータ',
    approver: '承認者',
    delay: '期限',
    delayValue: '48 時間、その後リマインド',
    ifRefused: '却下時',
    ifRefusedValue: '実行を停止',
    recipient: '宛先',
    recipientValue: '担当者のメール（{table} テーブル）',
    body: '本文',
    bodyValue: '承認後のエージェントの下書き',
  },
  ru: {
    title: 'Свойства',
    close: 'Закрыть свойства',
    hint: 'Нажмите на шаг, чтобы увидеть его настройки.',
    table: 'Таблица',
    field: 'Поле',
    value: 'Значение',
    model: 'Модель',
    modelValue: 'Выбирает ИИ',
    prompt: 'Инструкции',
    promptValue: 'Напиши клиенту короткое вежливое письмо: извинись за задержку и сообщи новую дату доставки.',
    reads: 'Читаемые данные',
    approver: 'Кто одобряет',
    delay: 'Время на решение',
    delayValue: '48 ч, затем напоминание',
    ifRefused: 'При отказе',
    ifRefusedValue: 'Остановить выполнение',
    recipient: 'Получатель',
    recipientValue: 'E-mail контакта (таблица «{table}»)',
    body: 'Текст',
    bodyValue: 'Черновик агента после одобрения',
  },
  tr: {
    title: 'Özellikler',
    close: 'Özellikleri kapat',
    hint: 'Ayarlarını görmek için bir adıma tıklayın.',
    table: 'Tablo',
    field: 'Alan',
    value: 'Değer',
    model: 'Model',
    modelValue: 'Yapay zekânın seçimi',
    prompt: 'Talimatlar',
    promptValue: 'Müşteriye kısa ve nazik bir e-posta yaz: gecikme için özür dile ve yeni teslim tarihini bildir.',
    reads: 'Okunan veriler',
    approver: 'Onaylayan',
    delay: 'Süre',
    delayValue: '48 sa, ardından hatırlatma',
    ifRefused: 'Reddedilirse',
    ifRefusedValue: 'Çalıştırmayı durdur',
    recipient: 'Alıcı',
    recipientValue: 'Kişinin e-postası ({table} tablosu)',
    body: 'Gövde',
    bodyValue: 'Onaydan sonra ajanın taslağı',
  },
  uk: {
    title: 'Властивості',
    close: 'Закрити властивості',
    hint: 'Натисніть на крок, щоб побачити його налаштування.',
    table: 'Таблиця',
    field: 'Поле',
    value: 'Значення',
    model: 'Модель',
    modelValue: 'На вибір ШІ',
    prompt: 'Інструкції',
    promptValue: 'Напиши клієнту короткий ввічливий лист: перепроси за затримку й повідом нову дату доставки.',
    reads: 'Дані, що читаються',
    approver: 'Затверджує',
    delay: 'Термін',
    delayValue: '48 год, потім нагадування',
    ifRefused: 'У разі відмови',
    ifRefusedValue: 'Зупинити виконання',
    recipient: 'Одержувач',
    recipientValue: 'E-mail контакту (таблиця «{table}»)',
    body: 'Текст',
    bodyValue: 'Чернетка агента після затвердження',
  },
  zh: {
    title: '属性',
    close: '关闭属性',
    hint: '点击某个步骤查看其设置。',
    table: '表',
    field: '字段',
    value: '值',
    model: '模型',
    modelValue: '由 AI 选择',
    prompt: '指令',
    promptValue: '给客户写一封简短而礼貌的邮件：为延误致歉，并告知新的交付日期。',
    reads: '读取的数据',
    approver: '审批人',
    delay: '时限',
    delayValue: '48 小时，之后提醒',
    ifRefused: '拒绝时',
    ifRefusedValue: '停止执行',
    recipient: '收件人',
    recipientValue: '联系人邮箱（{table} 表）',
    body: '正文',
    bodyValue: '审批后的智能体草稿',
  },
};

export interface PropRow {
  label: string;
  value: string;
}

/** Settings of the selected step, read-only (the app's node properties panel). */
export function PropertiesPanel({ texts, title, rows, onClose }: { texts: PropsTexts; title: string; rows: PropRow[]; onClose: () => void }) {
  return (
    <section className="rounded-lg border bg-card p-3 text-sm shadow-sm" aria-label={texts.title}>
      <header className="mb-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] text-muted-foreground">{texts.title}</p>
          <h4 className="truncate text-xs font-semibold">{title}</h4>
        </div>
        <Button size="icon" variant="ghost" className="size-6" aria-label={texts.close} onClick={onClose}>
          <X className="size-3.5" aria-hidden />
        </Button>
      </header>
      <dl className="space-y-2 text-xs">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="mt-0.5 rounded-md border bg-background px-2 py-1 break-words">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
