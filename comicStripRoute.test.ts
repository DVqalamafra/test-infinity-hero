import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMIC_STRIP_HASH,
  BOOK_HASH,
  isComicStripHash,
  isBookHash,
  buildComicStripPageUrl,
  getSheetCount,
  getFrontPageIndexForSheet,
  getSpreadLabel,
} from './comicStripRoute';

test('isComicStripHash matches the comic strip hash case-insensitively and ignores whitespace', () => {
  assert.equal(isComicStripHash(COMIC_STRIP_HASH), true);
  assert.equal(isComicStripHash('  #COMIC-STRIP  '), true);
  assert.equal(isComicStripHash(BOOK_HASH), false);
  assert.equal(isComicStripHash(''), false);
});

test('isBookHash matches the book hash case-insensitively and ignores whitespace', () => {
  assert.equal(isBookHash(BOOK_HASH), true);
  assert.equal(isBookHash(' #BOOK '), true);
  assert.equal(isBookHash(COMIC_STRIP_HASH), false);
});

test('buildComicStripPageUrl appends the comic strip hash cleanly', () => {
  assert.equal(
    buildComicStripPageUrl('http://localhost:3000', '/'),
    'http://localhost:3000/#comic-strip'
  );
  assert.equal(
    buildComicStripPageUrl('https://example.app', ''),
    'https://example.app/#comic-strip'
  );
});

test('book sheet helpers map 6 pages to 3 sheets and accurate front page indices', () => {
  assert.equal(getSheetCount(6), 3);
  assert.equal(getSheetCount(0), 0);
  assert.equal(getFrontPageIndexForSheet(0), 0);
  assert.equal(getFrontPageIndexForSheet(1), 2);
  assert.equal(getFrontPageIndexForSheet(2), 4);
  assert.equal(getSpreadLabel(0, 3), 'جلد کمیک');
  assert.equal(getSpreadLabel(1, 3), 'صفحه 1 و 2');
  assert.equal(getSpreadLabel(2, 3), 'صفحه 3 و 4');
  assert.equal(getSpreadLabel(3, 3), 'پشت جلد');
});
