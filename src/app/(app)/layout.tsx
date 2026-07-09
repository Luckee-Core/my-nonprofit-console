'use client';

import { AppLayout } from '@/components/AppLayout';

/**
 * App chrome for all authenticated/operator routes (sidebar + breadcrumbs).
 */
export default function AppRouteLayout({ children }: { children: React.ReactNode }) {
  return <AppLayout>{children}</AppLayout>;
}
