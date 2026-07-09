/**
 * Returns true when pathname matches an activePathPrefix value (exact or nested).
 */
export const pathnameMatchesActivePathPrefix = (
  pathname: string,
  activePathPrefix: string | readonly string[],
): boolean => {
  const prefixes = typeof activePathPrefix === 'string' ? [activePathPrefix] : activePathPrefix;
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
};
