'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { LANDING_PATH } from '@/config/routes';
import { getNavigationLinks, type NavigationLink } from '@/components/navigation';
import { pathnameMatchesActivePathPrefix } from '@/components/navigation/pathname-matches-active-path-prefix';

const isLinkActive = (pathname: string, link: NavigationLink) => {
  if (link.activePathPrefix) {
    return pathnameMatchesActivePathPrefix(pathname, link.activePathPrefix);
  }
  if (link.href === '/') return pathname === '/';
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
};

/**
 * Persistent left app navigation (city-nonprofits-style light sidebar).
 */
export const AppSidebar = () => {
  const pathname = usePathname();
  const navigationLinks = useMemo(() => getNavigationLinks(), []);

  const resolveLinkClassName = (link: NavigationLink) => {
    const active = isLinkActive(pathname, link);
    return `${styles.menuButton} ${active ? styles.menuButtonActive : styles.menuButtonInactive}`;
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.inner}>
        <Link href={LANDING_PATH} className={styles.header}>
          <div className={styles.logoMark}>N</div>
          <span className={styles.logoText}>My Nonprofit</span>
        </Link>
        <nav className={styles.navigation}>
          <ul className={styles.menuList}>
            {navigationLinks.map((link) => (
              <li key={link.href} className={styles.menuItem}>
                <Link href={link.href} className={resolveLinkClassName(link)}>
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.disclaimer}>
          Drafts are for planning only — not legal advice. Have an attorney review before filing.
        </p>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: `relative flex h-screen w-[229px] shrink-0 flex-col border-r border-gray-200 bg-white overflow-y-auto`,
  inner: `flex h-full flex-1 flex-col gap-3 p-3`,
  header: `flex items-center gap-2 rounded-md bg-gray-50 px-2 py-3 hover:bg-gray-100`,
  logoMark: `flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-blue-600 text-white font-bold text-sm`,
  logoText: `text-sm font-semibold text-gray-800`,
  navigation: `flex-1 overflow-y-auto`,
  menuList: `flex flex-col gap-0.5`,
  menuItem: `group relative`,
  menuButton: `flex flex-1 items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 border-none bg-transparent cursor-pointer`,
  menuButtonActive: `bg-blue-50 text-blue-700`,
  menuButtonInactive: `bg-transparent`,
  disclaimer: `mt-auto border-t border-gray-100 pt-3 text-[10px] leading-snug text-gray-400`,
};
