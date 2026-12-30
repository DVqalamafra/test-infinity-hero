/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const COMIC_STRIP_HASH = '#comic-strip';
export const BOOK_HASH = '#book';

export function isComicStripHash(hash: string): boolean {
  return hash.trim().toLowerCase() === COMIC_STRIP_HASH;
}

export function isBookHash(hash: string): boolean {
  return hash.trim().toLowerCase() === BOOK_HASH;
}

export function buildComicStripPageUrl(origin: string, pathname: string): string {
  const safePath = pathname || '/';
  return `${origin}${safePath}${COMIC_STRIP_HASH}`;
}

export function getSheetCount(totalFaces: number): number {
  if (totalFaces <= 0) return 0;
  return Math.ceil(totalFaces / 2);
}

export function getFrontPageIndexForSheet(sheetIndex: number): number {
  return sheetIndex === 0 ? 0 : sheetIndex * 2;
}

export function getSpreadLabel(sheetIndex: number, totalSheets: number): string {
  if (sheetIndex <= 0) return 'جلد کمیک';
  if (sheetIndex >= totalSheets) return 'پشت جلد';
  const leftPage = sheetIndex * 2 - 1;
  const rightPage = sheetIndex * 2;
  return `صفحه ${leftPage} و ${rightPage}`;
}
