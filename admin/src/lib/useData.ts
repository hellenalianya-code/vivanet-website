import { useCallback, useEffect, useRef, useState } from 'react';
import { db, type ListOptions } from './api';
import type { TableMap, TableName } from './types';

/** Loads a table and keeps it in state; `patch` updates one row locally and on the server. */
export function useTable<T extends TableName>(table: T, opts: ListOptions = {}) {
  const [rows, setRows] = useState<TableMap[T][]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const key = JSON.stringify(opts);
  const optsRef = useRef(opts);
  optsRef.current = opts;

  const reload = useCallback(async () => {
    setLoading(true);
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
    reload();
  }, [reload, key]);

  const patch = useCallback(
    async (id: string | number, change: Partial<TableMap[T]>) => {
      setRows((rs) => rs.map((r) => ((r as { id: unknown }).id === id ? { ...r, ...change } : r)));
      try {
        const saved = await db.update(table, id, change);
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
      setRows((rs) => [saved, ...rs]);
      return saved;
    },
    [table],
  );

  const remove = useCallback(
    async (id: string | number) => {
      setRows((rs) => rs.filter((r) => (r as { id: unknown }).id !== id));
      await db.remove(table, id);
    },
    [table],
  );

  return { rows, setRows, loading, error, reload, patch, add, remove };
}
