'use client';

import Link from 'next/link';
import type { AppLayoutBreadcrumb } from './app-layout-breadcrumb';

type AppLayoutHeaderProps = {
  isSidebarVisible: boolean;
  onToggleSidebar: () => void;
  breadcrumbItems: AppLayoutBreadcrumb[];
};

/**
 * Top bar with sidebar toggle and breadcrumb trail.
 */
export const AppLayoutHeader = ({
  isSidebarVisible,
  onToggleSidebar,
  breadcrumbItems,
}: AppLayoutHeaderProps) => {
  const toggleLabel = isSidebarVisible ? 'Hide sidebar' : 'Show sidebar';

  return (
    <header className={styles.header}>
      <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
        <ol className={styles.breadcrumbList}>
          <li className={styles.breadcrumbToggleItem}>
            <button
              type="button"
              onClick={onToggleSidebar}
              className={styles.toggleButton}
              aria-pressed={isSidebarVisible}
              aria-label={toggleLabel}
            >
              <span className={styles.toggleIcon} aria-hidden>
                <span className={styles.toggleIconBar} />
                <span className={styles.toggleIconBar} />
                <span className={styles.toggleIconBar} />
              </span>
            </button>
            {breadcrumbItems.length > 0 && (
              <span className={styles.breadcrumbSeparator} aria-hidden>
                /
              </span>
            )}
          </li>
          {breadcrumbItems.map((item, index) => (
            <li key={`${item.label}-${index}`} className={styles.breadcrumbItem}>
              {index > 0 && (
                <span className={styles.breadcrumbSeparator} aria-hidden>
                  /
                </span>
              )}
              {item.onSelect ? (
                <button type="button" onClick={item.onSelect} className={styles.breadcrumbLink}>
                  {item.label}
                </button>
              ) : item.href ? (
                <Link href={item.href} className={styles.breadcrumbLink}>
                  {item.label}
                </Link>
              ) : (
                <span className={styles.breadcrumbCurrent}>{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
};

const styles = {
  header: `flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-2.5`,
  breadcrumbNav: `flex flex-1 items-center overflow-visible`,
  breadcrumbList: `flex min-w-0 items-center gap-2 flex-wrap`,
  breadcrumbToggleItem: `flex items-center gap-2 text-xs text-gray-500`,
  toggleButton: `flex h-6 w-6 items-center justify-center rounded-md bg-transparent text-gray-700 hover:bg-gray-100 focus:outline-none cursor-pointer`,
  toggleIcon: `flex h-3 w-4 flex-col items-center justify-between`,
  toggleIconBar: `h-0.5 w-full rounded-full bg-gray-700`,
  breadcrumbSeparator: `text-xs text-gray-400`,
  breadcrumbItem: `flex min-w-0 items-center gap-2 text-xs font-medium text-gray-600`,
  breadcrumbLink: `text-gray-600 hover:text-gray-900 focus:outline-none`,
  breadcrumbCurrent: `text-gray-900`,
};
