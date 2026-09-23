"use client";

interface CapitalProps {
  onClose: () => void;
}

export default function Capital({ onClose }: CapitalProps) {
  return (
    <div className="capital-overlay" onClick={onClose}>
      <div
        className="capital-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="capital-title"
      >
        {/* CLOSE BUTTON */}
        <button
          className="capital-close"
          onClick={onClose}
          aria-label="Close Capital details"
        >
          ×
        </button>

        {/* HERO */}
        <section className="capital-hero">
          {/* LEFT CONTENT */}
          <div className="capital-hero-content">
            <div className="capital-header">
              <div className="capital-icon">$</div>

              <div className="capital-heading-wrap">
                <span className="capital-eyebrow">
                  FUND THE IDEA · CAPITAL
                </span>

                <h2 id="capital-title">
                  Capital that helps
                  <span> ideas move forward.</span>
                </h2>
              </div>
            </div>

            <div className="capital-intro">
              <p>
                Access to the right capital can determine how quickly an idea
                moves from concept to execution. Fund The Idea helps connect
                suitable opportunities with early-stage funding networks and
                potential capital partners.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="capital-visual">
            <div className="capital-visual-glow" />

            <img
              src="capital-tree.png"
              alt="Tree representing early capital, growth and impact"
              className="capital-tree"
            />
          </div>
        </section>

        {/* DIVIDER */}
        <div className="capital-divider" />

        {/* CAPITAL AREAS */}
        <section className="capital-grid">
          {/* CARD 1 */}
          <div className="capital-card">
            <div className="capital-card-icon">↗</div>

            <div className="capital-card-content">
              <h3>Investor Connections</h3>

              <p>
                Connections with relevant angels, syndicates, and early-stage
                funding networks based on the opportunity and its stage.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="capital-card">
            <div className="capital-card-icon">◇</div>

            <div className="capital-card-content">
              <h3>Funding Strategy</h3>

              <p>
                Guidance around funding requirements, round preparation,
                capital requirements, and the information investors typically
                need.
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="capital-card">
            <div className="capital-card-icon">$</div>

            <div className="capital-card-content">
              <h3>Pre-Seed &amp; Seed</h3>

              <p>
                Support focused on suitable early-stage opportunities seeking
                capital to validate, develop, or launch their products.
              </p>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="capital-card">
            <div className="capital-card-icon">✓</div>

            <div className="capital-card-content">
              <h3>Milestone Planning</h3>

              <p>
                Capital requirements can be connected to clearly defined
                development and business milestones.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}