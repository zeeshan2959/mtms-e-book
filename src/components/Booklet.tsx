import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SheetContent } from './BookSheets';

interface BookletProps {
  sheets: SheetContent[];
  spreadIndex: number;
  onChangeSpread: (next: number) => void;
  zoom: number;
}

export const Booklet: React.FC<BookletProps> = ({
  sheets,
  spreadIndex,
  onChangeSpread,
  zoom,
}) => {
  const totalSheets = sheets.length; // 6 sheets -> spreadIndex 0..6
  const containerRef = useRef<HTMLDivElement>(null);

  const [dragState, setDragState] = useState<{
    sheetIndex: number;
    direction: 'next' | 'prev';
    progress: number;
  } | null>(null);

  const dragRef = useRef<{
    active: boolean;
    sheetIndex: number;
    direction: 'next' | 'prev';
    startX: number;
    width: number;
    moved: boolean;
    progress: number;
  } | null>(null);

  // Subtle 3D studio tilt following pointer
  const [tilt, setTilt] = useState({ rx: 3.2, ry: 0 });

  const [transitioning, setTransitioning] = useState<{
    from: number;
    to: number;
    key: number;
  } | null>(null);
  const prevSpreadRef = useRef(spreadIndex);

  useEffect(() => {
    const from = prevSpreadRef.current;
    if (from !== spreadIndex) {
      setTransitioning({ from, to: spreadIndex, key: Date.now() });
      prevSpreadRef.current = spreadIndex;
      const maxDelta = Math.abs(spreadIndex - from);
      const timer = window.setTimeout(() => {
        setTransitioning(null);
      }, 940 + maxDelta * 75);
      return () => window.clearTimeout(timer);
    }
  }, [spreadIndex]);

  const handleStageMouseMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: 3.2 - ny * 4.2,
      ry: nx * 4.8,
    });
  }, []);

  const handleStageMouseLeave = useCallback(() => {
    setTilt({ rx: 3.2, ry: 0 });
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, side: 'left' | 'right') => {
      if ((e.target as HTMLElement).closest('button, a')) return;

      const rect = containerRef.current?.getBoundingClientRect();
      const pageWidth = rect ? rect.width / 2 : 520;

      if (side === 'right' && spreadIndex < totalSheets) {
        dragRef.current = {
          active: true,
          sheetIndex: spreadIndex,
          direction: 'next',
          startX: e.clientX,
          width: pageWidth,
          moved: false,
          progress: 0,
        };
      } else if (side === 'left' && spreadIndex > 0) {
        dragRef.current = {
          active: true,
          sheetIndex: spreadIndex - 1,
          direction: 'prev',
          startX: e.clientX,
          width: pageWidth,
          moved: false,
          progress: 0,
        };
      }
    },
    [spreadIndex, totalSheets]
  );

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || !drag.active) return;

      const dx = e.clientX - drag.startX;
      if (Math.abs(dx) > 6) {
        drag.moved = true;
      }
      if (!drag.moved) return;

      let progress = 0;
      if (drag.direction === 'next') {
        progress = Math.max(0, Math.min(1, -dx / (drag.width * 1.08)));
      } else {
        progress = Math.max(0, Math.min(1, dx / (drag.width * 1.08)));
      }

      drag.progress = progress;
      setDragState({
        sheetIndex: drag.sheetIndex,
        direction: drag.direction,
        progress,
      });
    };

    const handleUp = () => {
      const drag = dragRef.current;
      if (!drag || !drag.active) return;

      if (!drag.moved) {
        if (drag.direction === 'next') {
          onChangeSpread(Math.min(totalSheets, spreadIndex + 1));
        } else {
          onChangeSpread(Math.max(0, spreadIndex - 1));
        }
      } else if (drag.progress > 0.25) {
        if (drag.direction === 'next') {
          onChangeSpread(Math.min(totalSheets, spreadIndex + 1));
        } else {
          onChangeSpread(Math.max(0, spreadIndex - 1));
        }
      }

      dragRef.current = null;
      setDragState(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [onChangeSpread, spreadIndex, totalSheets]);

  const isClosedFront = spreadIndex === 0;
  const isClosedBack = spreadIndex === totalSheets;
  const isOpen = !isClosedFront && !isClosedBack;

  let bookShiftPercent = 0;
  if (isClosedFront) bookShiftPercent = -25;
  else if (isClosedBack) bookShiftPercent = 25;

  if (dragState) {
    if (isClosedFront && dragState.direction === 'next') {
      bookShiftPercent = -25 + dragState.progress * 25;
    } else if (isClosedBack && dragState.direction === 'prev') {
      bookShiftPercent = 25 - dragState.progress * 25;
    }
  }

  // Smooth continuous left & right stack counts (including during drag)
  const effectiveSpread = dragState
    ? dragState.direction === 'next'
      ? spreadIndex + dragState.progress
      : spreadIndex - dragState.progress
    : spreadIndex;

  const leftStackWidth = Math.round((effectiveSpread / totalSheets) * 16);
  const rightStackWidth = Math.round(((totalSheets - effectiveSpread) / totalSheets) * 16);

  const turnDir = transitioning
    ? transitioning.to > transitioning.from
      ? 'next'
      : 'prev'
    : null;

  return (
    <div
      className="booklet-viewport"
      onPointerMove={handleStageMouseMove}
      onPointerLeave={handleStageMouseLeave}
      style={{
        transform: `scale(${zoom}) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div
        ref={containerRef}
        className={`booklet-stage ${isClosedFront ? 'is-closed-front' : ''} ${
          isClosedBack ? 'is-closed-back' : ''
        } ${isOpen ? 'is-open' : ''} ${dragState ? 'is-stage-dragging' : ''}`}
        style={{
          transform: `translateX(${bookShiftPercent}%)`,
        }}
      >
        {/* Ambient drop shadow beneath the booklet */}
        <div
          className={`booklet-shadow ${
            isClosedFront || isClosedBack ? 'is-single' : 'is-double'
          }`}
        />

        {/* LEFT BOOK COVER BOARD (visible when left side has opened pages) */}
        <div
          className={`book-board board-left ${
            effectiveSpread > 0.08 ? 'is-visible' : ''
          }`}
        />

        {/* RIGHT BOOK COVER BOARD (visible when right side has unflipped pages) */}
        <div
          className={`book-board board-right ${
            effectiveSpread < totalSheets - 0.08 ? 'is-visible' : ''
          }`}
        />

        {/* LEFT FORE-EDGE (Book side paper thickness on left) */}
        <div
          className="book-fore-edge fore-left"
          style={{
            width: `${leftStackWidth}px`,
            opacity: leftStackWidth > 0 ? 1 : 0,
          }}
        />

        {/* RIGHT FORE-EDGE (Book side paper thickness on right) */}
        <div
          className="book-fore-edge fore-right"
          style={{
            width: `${rightStackWidth}px`,
            opacity: rightStackWidth > 0 ? 1 : 0,
          }}
        />

        {/* BOUND SPINE RIBBON (visible on left edge of closed front cover & right edge of closed back cover, and center joint when open) */}
        <div
          className={`book-spine-joint ${isOpen ? 'is-open-spine' : ''} ${
            isClosedFront ? 'is-closed-left-spine' : ''
          } ${isClosedBack ? 'is-closed-right-spine' : ''}`}
        />

        {/* Central physical spine gutter shadow when open */}
        <div className={`booklet-spine-crease ${isOpen ? 'is-visible' : ''}`} />

        {/* Sweeping cast shadow over the opposing page during click/auto flip */}
        {transitioning && turnDir && (
          <div
            key={transitioning.key}
            className={`spread-sweep-shadow sweep-${turnDir}`}
          />
        )}

        {/* Interactive invisible hit zones for clicking/dragging left & right pages */}
        {spreadIndex > 0 && (
          <div
            className="page-hit-zone hit-left"
            onPointerDown={(e) => handlePointerDown(e, 'left')}
            title="Previous page (Click or drag right)"
          >
            <div className="corner-peel corner-peel-left" />
          </div>
        )}
        {spreadIndex < totalSheets && (
          <div
            className="page-hit-zone hit-right"
            onPointerDown={(e) => handlePointerDown(e, 'right')}
            title="Next page (Click or drag left)"
          >
            <div className="corner-peel corner-peel-right" />
          </div>
        )}

        {/* Physical double-sided sheets stacked in 3D space */}
        {sheets.map((sheet, idx) => {
          const isFlipped = idx < spreadIndex;
          const isDragged = dragState?.sheetIndex === idx;

          let isTurning = false;
          let turningDirection: 'next' | 'prev' | null = null;
          let transitionDelay = '0ms';

          if (transitioning && !isDragged) {
            const minT = Math.min(transitioning.from, transitioning.to);
            const maxT = Math.max(transitioning.from, transitioning.to);
            if (idx >= minT && idx < maxT) {
              isTurning = true;
              turningDirection =
                transitioning.to > transitioning.from ? 'next' : 'prev';
              const step =
                transitioning.to > transitioning.from ? idx - minT : maxT - 1 - idx;
              transitionDelay = `${step * 75}ms`;
            }
          }

          let angle = isFlipped ? -180 : 0;
          if (isDragged && dragState) {
            angle =
              dragState.direction === 'next'
                ? -dragState.progress * 180
                : -180 + dragState.progress * 180;
          }

          let zIndex = isFlipped ? idx + 1 : totalSheets - idx + 1;
          if (isDragged) {
            zIndex = 70;
          } else if (isTurning) {
            const minT = Math.min(transitioning!.from, transitioning!.to);
            const maxT = Math.max(transitioning!.from, transitioning!.to);
            zIndex =
              turningDirection === 'next' ? 40 + (idx - minT) : 40 + (maxT - idx);
          }

          // Continuous drag lighting intensity & paper lift
          const normAngle = Math.abs(angle) / 180;
          const midTurnIntensity = Math.sin(normAngle * Math.PI);
          const dragLiftZ = isDragged ? Math.round(midTurnIntensity * 26) : 0;

          return (
            <div
              key={sheet.id}
              className={`book-sheet ${isFlipped ? 'is-flipped' : ''} ${
                isDragged ? 'is-dragging' : ''
              } ${isTurning ? `is-turning is-turning-${turningDirection}` : ''}`}
              style={{
                zIndex,
                transform: isDragged
                  ? `translateZ(${dragLiftZ}px) rotateY(${angle}deg)`
                  : `rotateY(${angle}deg)`,
                transitionDelay,
                ['--turn-delay' as string]: transitionDelay,
              }}
            >
              {/* FRONT FACE (Right side when unflipped) */}
              <div className="sheet-face sheet-front">
                <div className="sheet-curl-body">
                  {sheet.front}
                  <div className="sheet-spine-shadow shadow-front" />
                  <div
                    className="sheet-turn-shade"
                    style={
                      isDragged ? { opacity: midTurnIntensity * 0.44 } : undefined
                    }
                  />
                  <div
                    className="sheet-turn-sheen"
                    style={
                      isDragged ? { opacity: midTurnIntensity * 0.36 } : undefined
                    }
                  />
                  <div className="sheet-paper-edge edge-right" />
                </div>
              </div>

              {/* BACK FACE (Left side when flipped) */}
              <div className="sheet-face sheet-back">
                <div className="sheet-curl-body">
                  {sheet.back}
                  <div className="sheet-spine-shadow shadow-back" />
                  <div
                    className="sheet-turn-shade"
                    style={
                      isDragged ? { opacity: midTurnIntensity * 0.44 } : undefined
                    }
                  />
                  <div
                    className="sheet-turn-sheen"
                    style={
                      isDragged ? { opacity: midTurnIntensity * 0.32 } : undefined
                    }
                  />
                  <div className="sheet-paper-edge edge-left" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
