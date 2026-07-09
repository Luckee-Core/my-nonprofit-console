'use client';

import { useEffect } from 'react';
import { AiPromptDetailPage } from '@/packages/ai-prompt-detail-page';
import { useAppDispatch, useAppSelector } from '@/store';
import { BreadcrumbBuilderActions } from '@/store/builders/breadcrumbBuilder';

export default function Page() {
  const dispatch = useAppDispatch();
  const currentAiPrompt = useAppSelector((s) => s.currentAiPrompt);

  useEffect(() => {
    const label = currentAiPrompt.name || currentAiPrompt.flow || 'Prompt';
    if (!currentAiPrompt.id) {
      return;
    }
    dispatch(BreadcrumbBuilderActions.setTrailingItems([{ label }]));
  }, [currentAiPrompt.id, currentAiPrompt.name, currentAiPrompt.flow, dispatch]);

  return (
    <div className="p-6 lg:p-8">
      <AiPromptDetailPage />
    </div>
  );
}
