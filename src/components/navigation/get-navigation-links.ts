import {
  AI_COSTS_PATH,
  AI_PROMPT_DETAIL_PATH,
  AI_PROMPTS_PATH,
  API_DOCS_PATH,
  DASHBOARD_PATH,
  FORMATION_BOARD_MEMBER_DETAIL_PATH,
  FORMATION_FACTS_PATH,
  FORMATION_WORKSPACE_PATH,
} from '@/config/routes';

export type NavigationLink = {
  name: string;
  href: string;
  children?: NavigationLink[];
  /** Extra pathnames that should mark this link active (static detail routes). */
  activePathPrefix?: string | readonly string[];
};

/**
 * Global app sidebar links (single source of truth).
 * Setup and Get started stay reachable via landing / empty dashboard / header CTAs — not sidebar.
 */
export const getNavigationLinks = (): NavigationLink[] => [
  {
    name: 'Your Nonprofits',
    href: DASHBOARD_PATH,
    activePathPrefix: [
      DASHBOARD_PATH,
      FORMATION_WORKSPACE_PATH,
      FORMATION_FACTS_PATH,
      FORMATION_BOARD_MEMBER_DETAIL_PATH,
    ],
  },
  {
    name: 'AI Prompts',
    href: AI_PROMPTS_PATH,
    activePathPrefix: [AI_PROMPTS_PATH, AI_PROMPT_DETAIL_PATH],
  },
  { name: 'AI Costs', href: AI_COSTS_PATH },
  { name: 'API Docs', href: API_DOCS_PATH },
];
