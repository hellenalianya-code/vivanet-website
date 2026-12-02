import { useCallback, useEffect, useRef, useState } from 'react';
import { db, type ListOptions } from './api';
import type { TableMap, TableName } from './types';

/**
 * Rows already loaded this session, per table + query. Pages show these instantly when you come back
 * to them and refresh in the background, so moving around the admin doesn't wait on the server.
 */
const cache = new Map<string, unknown[]>();
const cacheKey = (table: string, key: string) => `${table}|${key}`;
/** Apply a change to every cached copy of a table (so other pages don't show stale rows). */
function updateCached(table: string, fn: (rows: unknown[]) => unknown[]) {
  for (const [k, v] of cache) if (k.startsWith(`${table}|`)) cache.set(k, fn(v));
}

/** Loads a table and keeps it in state; `patch` updates one row locally and on the server. */
export function useTable<T extends TableName>(table: T, opts: ListOptions = {}) {
  const key = JSON.stringify(opts);
  const ck = cacheKey(table, key);
  const [rows, setRowsState] = useState<TableMap[T][]>(() => (cache.get(ck) as TableMap[T][] | undefined) ?? []);
  const [loading, setLoading] = useState(!cache.has(ck));
  const [error, setError] = useState<string | null>(null);
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const ckRef = useRef(ck);
  ckRef.current = ck;

  /** Like setRows, but also keeps the session cache in step. */
  const setRows = useCallback((next: TableMap[T][] | ((rs: TableMap[T][]) => TableMap[T][])) => {
    setRowsState((rs) => {
      const v = typeof next === 'function' ? next(rs) : next;
      cache.set(ckRef.current, v);
      return v;
    });
  }, []);

  const reload = useCallback(async () => {
    if (!cache.has(ckRef.current)) setLoading(true);
    setError(null);
    try {
      setRows(await db.list(table, optsRef.current));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [table]);

  useEffect(() => {
    const cached = cache.get(ckRef.current) as TableMap[T][] | undefined;
    if (cached) setRowsState(cached);
    reload();
  }, [reload, key]);

  const patch = useCallback(
    async (id: string | number, change: Partial<TableMap[T]>) => {
      const apply = (next: (r: TableMap[T]) => TableMap[T]) => (rs: unknown[]) =>
        (rs as TableMap[T][]).map((r) => ((r as { id: unknown }).id === id ? next(r) : r));
      updateCached(table, apply((r) => ({ ...r, ...change })));
      setRows((rs) => rs.map((r) => ((r as { id: unknown }).id === id ? { ...r, ...change } : r)));
      try {
        const saved = await db.update(table, id, change);
        updateCached(table, apply(() => saved));
        setRows((rs) => rs.map((r) => ((r as { id: unknown }).id === id ? saved : r)));
      } catch (e) {
        setError((e as Error).message);
        reload();
      }
    },
    [table, reload],
  );

  const add = useCallback(
    async (row: Partial<TableMap[T]>) => {
      const saved = await db.insert(table, row);
      updateCached(table, (rs) => [saved, ...rs]);
      setRows((rs) => [saved, ...rs]);
      return saved;
    },
    [table],
  );

  const remove = useCallback(
    async (id: string | number) => {
      updateCached(table, (rs) => rs.filter((r) => (r as { id: unknown }).id !== id));
      setRows((rs) => rs.filter((r) => (r as { id: unknown }).id !== id));
      await db.remove(table, id);
    },
    [table],
  );

  /** Remove a row everywhere after it was deleted on the server (e.g. "Not interested"). */
  const forget = useCallback(
    (id: string | number) => {
      updateCached(table, (rs) => rs.filter((r) => (r as { id: unknown }).id !== id));
      setRows((rs) => rs.filter((r) => (r as { id: unknown }).id !== id));
    },
    [table, setRows],
  );

  return { rows, setRows, loading, error, reload, patch, add, remove, forget };
}
