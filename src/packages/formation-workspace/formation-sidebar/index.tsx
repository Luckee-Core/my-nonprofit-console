'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  FORMATION_FACTS_PATH,
  FORMATION_WORKSPACE_PATH,
} from '@/config/routes';
import {
  STEP_WORKSPACE_REGISTRY,
  type WorkspaceNavKey,
} from '@/model/formation-workspace';
import { useAppDispatch, useAppSelector } from '@/store';
import { openFormationCaseThunk, setFormationWorkspaceNavThunk } from '@/store/thunks';

const statusDotClass: Record<string, string> = {
  not_started: `bg-slate-300`,
  in_progress: `bg-amber-400`,
  complete: `bg-emerald-500`,
  skipped: `bg-slate-200`,
};

/**
 * Nested formation rail — case switcher + Facts + checklist steps with status dots.
 */
export const FormationSidebar = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const formationCases = useAppSelector((s) => s.formationCases);
  const currentFormationCase = useAppSelector((s) => s.currentFormationCase);
  const formationChecklistSteps = useAppSelector((s) => s.formationChecklistSteps);
  const formationCaseStepStatus = useAppSelector((s) => s.formationCaseStepStatus);
  const formationWorkspaceBuilder = useAppSelector((s) => s.formationWorkspaceBuilder);
  const { activeNavKey } = formationWorkspaceBuilder;

  const nonprofits = useMemo(
    () => Object.values(formationCases).sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
    [formationCases],
  );

  const statusByStepKey = useMemo(() => {
    const stepIdToKey = Object.fromEntries(
      Object.values(formationChecklistSteps).map((s) => [s.id, s.step_key]),
    );
    const map: Record<string, string> = {};
    for (const row of Object.values(formationCaseStepStatus)) {
      if (row.formation_case_id !== currentFormationCase.id) {
        continue;
      }
      const key = stepIdToKey[row.checklist_step_id];
      if (key) {
        map[key] = row.status;
      }
    }
    return map;
  }, [formationCaseStepStatus, formationChecklistSteps, currentFormationCase.id]);

  const handleCaseChange = async (id: string) => {
    if (id === currentFormationCase.id) {
      return;
    }
    const code = await dispatch(openFormationCaseThunk(id));
    if (code === 200) {
      router.push(FORMATION_WORKSPACE_PATH);
    }
  };

  const navigate = (navKey: WorkspaceNavKey) => {
    dispatch(setFormationWorkspaceNavThunk(navKey));
    if (navKey === 'facts') {
      router.push(FORMATION_FACTS_PATH);
      return;
    }
    router.push(FORMATION_WORKSPACE_PATH);
  };

  return (
    <aside className={styles.aside}>
      <div className={styles.section}>
        <p className={styles.sectionLabel}>Nonprofit</p>
        <select
          className={styles.select}
          value={currentFormationCase.id}
          onChange={(e) => void handleCaseChange(e.target.value)}
        >
          {nonprofits.map((row) => (
            <option key={row.id} value={row.id}>
              {row.working_name || row.legal_name || 'Untitled'}
            </option>
          ))}
        </select>
      </div>

      <nav className={styles.nav}>
        {STEP_WORKSPACE_REGISTRY.map((item) => {
          const status = item.stepKey ? statusByStepKey[item.stepKey] ?? 'not_started' : null;
          const isActive = activeNavKey === item.navKey;
          return (
            <button
              key={item.navKey}
              type="button"
              className={isActive ? styles.navItemActive : styles.navItem}
              onClick={() => navigate(item.navKey)}
            >
              <span className={styles.navTitle}>{item.title}</span>
              {status ? (
                <span
                  className={`${styles.statusDot} ${statusDotClass[status] ?? statusDotClass.not_started}`}
                />
              ) : null}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const styles = {
  aside: `flex h-full w-[220px] shrink-0 flex-col border-r border-gray-200 bg-white`,
  section: `border-b border-gray-200 p-3`,
  sectionLabel: `text-[10px] font-medium uppercase tracking-wide text-gray-500`,
  select: `mt-1.5 w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs text-gray-800`,
  nav: `flex flex-1 flex-col gap-0.5 overflow-y-auto p-2`,
  navItem: `flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900`,
  navItemActive: `flex w-full items-center justify-between rounded-md bg-blue-50 px-2 py-1.5 text-left text-xs font-medium text-blue-700`,
  navTitle: `truncate pr-2`,
  statusDot: `h-1.5 w-1.5 shrink-0 rounded-full`,
};
