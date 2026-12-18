import React from 'react';
import { Logo4D } from './Logo4D';
import {
  AerospacePrototypeArtwork,
  CornerLatticeMesh,
  CoverMeshArtwork,
  ParametricRibArtwork,
  StructuralBlueprintArtwork,
} from './PageArtworks';

export interface SheetContent {
  id: number;
  front: React.ReactNode;
  back: React.ReactNode;
}

export function createBookSheets(onJumpToCover: () => void): SheetContent[] {
  return [
    // SHEET 0: Front Cover (front) | Inside Front Cover Cobalt Spread (back)
    {
      id: 0,
      front: (
        <div className="page-surface page-cover-front">
          {/* Stone-gray right backing visible behind the die-cut blue cover */}
          <div className="cover-stone-base">
            <div className="cover-stone-tagline">
              <span>PRECISION ARCHITECTURE</span>
              <span>MONOGRAPH VOL. IV</span>
            </div>
            <div className="cover-stone-edge-code">4D // EST. 2004</div>
          </div>

          {/* Iconic curved cobalt blue cover panel (Screenshot 1) */}
          <div className="cover-cobalt-arc">
            <CoverMeshArtwork />
            <div className="cover-arc-content">
              <div className="cover-logo-wrap">
                <Logo4D size={64} color="#cbd5e1" />
              </div>
              <div className="cover-title-stack">
                <span className="cover-subtitle">engineering</span>
              </div>
            </div>
          </div>

          {/* Subtle tactile invitation badge */}
          <div className="cover-open-hint">
            <span>Click or drag to open</span>
          </div>
        </div>
      ),
      back: (
        <div className="page-surface page-inside-cobalt">
          <div className="inside-cobalt-glow" />
          <div className="inside-cobalt-layout">
            <div className="inside-cobalt-brand">
              <Logo4D size={50} color="#e2e8f0" />
            </div>
            <div className="inside-cobalt-copy">
              <p>
                Nata in Italia nel 2004, unisce un ampio team di ingegneri qualificati
                per offrire soluzioni che spaziano dalla progettazione all&apos;analisi
                avanzata fino alla prototipazione rapida e all&apos;ottimizzazione dei
                processi produttivi.
              </p>
              <p>
                Founded in 2004, our multidisciplinary collective brings together
                structural engineers and computational designers to turn complex
                challenges into production-ready architectures across aerospace,
                mobility, and industrial systems.
              </p>
              <p>
                Every dimension, tolerance, and material junction is validated through
                iterative digital twins—bridging pure concept and enduring physical form.
              </p>
            </div>
          </div>
          <div className="page-folio page-folio-light">01</div>
        </div>
      ),
    },

    // SHEET 1: Studio Preface (front) | Obsidian Parametric Rib Visual (back)
    {
      id: 1,
      front: (
        <div className="page-surface page-cream-paper">
          <CornerLatticeMesh variant="top-right" />
          <div className="editorial-pad editorial-preface">
            <div className="editorial-kicker">
              <span className="kicker-dot" />
              <span>CHAPTER 01 · STUDIO MANIFESTO</span>
            </div>
            <h2 className="editorial-h2">
              Form follows
              <br />
              <span>computed reality</span>
            </h2>
            <div className="editorial-columns">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim
                ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat
                non proident.
              </p>
            </div>

            <div className="editorial-metrics-row">
              <div className="metric-chip">
                <span className="metric-val">20+</span>
                <span className="metric-lbl">Years R&amp;D</span>
              </div>
              <div className="metric-chip">
                <span className="metric-val">0.002</span>
                <span className="metric-lbl">MM Tolerance</span>
              </div>
              <div className="metric-chip">
                <span className="metric-val">4D</span>
                <span className="metric-lbl">Time-Linked CAD</span>
              </div>
            </div>
          </div>
          <div className="page-footer-mark">
            <Logo4D size={22} color="#334155" />
          </div>
          <div className="page-folio">02</div>
        </div>
      ),
      back: (
        <div className="page-surface page-obsidian">
          <ParametricRibArtwork />
          <div className="page-folio page-folio-light">03</div>
        </div>
      ),
    },

    // SHEET 2: Visualizing the Idea (front) | Aerospace CAD Study (back)
    {
      id: 2,
      front: (
        <div className="page-surface page-cream-paper">
          <div className="editorial-pad editorial-visualizing">
            <div className="split-title-header">
              <h2 className="visualizing-title">
                visualizing
                <br />
                <span>the idea</span>
              </h2>
              <span className="section-tag">02 // COMPUTATIONAL RENDER</span>
            </div>

            <div className="visualizing-body">
              <div className="editorial-block">
                <h3>Structural Generative Geometry</h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
                  lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod
                  malesuada, integer et lacinia sapien at bibendum arcu.
                </p>
                <p>
                  Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum,
                  aenean imperdiet et curabitur ullamcorper ultricies nisi.
                </p>
              </div>

              <div className="editorial-divider" />

              <div className="editorial-block">
                <h3>Material Stress Mapping</h3>
                <p>
                  Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna,
                  leo eget bibendum sodales, augue velit cursus nunc quis gravida.
                </p>
              </div>
            </div>
          </div>
          <div className="page-footer-mark">
            <Logo4D size={22} color="#27469B" />
          </div>
          <div className="page-folio">04</div>
        </div>
      ),
      back: (
        <div className="page-surface page-studio-light">
          <AerospacePrototypeArtwork />
          <div className="spine-cobalt-strip strip-right" />
          <div className="page-footer-mark mark-left">
            <Logo4D size={22} color="#1e293b" />
          </div>
          <div className="page-folio">05</div>
        </div>
      ),
    },

    // SHEET 3: 4D Engineering One Step Beyond (front) | Structural Blueprint (back)
    {
      id: 3,
      front: (
        <div className="page-surface page-cream-paper">
          <div className="spine-cobalt-strip strip-left" />
          <CornerLatticeMesh variant="top-left" />
          <div className="editorial-pad editorial-beyond">
            <div className="beyond-header">
              <h2 className="beyond-title">
                4D engineering
                <br />
                <span>one step beyond</span>
              </h2>
            </div>

            <div className="beyond-paragraphs">
              <p>
                L&apos;esperienza acquisita nella progettazione complessa ci permette di
                offrire un servizio di ingegneria integrata, sviluppando soluzioni
                su misura per affrontare le diverse sfide tecnologiche.
              </p>
              <p>
                Through continuous feedback loops between simulation and physical
                testing, each assembly evolves toward minimum mass and maximum
                stiffness—validated with non-destructive optical metrology.
              </p>
              <p>
                Precision surface finishing and multi-axis alloy machining guarantee
                seamless integration across next-generation flight and mobility platforms.
              </p>
            </div>
          </div>
          <div className="page-folio">06</div>
        </div>
      ),
      back: (
        <div className="page-surface page-blueprint">
          <StructuralBlueprintArtwork />
          <div className="page-folio page-folio-light">07</div>
        </div>
      ),
    },

    // SHEET 4: Precision & Systems (front) | Colophon (back)
    {
      id: 4,
      front: (
        <div className="page-surface page-cream-paper">
          <div className="editorial-pad editorial-systems">
            <div className="editorial-kicker">
              <span className="kicker-dot teal-dot" />
              <span>CHAPTER 04 · SYSTEMS &amp; TOLERANCES</span>
            </div>
            <h2 className="editorial-h2 compact">
              Integrated workflow
              <br />
              <span>from mesh to alloy</span>
            </h2>

            <div className="spec-grid">
              <div className="spec-card">
                <span className="spec-num">01</span>
                <h4>Parametric CAD</h4>
                <p>
                  Algorithmic surface modeling with real-time curvature continuity
                  validation.
                </p>
              </div>
              <div className="spec-card">
                <span className="spec-num">02</span>
                <h4>Harmonic FEA</h4>
                <p>
                  Multi-physics thermal and vibrational load analysis across custom
                  composites.
                </p>
              </div>
              <div className="spec-card">
                <span className="spec-num">03</span>
                <h4>5-Axis Milling</h4>
                <p>
                  Aerospace titanium and carbon-matrix machining at micron
                  repeatability.
                </p>
              </div>
              <div className="spec-card">
                <span className="spec-num">04</span>
                <h4>Optical QA</h4>
                <p>
                  Structured-light 3D scanning against nominal digital twin models.
                </p>
              </div>
            </div>
          </div>
          <div className="page-footer-mark">
            <Logo4D size={22} color="#0f766e" />
          </div>
          <div className="page-folio">08</div>
        </div>
      ),
      back: (
        <div className="page-surface page-colophon">
          <CornerLatticeMesh variant="top-left" />
          <div className="editorial-pad colophon-pad">
            <div className="colophon-top">
              <Logo4D size={42} color="#27469B" />
              <span className="colophon-edition">EDITION IV · 2026</span>
            </div>

            <h3 className="colophon-heading">Monograph Colophon</h3>
            <p className="colophon-desc">
              Designed as an interactive architectural booklet exploring digital
              engineering, generative surfaces, and precision fabrication. All
              dummy editorial passages serve as typographic placeholders for the
              printed &amp; digital monograph.
            </p>

            <div className="colophon-table">
              <div>
                <span>TYPOGRAPHY</span>
                <strong>Instrument Sans / JetBrains Mono</strong>
              </div>
              <div>
                <span>PAPER STOCK</span>
                <strong>Matte Ivory 170 gsm · Cobalt Foil</strong>
              </div>
              <div>
                <span>PATTERN ENGINE</span>
                <strong>Dynamic Synchronized Vector Mesh</strong>
              </div>
            </div>

            <button
              type="button"
              className="colophon-restart-btn"
              onClick={(e) => {
                e.stopPropagation();
                onJumpToCover();
              }}
            >
              Return to Front Cover
            </button>
          </div>
          <div className="page-folio">09</div>
        </div>
      ),
    },

    // SHEET 5: Inside Back Cover (front) | Closed Back Cover (back)
    {
      id: 5,
      front: (
        <div className="page-surface page-inside-cobalt page-inside-back">
          <CoverMeshArtwork />
          <div className="inside-back-center">
            <Logo4D size={72} color="rgba(255,255,255,0.9)" />
            <span className="inside-back-label">4D engineering</span>
            <span className="inside-back-sub">ONE STEP BEYOND</span>
          </div>
        </div>
      ),
      back: (
        <div className="page-surface page-back-cover">
          <div className="back-cover-spine" />
          <div className="back-cover-content">
            <Logo4D size={48} color="#27469B" />
            <div className="back-cover-meta">
              <p>4D ENGINEERING STUDIO</p>
              <span>MILAN · ZURICH · MUNICH</span>
              <span className="back-isbn">MONOGRAPH-2026-4D-ENG</span>
            </div>
          </div>
        </div>
      ),
    },
  ];
}
