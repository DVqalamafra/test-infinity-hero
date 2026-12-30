/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { ComicFace } from './types';
import { Panel } from './Panel';

interface BookProps {
    comicFaces: ComicFace[];
    currentSheetIndex: number;
    isStarted: boolean;
    isSetupVisible: boolean;
    onSheetClick: (index: number) => void;
    onChoice: (pageIndex: number, choice: string) => void;
    onOpenBook: () => void;
    onDownload: () => void;
    onReset: () => void;
}

export const Book: React.FC<BookProps> = (props) => {
    const sheetsToRender: { front?: ComicFace; back?: ComicFace }[] = [];
    if (props.comicFaces.length > 0) {
        const sorted = [...props.comicFaces].sort((a, b) => (a.pageIndex || 0) - (b.pageIndex || 0));
        const maxPage = Math.max(...sorted.map(f => f.pageIndex || 0));
        sheetsToRender.push({
            front: sorted.find(f => f.pageIndex === 0) || sorted[0],
            back: sorted.find(f => f.pageIndex === 1),
        });
        for (let i = 2; i <= maxPage; i += 2) {
            sheetsToRender.push({
                front: sorted.find(f => f.pageIndex === i),
                back: sorted.find(f => f.pageIndex === i + 1),
            });
        }
    } else if (props.isSetupVisible) {
        sheetsToRender.push({ front: undefined, back: undefined });
    }

    const totalSheets = sheetsToRender.length;
    const isBackClosed = totalSheets > 0 && props.currentSheetIndex >= totalSheets;

    const bookStyle: React.CSSProperties | undefined = props.isSetupVisible
        ? { transform: 'translateZ(-600px) translateY(-100px) rotateX(20deg) scale(0.9)', filter: 'blur(6px) brightness(0.7)', pointerEvents: 'none' }
        : isBackClosed
            ? { transform: 'translateX(var(--page-width))' }
            : undefined;

    return (
        <div
            className={`book ${props.currentSheetIndex > 0 && !isBackClosed ? 'opened' : ''} transition-all duration-1000 ease-in-out`}
            style={bookStyle}
        >
          {sheetsToRender.map((sheet, i) => (
              <div
                  key={i}
                  className={`paper ${i < props.currentSheetIndex ? 'flipped' : ''}`}
                  style={{ zIndex: i < props.currentSheetIndex ? i : sheetsToRender.length - i }}
                  onClick={() => props.onSheetClick(i)}
              >
                  <div className="front">
                      <Panel
                          face={sheet.front}
                          allFaces={props.comicFaces}
                          isStarted={props.isStarted}
                          onChoice={props.onChoice}
                          onOpenBook={props.onOpenBook}
                          onDownload={props.onDownload}
                          onReset={props.onReset}
                      />
                  </div>
                  <div className="back">
                      <Panel
                          face={sheet.back}
                          allFaces={props.comicFaces}
                          isStarted={props.isStarted}
                          onChoice={props.onChoice}
                          onOpenBook={props.onOpenBook}
                          onDownload={props.onDownload}
                          onReset={props.onReset}
                      />
                  </div>
              </div>
          ))}
      </div>
    );
}
