/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const COMIC_STRIP_HASH = '#comic-strip';

export function isComicStripHash(hash: string): boolean {
  return hash.trim().toLowerCase() === COMIC_STRIP_HASH;
}

export function buildComicStripPageUrl(origin: string, pathname: string): string {
  const safePath = pathname || '/';
  return `${origin}${safePath}${COMIC_STRIP_HASH}`;
}
