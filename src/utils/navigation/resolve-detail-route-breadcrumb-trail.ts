import type { AppLayoutBreadcrumb } from '@/components/app-layout-header/app-layout-breadcrumb';
import {
  AI_PROMPT_DETAIL_PATH,
  AI_PROMPTS_PATH,
  DASHBOARD_PATH,
  FORMATION_BOARD_MEMBER_DETAIL_PATH,
  FORMATION_FACTS_PATH,
  FORMATION_WORKSPACE_PATH,
} from '@/config/routes';

/**
 * Static parent crumbs for fixed detail routes that do not match sidebar href alone.
 */
export const resolveDetailRouteBreadcrumbTrail = (
  pathname: string,
): AppLayoutBreadcrumb[] | null => {
  if (
    pathname === FORMATION_WORKSPACE_PATH ||
    pathname === FORMATION_FACTS_PATH ||
    pathname === FORMATION_BOARD_MEMBER_DETAIL_PATH
  ) {
    return [{ label: 'Your Nonprofits', href: DASHBOARD_PATH }];
  }

  if (pathname === AI_PROMPT_DETAIL_PATH) {
    return [{ label: 'AI Prompts', href: AI_PROMPTS_PATH }];
  }

  return null;
};
