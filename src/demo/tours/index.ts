import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { TourId } from '../context';
import { READY as base } from './base/ready';
import { READY as chat } from './chat/ready';
import { READY as agents } from './agents/ready';
import { READY as map } from './map/ready';

/**
 * The four tours, in tab order. Each lives in its own folder (Tour.tsx, its
 * words, its data) and is loaded when its tab is opened. A tour shows only
 * once its folder's `READY` is true, so tours can ship one at a time.
 */
export interface TourEntry {
  id: TourId;
  Component: LazyExoticComponent<ComponentType>;
}

const ALL: Array<TourEntry & { ready: boolean }> = [
  { id: 'base', ready: base, Component: lazy(() => import('./base/Tour')) },
  { id: 'chat', ready: chat, Component: lazy(() => import('./chat/Tour')) },
  { id: 'agents', ready: agents, Component: lazy(() => import('./agents/Tour')) },
  { id: 'map', ready: map, Component: lazy(() => import('./map/Tour')) },
];

export const TOURS: TourEntry[] = ALL.filter((tour) => tour.ready);
