import test from 'node:test';
import assert from 'node:assert/strict';
import { COMIC_STRIP_HASH, isComicStripHash, buildComicStripPageUrl } from './comicStripRoute';

test('isComicStripHash matches the comic strip hash case-insensitively and ignores whitespace', () => {
  assert.equal(isComicStripHash(COMIC_STRIP_HASH), true);
  assert.equal(isComicStripHash('  #COMIC-STRIP  '), true);
  assert.equal(isComicStripHash('#other'), false);
  assert.equal(isComicStripHash(''), false);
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
