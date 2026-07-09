'use client';

import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { loadAiExchangeCostsThunk } from '@/store/thunks';

/**
 * AI costs — aggregated exchange_table_registry rows.
 */
export const AiCostsPage = () => {
  const dispatch = useAppDispatch();
  const aiExchangeCosts = useAppSelector((s) => s.aiExchangeCosts);
  const aiExchangeCostsBuilder = useAppSelector((s) => s.aiExchangeCostsBuilder);

  const rows = useMemo(
    () =>
      Object.values(aiExchangeCosts).sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)),
    [aiExchangeCosts],
  );

  useEffect(() => {
    void dispatch(loadAiExchangeCostsThunk({ limit: 100 }));
  }, [dispatch]);

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>AI Costs</h1>
      <p className={styles.lead}>
        Token usage across field Generate and formation studio exchanges (estimated USD).
      </p>

      {aiExchangeCostsBuilder.isLoading ? <p className={styles.muted}>Loading…</p> : null}
      {aiExchangeCostsBuilder.lastError ? (
        <p className={styles.error}>{aiExchangeCostsBuilder.lastError}</p>
      ) : null}

      <p className={styles.summary}>
        {aiExchangeCostsBuilder.totalEstimatedCostUsd.toFixed(6)} USD estimated · {rows.length}{' '}
        exchanges
      </p>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>When</th>
              <th className={styles.th}>Flow</th>
              <th className={styles.th}>Context</th>
              <th className={styles.th}>Model</th>
              <th className={styles.th}>Tokens</th>
              <th className={styles.th}>Est. USD</th>
              <th className={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.exchangeId} className={styles.tr}>
                <td className={styles.td}>
                  {row.occurredAt ? new Date(row.occurredAt).toLocaleString() : '—'}
                </td>
                <td className={styles.td}>{row.flowLabel}</td>
                <td className={styles.td}>{row.contextLabel}</td>
                <td className={styles.td}>{row.modelUsed ?? '—'}</td>
                <td className={styles.td}>
                  {(row.inputTokens ?? 0) + (row.outputTokens ?? 0)}
                </td>
                <td className={styles.td}>{row.estimatedCostUsd.toFixed(6)}</td>
                <td className={styles.td}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const styles = {
  section: `flex flex-col gap-4`,
  title: `text-2xl font-semibold text-slate-900`,
  lead: `text-slate-600`,
  summary: `text-sm font-medium text-slate-700`,
  muted: `text-sm text-slate-500`,
  error: `text-sm text-red-600`,
  tableWrap: `overflow-x-auto rounded-lg border border-gray-200 bg-white`,
  table: `w-full min-w-[800px] border-collapse text-left text-sm`,
  th: `border-b border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium uppercase tracking-wide text-gray-500`,
  tr: `border-b border-gray-100 last:border-b-0`,
  td: `px-3 py-2 text-gray-800`,
};
