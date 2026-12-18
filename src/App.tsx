import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Booklet } from './components/Booklet';
import { createBookSheets } from './components/BookSheets';
import { DynamicBackdrop } from './components/DynamicBackdrop';
import { Logo4D } from './components/Logo4D';
import { BOOK_SPREADS } from './data/bookPages';

export function App() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [patternEnabled, setPatternEnabled] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);

  const currentSpread = BOOK_SPREADS[spreadIndex] ?? BOOK_SPREADS[0];
  const maxSpread = BOOK_SPREADS.length - 1;

  const handleJumpToCover = useCallback(() => {
    setAutoPlay(false);
    setSpreadIndex(0);
  }, []);

  const sheets = useMemo(
    () => createBookSheets(handleJumpToCover),
    [handleJumpToCover]
  );

  const goNext = useCallback(() => {
    setSpreadIndex((prev) => (prev < maxSpread ? prev + 1 : prev));
  }, [maxSpread]);

  const goPrev = useCallback(() => {
    setSpreadIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setAutoPlay(false);
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setAutoPlay(false);
        goPrev();
      } else if (e.key === 'Home') {
        setAutoPlay(false);
        setSpreadIndex(0);
      } else if (e.key === 'End') {
        setAutoPlay(false);
        setSpreadIndex(maxSpread);
      } else if (e.key === ' ') {
        e.preventDefault();
        setAutoPlay((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, maxSpread]);

  // Auto-play presentation mode
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setSpreadIndex((prev) => (prev < maxSpread ? prev + 1 : 0));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay, maxSpread]);

  // Sync fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by environment
    }
  };

  return (
    <div className="app-shell">
      {/* Morphing Dynamic Background + Pattern Canvas */}
      <DynamicBackdrop theme={currentSpread.theme} patternEnabled={patternEnabled} />

      {/* Top Glass Studio Bar */}
      <header className="studio-topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="brand-pill"
            onClick={handleJumpToCover}
            title="Return to Front Cover"
          >
            <Logo4D size={24} color="#e2e8f0" />
            <div className="brand-text">
              <span className="brand-name">4D Engineering</span>
              <span className="brand-sub">Interactive Monograph</span>
            </div>
          </button>
        </div>

        {/* Live Animated Pattern Indicator */}
        <div className="topbar-center">
          <div className="pattern-status-pill" key={currentSpread.theme.id}>
            <span
              className="status-swatch"
              style={{ backgroundColor: currentSpread.theme.accentColor }}
            />
            <span className="status-chapter">{currentSpread.theme.chapter}</span>
            <span className="status-sep">·</span>
            <span className="status-pattern">{currentSpread.theme.label}</span>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="topbar-right">
          <button
            type="button"
            className={`hud-btn ${patternEnabled ? 'is-active' : ''}`}
            onClick={() => setPatternEnabled((p) => !p)}
            title="Toggle dynamic background pattern"
          >
            <Sparkles size={15} />
            <span className="hud-btn-label">Pattern</span>
          </button>

          <button
            type="button"
            className={`hud-btn ${autoPlay ? 'is-active' : ''}`}
            onClick={() => setAutoPlay((p) => !p)}
            title="Auto-flip pages (Space)"
          >
            {autoPlay ? <Pause size={15} /> : <Play size={15} />}
            <span className="hud-btn-label">{autoPlay ? 'Pause' : 'Auto'}</span>
          </button>

          <div className="zoom-group">
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.1).toFixed(2)))}
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut size={15} />
            </button>
            <button
              type="button"
              className="zoom-readout"
              onClick={() => setZoom(1)}
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={() => setZoom((z) => Math.min(1.35, +(z + 0.1).toFixed(2)))}
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn size={15} />
            </button>
          </div>

          <button
            type="button"
            className={`hud-icon-btn ${tocOpen ? 'is-active' : ''}`}
            onClick={() => setTocOpen((o) => !o)}
            title="Chapters overview"
            aria-label="Chapters overview"
          >
            <Layers size={16} />
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </header>

      {/* Main 3D Booklet Stage */}
      <main className="studio-stage">
        <button
          type="button"
          className="side-nav-btn nav-prev"
          onClick={() => {
            setAutoPlay(false);
            goPrev();
          }}
          disabled={spreadIndex === 0}
          aria-label="Previous spread"
        >
          <ChevronLeft size={22} />
        </button>

        <Booklet
          sheets={sheets}
          spreadIndex={spreadIndex}
          onChangeSpread={(next) => {
            setAutoPlay(false);
            setSpreadIndex(next);
          }}
          zoom={zoom}
        />

        <button
          type="button"
          className="side-nav-btn nav-next"
          onClick={() => {
            setAutoPlay(false);
            goNext();
          }}
          disabled={spreadIndex === maxSpread}
          aria-label="Next spread"
        >
          <ChevronRight size={22} />
        </button>
      </main>

      {/* Chapters Slide-Over Drawer */}
      {tocOpen && (
        <aside className="chapters-drawer" aria-label="Booklet Chapters">
          <div className="drawer-header">
            <span>SPREAD INDEX</span>
            <button
              type="button"
              className="drawer-reset"
              onClick={handleJumpToCover}
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
          <div className="drawer-list">
            {BOOK_SPREADS.map((sp) => {
              const active = sp.index === spreadIndex;
              return (
                <button
                  key={sp.index}
                  type="button"
                  className={`drawer-item ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    setAutoPlay(false);
                    setSpreadIndex(sp.index);
                    setTocOpen(false);
                  }}
                >
                  <span
                    className="drawer-swatch"
                    style={{ backgroundColor: sp.theme.accentColor }}
                  />
                  <div className="drawer-meta">
                    <span className="drawer-title">{sp.title}</span>
                    <span className="drawer-sub">
                      {sp.subtitle} · {sp.theme.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      )}

      {/* Bottom Scrubber Dock */}
      <footer className="studio-bottombar">
        <div className="spread-pills" role="tablist" aria-label="Page spreads">
          {BOOK_SPREADS.map((sp) => {
            const active = sp.index === spreadIndex;
            return (
              <button
                key={sp.index}
                type="button"
                role="tab"
                aria-selected={active}
                className={`spread-pill ${active ? 'is-active' : ''}`}
                onClick={() => {
                  setAutoPlay(false);
                  setSpreadIndex(sp.index);
                }}
              >
                <span
                  className="pill-dot"
                  style={{
                    backgroundColor: active ? sp.theme.accentColor : undefined,
                  }}
                />
                <span className="pill-label">{sp.title}</span>
              </button>
            );
          })}
        </div>
        <div className="bottom-hint">
          Click or drag page edges · Use ← / → arrow keys · Press Space for auto-play
        </div>
      </footer>
    </div>
  );
}

export default App;
