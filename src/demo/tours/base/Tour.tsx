import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppChrome } from '../../AppChrome';
import { Grid } from '../../Grid';
import { fill, localize, useDemo } from '../../context';
import { EndCard, GuideHint, useGuide, type TourStep } from '../../tour';
import { BASE_NAME, COMPANY, ORDERS, STATUS_COLOR, ordersGrid, type Order, type StatusKey } from '../../data/mirabelle';
import { Kanban } from './Kanban';
import { RecordPanel } from './RecordPanel';
import { TEXTS } from './texts';
import { ViewBar, type ViewKind } from './ViewBar';

/** Time to look at the record sheet before the end card covers it. */
const END_DELAY_MS = 3000;

export default function Tour() {
  const { locale } = useDemo();
  const texts = useMemo(() => localize(TEXTS[locale], locale), [locale]);
  const words = COMPANY[locale];
  const [orders, setOrders] = useState<readonly Order[]>(ORDERS);
  const [view, setView] = useState<ViewKind>('table');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterOn, setFilterOn] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [endReady, setEndReady] = useState(false);

  const steps: TourStep[] = useMemo(
    () => [
      { target: 'view-kanban', hint: texts.hints.kanban },
      { target: 'view-table', hint: texts.hints.table },
      { target: 'filter', hint: texts.hints.filter },
      { target: 'filter-option', hint: texts.hints.filterOption },
      { target: 'row', hint: texts.hints.row },
    ],
    [texts]
  );
  const guide = useGuide(steps);

  const visible = useMemo(() => (filterOn ? orders.filter((o) => o.status === 'late') : orders), [orders, filterOn]);
  const { columns, rows } = useMemo(() => ordersGrid(locale, visible), [locale, visible]);
  const opened = orders.find((o) => o.id === openId);

  const selectView = (next: ViewKind) => {
    setView(next);
    guide.reach(`view-${next}`);
  };
  const openFilter = useCallback(
    (open: boolean) => {
      setFilterOpen(open);
      if (open) guide.reach('filter');
    },
    [guide]
  );
  const applyFilter = () => {
    setFilterOn(true);
    setFilterOpen(false);
    guide.reach('filter-option');
  };
  const open = (id: number) => {
    setOpenId(id);
    guide.reach('row');
  };
  const close = useCallback(() => setOpenId(null), []);
  const move = (id: number, status: StatusKey) => {
    const order = orders.find((o) => o.id === id);
    if (!order || order.status === status) return;
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
    setAnnouncement(fill(texts.moved, { product: order.product, status: words.statuses[status] }));
  };

  // The end card waits a moment so the record sheet can be seen, or for it to be closed.
  useEffect(() => {
    if (!guide.done) return;
    if (openId === null) return setEndReady(true);
    const timer = window.setTimeout(() => setEndReady(true), END_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [guide.done, openId]);

  return (
    <div className="relative flex h-full flex-col">
      <AppChrome segments={[BASE_NAME, words.tables.orders]} typeColor="var(--resource-table)" />
      <ViewBar
        texts={texts}
        view={view}
        onView={selectView}
        filterOpen={filterOpen}
        filterOn={filterOn}
        onFilterOpen={openFilter}
        onApplyFilter={applyFilter}
        fieldLabel={words.fields.status}
        statusLabel={words.statuses.late}
        statusColor={STATUS_COLOR.late}
      />
      <div className="relative min-h-0 flex-1 border-t">
        {view === 'table' ? (
          <Grid
            columns={columns}
            rows={rows}
            footer={fill(texts.records, { count: rows.length })}
            onOpenRow={(row) => open(Number(row.id))}
            openLabel={(row) => fill(texts.openRow, { client: String(row.client) })}
            rowTour={(_, index) => (index === 0 ? 'row' : undefined)}
          />
        ) : (
          <Kanban locale={locale} texts={texts} words={words} orders={visible} onMove={move} onExpand={open} />
        )}
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      {opened && <RecordPanel order={opened} texts={texts} onClose={close} />}
      {!guide.done && <GuideHint guide={guide} />}
      {guide.done && endReady && <EndCard title={texts.end.title} text={texts.end.text} />}
    </div>
  );
}
