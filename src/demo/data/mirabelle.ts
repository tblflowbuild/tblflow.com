import { formatPrice, HREFLANG, type Locale } from '@/config';
import type { Column, Row } from '../Grid';

/**
 * The demo's one fictional company, shared by every tour: Atelier Mirabelle,
 * a 12-person lighting workshop in Nancy. Its orders table is the same in
 * every tour so the story holds together. No real customer data.
 *
 * The numbers are fixed; the names are local to each language.
 */
export const BASE_NAME = 'Atelier Mirabelle';

export type StatusKey = 'new' | 'production' | 'late' | 'shipped' | 'delivered';

/** Chip colours of single-select options, as the app draws them. */
export const STATUS_COLOR: Record<StatusKey, string> = {
  new: '#2563eb',
  production: '#7c3aed',
  late: '#dc2626',
  shipped: '#d97706',
  delivered: '#059669',
};

export interface Order {
  id: number;
  client: number;
  product: string;
  amount: number;
  status: StatusKey;
  due: string;
  owner: number;
}

/** Product names are collection names, the same in every language. */
export const ORDERS: readonly Order[] = [
  { id: 1, client: 0, product: 'Opaline 40', amount: 4280, status: 'production', due: '2027-01-14', owner: 0 },
  { id: 2, client: 1, product: 'Arc laiton', amount: 1960, status: 'late', due: '2026-12-08', owner: 1 },
  { id: 3, client: 2, product: 'Lune 3', amount: 7350, status: 'new', due: '2027-01-29', owner: 2 },
  { id: 4, client: 3, product: 'Comète', amount: 2640, status: 'shipped', due: '2026-12-17', owner: 0 },
  { id: 5, client: 4, product: 'Opaline 60', amount: 5120, status: 'late', due: '2026-12-05', owner: 3 },
  { id: 6, client: 5, product: 'Nénuphar', amount: 890, status: 'delivered', due: '2026-12-02', owner: 1 },
  { id: 7, client: 6, product: 'Arc noir', amount: 3310, status: 'production', due: '2027-01-21', owner: 2 },
  { id: 8, client: 7, product: 'Lune 5', amount: 6075, status: 'new', due: '2027-02-04', owner: 3 },
];

export interface CompanyWords {
  tables: { orders: string; clients: string };
  fields: { client: string; product: string; amount: string; status: string; due: string; owner: string };
  statuses: Record<StatusKey, string>;
  /** Eight client companies, fictional. */
  clients: readonly string[];
  /** Four people of the workshop. */
  people: readonly string[];
}

export const COMPANY: Record<Locale, CompanyWords> = {
  fr: {
    tables: { orders: 'Commandes', clients: 'Clients' },
    fields: { client: 'Client', product: 'Produit', amount: 'Montant', status: 'Statut', due: 'Échéance', owner: 'Responsable' },
    statuses: { new: 'Nouvelle', production: 'En fabrication', late: 'En retard', shipped: 'Expédiée', delivered: 'Livrée' },
    clients: ['Hôtel des Tanneurs', 'Café Stanislas', 'Studio Marcelin', 'Brasserie du Port', 'Maison Verlaine', 'Galerie Rosière', 'Le Comptoir Lorrain', 'Agence Belair'],
    people: ['Claire Martin', 'Hugo Lefèvre', 'Inès Robert', 'Malik Bernard'],
  },
  en: {
    tables: { orders: 'Orders', clients: 'Clients' },
    fields: { client: 'Client', product: 'Product', amount: 'Amount', status: 'Status', due: 'Due date', owner: 'Owner' },
    statuses: { new: 'New', production: 'In production', late: 'Late', shipped: 'Shipped', delivered: 'Delivered' },
    clients: ['Tanners Hotel', 'Harbour Café', 'Marlow Studio', 'Quayside Brasserie', 'Ashby House', 'Rosewood Gallery', 'The Corner Store', 'Belair Agency'],
    people: ['Claire Martin', 'Hugo Lewis', 'Ines Roberts', 'Malik Bennett'],
  },
  de: {
    tables: { orders: 'Bestellungen', clients: 'Kunden' },
    fields: { client: 'Kunde', product: 'Produkt', amount: 'Betrag', status: 'Status', due: 'Fällig am', owner: 'Verantwortlich' },
    statuses: { new: 'Neu', production: 'In Fertigung', late: 'Verspätet', shipped: 'Versendet', delivered: 'Geliefert' },
    clients: ['Hotel Gerberhof', 'Café am Markt', 'Studio Lindner', 'Hafenbrauerei', 'Haus Weidenau', 'Galerie Rosental', 'Kontor Nord', 'Agentur Bellevue'],
    people: ['Clara Wagner', 'Jonas Becker', 'Lea Hoffmann', 'Malik Schulz'],
  },
  es: {
    tables: { orders: 'Pedidos', clients: 'Clientes' },
    fields: { client: 'Cliente', product: 'Producto', amount: 'Importe', status: 'Estado', due: 'Vencimiento', owner: 'Responsable' },
    statuses: { new: 'Nuevo', production: 'En fabricación', late: 'Con retraso', shipped: 'Enviado', delivered: 'Entregado' },
    clients: ['Hotel Curtidores', 'Café del Puerto', 'Estudio Marín', 'Cervecería La Dársena', 'Casa Olivar', 'Galería Rosales', 'El Mostrador', 'Agencia Belaire'],
    people: ['Clara Martín', 'Hugo López', 'Inés Romero', 'Malik Benítez'],
  },
  it: {
    tables: { orders: 'Ordini', clients: 'Clienti' },
    fields: { client: 'Cliente', product: 'Prodotto', amount: 'Importo', status: 'Stato', due: 'Scadenza', owner: 'Responsabile' },
    statuses: { new: 'Nuovo', production: 'In produzione', late: 'In ritardo', shipped: 'Spedito', delivered: 'Consegnato' },
    clients: ['Hotel dei Conciatori', 'Caffè del Porto', 'Studio Marelli', 'Birreria La Darsena', 'Casa Olivieri', 'Galleria Rosati', 'Il Bancone', 'Agenzia Belair'],
    people: ['Chiara Martini', 'Ugo Lombardi', 'Ines Ricci', 'Malik Bernardi'],
  },
  ja: {
    tables: { orders: '受注', clients: '顧客' },
    fields: { client: '顧客', product: '製品', amount: '金額', status: 'ステータス', due: '納期', owner: '担当者' },
    statuses: { new: '新規', production: '製作中', late: '遅延', shipped: '出荷済み', delivered: '納品済み' },
    clients: ['ホテル革町', 'カフェ港町', 'スタジオ松林', 'ブラッスリー波止場', '柳屋', '薔薇ギャラリー', '北のカウンター商会', 'ベルエール企画'],
    people: ['佐藤 美咲', '鈴木 大翔', '高橋 結衣', '田中 蓮'],
  },
  ru: {
    tables: { orders: 'Заказы', clients: 'Клиенты' },
    fields: { client: 'Клиент', product: 'Изделие', amount: 'Сумма', status: 'Статус', due: 'Срок', owner: 'Ответственный' },
    statuses: { new: 'Новый', production: 'В производстве', late: 'Просрочен', shipped: 'Отгружен', delivered: 'Доставлен' },
    clients: ['Отель «Кожевник»', 'Кафе «Причал»', 'Студия Маркова', 'Пивоварня «Гавань»', 'Дом Верхова', 'Галерея «Роза»', 'Лавка «Север»', 'Агентство «Бельэр»'],
    people: ['Клара Мартынова', 'Игорь Лебедев', 'Инна Романова', 'Малик Беляев'],
  },
  tr: {
    tables: { orders: 'Siparişler', clients: 'Müşteriler' },
    fields: { client: 'Müşteri', product: 'Ürün', amount: 'Tutar', status: 'Durum', due: 'Teslim tarihi', owner: 'Sorumlu' },
    statuses: { new: 'Yeni', production: 'Üretimde', late: 'Gecikmede', shipped: 'Kargolandı', delivered: 'Teslim edildi' },
    clients: ['Tabakhane Otel', 'Liman Kafe', 'Stüdyo Mercan', 'Rıhtım Birahanesi', 'Söğüt Konağı', 'Gül Galeri', 'Köşe Dükkân', 'Belair Ajans'],
    people: ['Ceren Aydın', 'Hakan Yılmaz', 'İnci Kaya', 'Malik Demir'],
  },
  uk: {
    tables: { orders: 'Замовлення', clients: 'Клієнти' },
    fields: { client: 'Клієнт', product: 'Виріб', amount: 'Сума', status: 'Статус', due: 'Термін', owner: 'Відповідальний' },
    statuses: { new: 'Нове', production: 'У виробництві', late: 'Прострочене', shipped: 'Відвантажене', delivered: 'Доставлене' },
    clients: ['Готель «Чинбар»', 'Кафе «Пристань»', 'Студія Маркевич', 'Пивоварня «Гавань»', 'Дім Вербицьких', 'Галерея «Троянда»', 'Крамниця «Північ»', 'Агенція «Бельер»'],
    people: ['Клара Мартинюк', 'Ігор Лебідь', 'Інна Романенко', 'Малік Бондар'],
  },
  zh: {
    tables: { orders: '订单', clients: '客户' },
    fields: { client: '客户', product: '产品', amount: '金额', status: '状态', due: '交付日期', owner: '负责人' },
    statuses: { new: '新订单', production: '生产中', late: '已逾期', shipped: '已发货', delivered: '已交付' },
    clients: ['皮匠酒店', '港湾咖啡', '松林工作室', '码头餐酒馆', '柳园', '玫瑰画廊', '北街小铺', '贝莱尔广告'],
    people: ['林晓雯', '王浩然', '陈思琪', '马海涛'],
  },
};

/** A date as the grid shows it, in the visitor's language. */
export const formatDate = (locale: Locale, iso: string): string =>
  new Intl.DateTimeFormat(HREFLANG[locale], { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso}T12:00:00`));

/** The orders table as grid columns and rows, for any tour that shows it. */
export function ordersGrid(locale: Locale, orders: readonly Order[] = ORDERS): { columns: Column[]; rows: Row[] } {
  const w = COMPANY[locale];
  const columns: Column[] = [
    { key: 'client', label: w.fields.client, kind: 'text', width: 190 },
    { key: 'product', label: w.fields.product, kind: 'text', width: 140 },
    { key: 'amount', label: w.fields.amount, kind: 'number', width: 110 },
    { key: 'status', label: w.fields.status, kind: 'select', width: 150 },
    { key: 'due', label: w.fields.due, kind: 'date', width: 140 },
    { key: 'owner', label: w.fields.owner, kind: 'user', width: 160 },
  ];
  const rows: Row[] = orders.map((o) => ({
    id: o.id,
    client: w.clients[o.client] ?? '',
    product: o.product,
    amount: formatPrice(locale, o.amount),
    status: { label: w.statuses[o.status], color: STATUS_COLOR[o.status] },
    due: formatDate(locale, o.due),
    owner: w.people[o.owner] ?? '',
  }));
  return { columns, rows };
}
