'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FORMATION_FACTS_PATH, FORMATION_WORKSPACE_PATH } from '@/config/routes';
import {
  getDefaultWorkspaceNavKey,
  getStepWorkspaceConfig,
} from '@/model/formation-workspace';
import { FormationDetailGuard } from '@/packages/formation-detail-page/shared/formation-detail-guard';
import { useAppDispatch, useAppSelector } from '@/store';
import { BreadcrumbBuilderActions } from '@/store/builders/breadcrumbBuilder';
import { FormationWorkspaceBuilderActions } from '@/store/builders/formationWorkspaceBuilder';
import { setFormationWorkspaceNavThunk } from '@/store/thunks';
import { FormationSidebar } from './formation-sidebar';
import { FactsPane } from './facts-pane';
import { WorkspacePane } from './workspace-pane';

type FormationWorkspaceShellProps = {
  children?: React.ReactNode;
};

/**
 * Two-column formation workspace — nested rail + main pane inside AppLayout.
 */
export const FormationWorkspaceShell = ({ children }: FormationWorkspaceShellProps) => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const formationWorkspaceBuilder = useAppSelector((s) => s.formationWorkspaceBuilder);
  const currentFormationCase = useAppSelector((s) => s.currentFormationCase);

  useEffect(() => {
    if (pathname === FORMATION_FACTS_PATH) {
      dispatch(FormationWorkspaceBuilderActions.setFormationWorkspaceNavKey('facts'));
      return;
    }
    if (pathname === FORMATION_WORKSPACE_PATH && formationWorkspaceBuilder.activeNavKey === 'facts') {
      dispatch(setFormationWorkspaceNavThunk(getDefaultWorkspaceNavKey()));
    }
  }, [pathname, dispatch, formationWorkspaceBuilder.activeNavKey]);

  useEffect(() => {
    if (!currentFormationCase.id) {
      return;
    }
    const caseLabel =
      currentFormationCase.working_name || currentFormationCase.legal_name || 'Untitled';
    const stepConfig = getStepWorkspaceConfig(formationWorkspaceBuilder.activeNavKey);
    const stepLabel = stepConfig?.title ?? 'Workspace';
    dispatch(
      BreadcrumbBuilderActions.setTrailingItems([
        { label: caseLabel, href: FORMATION_WORKSPACE_PATH },
        { label: stepLabel },
      ]),
    );
  }, [
    currentFormationCase.id,
    currentFormationCase.working_name,
    currentFormationCase.legal_name,
    formationWorkspaceBuilder.activeNavKey,
    dispatch,
  ]);

  const showFacts = pathname === FORMATION_FACTS_PATH || formationWorkspaceBuilder.activeNavKey === 'facts';

  return (
    <FormationDetailGuard>
      <div className={styles.layout}>
        <FormationSidebar />
        <div className={styles.main}>
          {children}
          {showFacts ? <FactsPane /> : null}
          {pathname === FORMATION_WORKSPACE_PATH ? <WorkspacePane /> : null}
        </div>
      </div>
    </FormationDetailGuard>
  );
};

const styles = {
  layout: `flex h-full min-h-0 w-full`,
  main: `flex-1 overflow-y-auto p-6 lg:p-8`,
};
