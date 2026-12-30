/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import sampleComicStrip from './src/assets/images/sample_comic_strip_1798652823652.jpg';
import { COMIC_STRIP_HASH, isComicStripHash, buildComicStripPageUrl } from './comicStripRoute';

export { COMIC_STRIP_HASH, isComicStripHash, buildComicStripPageUrl };
export const COMIC_STRIP_IMAGE_URL = sampleComicStrip;

interface ComicStripCardProps {
  onOpen: () => void;
}

export const ComicStripCard: React.FC<ComicStripCardProps> = ({ onOpen }) => {
  return (
    <div
      className="mt-4 bg-blue-50 border-4 border-black p-2.5 flex flex-col sm:flex-row items-center gap-3 shadow-[4px_4px_0px_rgba(0,0,0,0.85)]"
      dir="rtl"
    >
      <a
        href={COMIC_STRIP_HASH}
        onClick={(e) => {
          e.preventDefault();
          onOpen();
        }}
        className="shrink-0 block border-2 border-black overflow-hidden bg-white shadow-[2px_2px_0px_#000] hover:scale-[1.03] transition-transform"
        aria-label="مشاهده تصویر کمیک استریپ"
      >
        <img
          src={COMIC_STRIP_IMAGE_URL}
          alt="کمیک استریپ چهارپنلی قهرمان جوان و ربات"
          referrerPolicy="no-referrer"
          className="w-32 object-cover block"
          style={{ height: '72px' }}
        />
      </a>

      <div className="flex-1 text-center sm:text-right min-w-0">
        <div className="font-comic text-sm text-red-600 tracking-wider uppercase leading-none mb-1" dir="ltr">
          FEATURED COMIC STRIP
        </div>
        <p className="font-sans text-sm font-bold text-black leading-snug">
          کمیک استریپ چهارپنلی جدید آماده است!
        </p>
      </div>

      <a
        href={COMIC_STRIP_HASH}
        onClick={(e) => {
          e.preventDefault();
          onOpen();
        }}
        className="comic-btn shrink-0 bg-yellow-400 text-black text-base px-4 py-2 hover:bg-yellow-300 font-sans font-bold tracking-normal whitespace-nowrap"
      >
        نمایش کمیک استریپ
      </a>
    </div>
  );
};

interface ComicStripViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ComicStripViewer: React.FC<ComicStripViewerProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== 'undefined'
      ? buildComicStripPageUrl(window.location.origin, window.location.pathname)
      : COMIC_STRIP_HASH;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="نمایش کمیک استریپ"
      className="fixed inset-0 z-[500] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-white border-[6px] border-black shadow-[12px_12px_0px_rgba(0,0,0,0.9)] p-4 md:p-6"
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 mb-4 border-b-4 border-black pb-3">
          <div className="flex items-center gap-3">
            <span className="font-comic text-2xl md:text-3xl text-red-600 tracking-wide uppercase" dir="ltr">
              COMIC STRIP
            </span>
            <h2 className="font-sans text-lg md:text-xl font-bold text-black">
              پیش‌نمایش کمیک استریپ
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پیش‌نمایش"
            className="comic-btn bg-red-600 text-white px-4 py-1 text-base font-sans font-bold tracking-normal hover:bg-red-500"
          >
            بستن ✕
          </button>
        </div>

        <div className="bg-neutral-950 border-4 border-black p-2 flex items-center justify-center">
          <img
            src={COMIC_STRIP_IMAGE_URL}
            alt="کمیک استریپ چهارپنلی با افکت‌های WHOOSH و ZAP و POW"
            referrerPolicy="no-referrer"
            className="w-full max-h-[65vh] object-contain block"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={COMIC_STRIP_IMAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn bg-blue-500 text-white px-4 py-2 text-sm font-sans font-bold tracking-normal hover:bg-blue-400"
            >
              باز کردن تصویر در تب جدید
            </a>
            <a
              href={COMIC_STRIP_IMAGE_URL}
              download="infinite-heroes-comic-strip.jpg"
              className="comic-btn bg-green-500 text-white px-4 py-2 text-sm font-sans font-bold tracking-normal hover:bg-green-400"
            >
              دانلود تصویر
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="comic-btn bg-yellow-400 text-black px-4 py-2 text-sm font-sans font-bold tracking-normal hover:bg-yellow-300"
            >
              {copied ? 'لینک کپی شد!' : 'کپی لینک نمایش'}
            </button>
          </div>

          <span className="font-mono text-xs text-gray-600 break-all" dir="ltr">
            {COMIC_STRIP_HASH}
          </span>
        </div>
      </div>
    </div>
  );
};
