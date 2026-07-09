'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect, useMemo, useState } from 'react';
import { AppLayoutHeader, type AppLayoutBreadcrumb } from '@/components/app-layout-header';
import { getNavigationLinks } from '@/components/navigation';
import { pathnameMatchesActivePathPrefix } from '@/components/navigation/pathname-matches-active-path-prefix';
import { AppSidebar } from '@/components/sidebar';
import { useAppDispatch, useAppSelector } from '@/store';
import { BreadcrumbBuilderActions } from '@/store/builders/breadcrumbBuilder';
import { resolveDetailRouteBreadcrumbTrail } from '@/utils/navigation/resolve-detail-route-breadcrumb-trail';
import {
  FORMATION_FACTS_PATH,
  FORMATION_WORKSPACE_PATH,
} from '@/config/routes';

type AppLayoutProps = {
  children: React.ReactNode;
  fullWidth?: boolean;
  breadcrumbs?: AppLayoutBreadcrumb[];
};

const isFormationWorkspacePath = (pathname: string) =>
  pathname === FORMATION_WORKSPACE_PATH || pathname === FORMATION_FACTS_PATH;

/**
 * Dashboard shell — left sidebar + breadcrumb header + scrollable main.
 */
export const AppLayout = ({
  children,
  fullWidth = false,
  breadcrumbs = [],
}: AppLayoutProps) => {
  const dispatch = useAppDispatch();
  const trailingBreadcrumbItems = useAppSelector((state) => state.breadcrumbBuilder.trailingItems);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const pathname = usePathname();

  const useFullWidth = fullWidth || isFormationWorkspacePath(pathname);

  useLayoutEffect(() => {
    dispatch(BreadcrumbBuilderActions.reset());
  }, [dispatch, pathname]);

  const navigationLinks = useMemo(() => getNavigationLinks(), []);

  const activeNavigationLink = useMemo(
    () =>
      navigationLinks.find((link) => {
        if (link.activePathPrefix) {
          return pathnameMatchesActivePathPrefix(pathname, link.activePathPrefix);
        }
        if (link.href === pathname) return true;
        if (pathname.startsWith(`${link.href}/`)) return true;
        return (link.children ?? []).some(
          (child) => child.href === pathname || pathname.startsWith(`${child.href}/`),
        );
      }),
    [navigationLinks, pathname],
  );

  const breadcrumbItems = useMemo(() => {
    const detailTrail = resolveDetailRouteBreadcrumbTrail(pathname);
    if (detailTrail) {
      return [...detailTrail, ...trailingBreadcrumbItems, ...breadcrumbs];
    }

    const base: AppLayoutBreadcrumb | null = activeNavigationLink
      ? { label: activeNavigationLink.name, href: activeNavigationLink.href }
      : null;

    const trail = [base, ...breadcrumbs, ...trailingBreadcrumbItems].filter(
      (item): item is AppLayoutBreadcrumb => item != null,
    );
    return trail;
  }, [pathname, activeNavigationLink, breadcrumbs, trailingBreadcrumbItems]);

  const handleToggleSidebar = () => {
    setIsSidebarVisible((prev) => !prev);
  };

  return (
    <div className={styles.appShell}>
      {isSidebarVisible ? <AppSidebar /> : null}
      <div className={styles.mainColumn}>
        <AppLayoutHeader
          isSidebarVisible={isSidebarVisible}
          onToggleSidebar={handleToggleSidebar}
          breadcrumbItems={breadcrumbItems}
        />
        <div className={useFullWidth ? styles.contentFullWidth : styles.contentStandard}>
          <div className={useFullWidth ? styles.innerFullWidth : styles.innerStandard}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  appShell: `flex h-screen overflow-hidden bg-gray-50`,
  mainColumn: `flex flex-1 flex-col overflow-hidden`,
  contentStandard: `flex-1 overflow-y-auto p-3 pb-12`,
  contentFullWidth: `flex min-h-0 flex-1 overflow-hidden`,
  innerStandard: `w-full`,
  innerFullWidth: `flex h-full min-h-0 w-full`,
};
