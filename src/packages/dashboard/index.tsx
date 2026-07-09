'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { FORMATION_WORKSPACE_PATH, GETTING_STARTED_PATH } from '@/config/routes';
import type { FormationCase } from '@/model/formation';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchFormationCasesThunk, openFormationCaseThunk } from '@/store/thunks';
import { DashboardHeader } from './dashboard-header';

/**
 * Dashboard — nonprofits table and continue formation work.
 */
export const DashboardPage = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const formationCases = useAppSelector((s) => s.formationCases);
  const dashboardBuilder = useAppSelector((s) => s.dashboardBuilder);
  const { isLoading, lastError } = dashboardBuilder;

  const nonprofits = useMemo(
    () => Object.values(formationCases).sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
    [formationCases],
  );

  useEffect(() => {
    void dispatch(fetchFormationCasesThunk());
  }, [dispatch]);

  useEffect(() => {
    if (!isLoading && !lastError && nonprofits.length === 0) {
      router.replace(GETTING_STARTED_PATH);
    }
  }, [isLoading, lastError, nonprofits.length, router]);

  const handleOpen = async (id: string) => {
    const code = await dispatch(openFormationCaseThunk(id));
    if (code === 200) {
      router.push(FORMATION_WORKSPACE_PATH);
    }
  };

  if (!isLoading && !lastError && nonprofits.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <DashboardHeader />

      {lastError ? <p className={styles.error}>{lastError}</p> : null}
      {isLoading ? <p className={styles.muted}>Loading…</p> : null}

      {!isLoading && nonprofits.length > 0 ? (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Name</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th}>IRS exemption</th>
                <th className={styles.th}>Updated</th>
                <th className={styles.thAction}>Action</th>
              </tr>
            </thead>
            <tbody>
              {nonprofits.map((row) => (
                <NonprofitTableRow key={row.id} row={row} onOpen={(id) => void handleOpen(id)} />
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
};

type NonprofitTableRowProps = {
  row: FormationCase;
  onOpen: (id: string) => void;
};

const NonprofitTableRow = ({ row, onOpen }: NonprofitTableRowProps) => {
  const name = row.working_name || row.legal_name || 'Unnamed';
  return (
    <tr className={styles.tr}>
      <td className={styles.td}>{name}</td>
      <td className={styles.td}>{row.status.replace(/_/g, ' ')}</td>
      <td className={styles.td}>{row.irs_exemption_status.replace(/_/g, ' ')}</td>
      <td className={styles.td}>{new Date(row.updated_at).toLocaleDateString()}</td>
      <td className={styles.tdAction}>
        <button type="button" className={styles.openButton} onClick={() => onOpen(row.id)}>
          Open
        </button>
      </td>
    </tr>
  );
};

const styles = {
  section: `flex flex-col gap-4`,
  error: `text-sm text-red-600`,
  muted: `text-sm text-slate-500`,
  tableWrap: `overflow-x-auto rounded-lg border border-gray-200 bg-white`,
  table: `w-full min-w-[640px] border-collapse text-left text-sm`,
  th: `border-b border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium uppercase tracking-wide text-gray-500`,
  thAction: `border-b border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium uppercase tracking-wide text-gray-500 text-right`,
  tr: `border-b border-gray-100 last:border-b-0 hover:bg-gray-50`,
  td: `px-3 py-2.5 text-gray-800`,
  tdAction: `px-3 py-2.5 text-right`,
  openButton: `rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700`,
};
