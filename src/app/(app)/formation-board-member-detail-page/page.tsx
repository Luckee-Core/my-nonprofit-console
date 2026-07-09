'use client';

import { useEffect } from 'react';
import { FormationBoardMemberDetailPage } from '@/packages/formation-board-member-detail-page';
import { FormationDetailGuard } from '@/packages/formation-detail-page/shared/formation-detail-guard';
import { FORMATION_WORKSPACE_PATH } from '@/config/routes';
import { useAppDispatch, useAppSelector } from '@/store';
import { BreadcrumbBuilderActions } from '@/store/builders/breadcrumbBuilder';
import { setFormationWorkspaceNavThunk } from '@/store/thunks';

export default function Page() {
  const dispatch = useAppDispatch();
  const currentFormationCase = useAppSelector((s) => s.currentFormationCase);
  const currentFormationBoardMember = useAppSelector((s) => s.currentFormationBoardMember);

  useEffect(() => {
    dispatch(setFormationWorkspaceNavThunk('define_board'));
  }, [dispatch]);

  useEffect(() => {
    if (!currentFormationCase.id || !currentFormationBoardMember.id) {
      return;
    }
    const caseLabel =
      currentFormationCase.working_name || currentFormationCase.legal_name || 'Untitled';
    const memberLabel = currentFormationBoardMember.full_name || 'Board member';
    dispatch(
      BreadcrumbBuilderActions.setTrailingItems([
        { label: caseLabel, href: FORMATION_WORKSPACE_PATH },
        { label: 'Board', href: FORMATION_WORKSPACE_PATH },
        { label: memberLabel },
      ]),
    );
  }, [
    currentFormationCase.id,
    currentFormationCase.working_name,
    currentFormationCase.legal_name,
    currentFormationBoardMember.id,
    currentFormationBoardMember.full_name,
    dispatch,
  ]);

  return (
    <FormationDetailGuard>
      <div className="p-6 lg:p-8">
        <FormationBoardMemberDetailPage />
      </div>
    </FormationDetailGuard>
  );
}
