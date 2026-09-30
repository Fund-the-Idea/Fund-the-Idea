"use client";

import { useEffect, useState } from "react";
import Capital from "./capital/capital";

type ConnectKey = "capital" | "technology" | "mentorship" | "gtm";

type DetailItem = {
  name: string;
  category: string;
  symbol: string;
};

type ConnectDetail = {
  title: string;
  subtitle: string;
  description: string;
  points?: string[];
  technologies?: DetailItem[];
};

const connectDetails: Record<ConnectKey, ConnectDetail> = {
  capital: {
    title: "Capital",

    subtitle:
      "Funding aligned with your stage and opportunity.",

    description:
      "We connect suitable early-stage opportunities with investors, angel syndicates, and micro-funds. The objective is to create a funding path that matches the project's stage, requirements, and development milestones.",

    points: [
      "Pre-seed and seed funding opportunities",
      "Angel investor and syndicate introductions",
      "Funding strategy and round preparation",
      "Milestone-based capital planning",
      "Cap table and basic funding structure guidance",
    ],
  },

  technology: {
    title: "Technology",

    subtitle:
      "The engineering capability to turn concepts into products.",

    description:
      "We connect founders with experienced software development teams capable of designing, building, testing, and deploying modern digital products.",

    technologies: [
      {
        name: "React",
        symbol: "⚛",
        category: "Frontend",
      },
      {
        name: "Next.js",
        symbol: "N",
        category: "Frontend",
      },
      {
        name: "Node.js",
        symbol: "JS",
        category: "Backend",
      },
      {
        name: "Python",
        symbol: "Py",
        category: "Backend / AI",
      },
      {
        name: "TypeScript",
        symbol: "TS",
        category: "Development",
      },
      {
        name: "JavaScript",
        symbol: "JS",
        category: "Development",
      },
      {
        name: "MongoDB",
        symbol: "M",
        category: "Database",
      },
      {
        name: "PostgreSQL",
        symbol: "PG",
        category: "Database",
      },
      {
        name: "MySQL",
        symbol: "SQL",
        category: "Database",
      },
      {
        name: "AWS",
        symbol: "AWS",
        category: "Cloud",
      },
      {
        name: "Docker",
        symbol: "D",
        category: "Infrastructure",
      },
      {
        name: "GitHub",
        symbol: "GH",
        category: "Development",
      },
    ],
  },

  mentorship: {
    title: "Mentorship",

    subtitle:
      "Practical experience from people who have built before.",

    description:
      "We connect founders with experienced operators, domain specialists, and advisors who can provide practical guidance as the venture moves from concept to execution.",

    points: [
      "Product and business strategy",
      "Customer discovery",
      "Pricing and business models",
      "Hiring and team building",
      "Industry-specific guidance",
      "Partnership and network introductions",
    ],
  },

  gtm: {
    title: "Go-To-Market",

    subtitle:
      "Helping products move from development to customers.",

    description:
      "Building the product is only one part of the journey. We help connect product development with customer discovery, positioning, launch planning, and early market validation.",

    points: [
      "Customer discovery",
      "Product positioning",
      "Early customer pilots",
      "Launch strategy",
      "Growth experiments",
      "Follow-on market and investor preparation",
    ],
  },
};

export default function WhoWeAre() {
  const [activeConnect, setActiveConnect] =
    useState<ConnectKey | null>(null);

  /* ESC CLOSE */
  useEffect(() => {
    if (!activeConnect) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveConnect(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [activeConnect]);

  /* PREVENT PAGE SCROLL */
  useEffect(() => {
    if (activeConnect) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeConnect]);

  const activeData = activeConnect
    ? connectDetails[activeConnect]
    : null;

  return (
    <main className="about-page">

      {/* =====================================================
          WHO WE ARE
      ===================================================== */}

      <section className="about-section who-we-are">
        <div className="who-we-are-grid">

          {/* LEFT */}

          <div className="who-we-are-content">
            <span className="who-we-are-eyebrow">
              WHO WE ARE
            </span>

            <h2 className="who-we-are-title">
              We connect ideas with the
              <span>people who can build them.</span>
            </h2>

            <div className="who-we-are-copy">
              <p>
                Fund The Idea is a venture-building and
                opportunity connection platform designed
                for founders, investors, technology teams,
                mentors, and strategic partners.
              </p>

              <p>
                Many promising concepts never become
                businesses because the founder may have
                the idea but not the capital, technical
                expertise, industry connections, or
                execution support required to move forward.
              </p>

              <p>
                We bring these pieces together under one
                framework, helping strong ideas move from
                early concept toward validation,
                development, funding, launch, and growth.
              </p>
            </div>

            <div className="who-we-are-actions">
              <a
                href="/contact?type=idea"
                className="who-primary-btn"
              >
                Submit an Idea
                <span>→</span>
              </a>

              <a
                href="/process"
                className="who-secondary-btn"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* RIGHT ANIMATED VISUAL */}

          <div className="who-we-are-visual">
            <div className="logo-orbit-system">

              <div className="logo-glow" />

              <div className="orbit orbit-one">
                <span className="orbit-dot dot-one" />
              </div>

              <div className="orbit orbit-two">
                <span className="orbit-dot dot-two" />
              </div>

              <div className="orbit orbit-three">
                <span className="orbit-dot dot-three" />
              </div>

              <div className="logo-core">
                <div className="logo-core-glow" />

                <img
                  src="logo.png"
                  alt="Fund The Idea logo"
                  className="fund-logo"
                />
              </div>

              {/* CAPITAL */}

              <div className="floating-connect-card capital-card">
                <div className="floating-icon">$</div>

                <div>
                  <strong>Capital</strong>
                  <span>Fuel for growth</span>
                </div>
              </div>

              {/* TECHNOLOGY */}

              <div className="floating-connect-card technology-card">
                <div className="floating-icon">
                  {"</>"}
                </div>

                <div>
                  <strong>Technology</strong>
                  <span>Build what&apos;s next</span>
                </div>
              </div>

              {/* MENTORSHIP */}

              <div className="floating-connect-card mentorship-card">
                <div className="floating-icon">◎</div>

                <div>
                  <strong>Mentorship</strong>
                  <span>Learn from experience</span>
                </div>
              </div>

              {/* GTM */}

              <div className="floating-connect-card gtm-card">
                <div className="floating-icon">↗</div>

                <div>
                  <strong>Go-To-Market</strong>
                  <span>Reach real customers</span>
                </div>
              </div>

              <span className="visual-particle particle-one" />
              <span className="visual-particle particle-two" />
              <span className="visual-particle particle-three" />
              <span className="visual-particle particle-four" />
              <span className="visual-particle particle-five" />

            </div>
          </div>

        </div>
      </section>


      {/* =====================================================
          WHAT WE CONNECT
      ===================================================== */}

      <section className="about-section connect-section">

        <div className="section-label">
          WHAT WE CONNECT
        </div>

        <div className="section-heading">
          <h2>
            One ecosystem.{" "}
            <span>Multiple capabilities.</span>
          </h2>

          <p>
            We create connections between the people
            and resources required to move an
            opportunity forward.
          </p>
        </div>


        <div className="connect-grid">

          {/* CAPITAL */}

          <button
            type="button"
            className="connect-card"
            onClick={() => setActiveConnect("capital")}
            aria-label="Learn more about Capital"
          >
            <div className="connect-card-icon">$</div>

            <h3>Capital</h3>

            <p>
              Investor introductions and funding
              pathways for suitable early-stage
              opportunities.
            </p>

            <div className="connect-card-action">
              Explore Capital
              <span>→</span>
            </div>
          </button>


          {/* TECHNOLOGY */}

          <button
            type="button"
            className="connect-card"
            onClick={() =>
              setActiveConnect("technology")
            }
            aria-label="Learn more about Technology"
          >
            <div className="connect-card-icon">
              {"</>"}
            </div>

            <h3>Technology</h3>

            <p>
              Software studios and technical teams
              capable of turning product requirements
              into working systems.
            </p>

            <div className="connect-card-action">
              Explore Technology
              <span>→</span>
            </div>
          </button>


          {/* MENTORSHIP */}

          <button
            type="button"
            className="connect-card"
            onClick={() =>
              setActiveConnect("mentorship")
            }
            aria-label="Learn more about Mentorship"
          >
            <div className="connect-card-icon">◎</div>

            <h3>Mentorship</h3>

            <p>
              Experienced operators and advisors
              who can provide practical guidance
              throughout the journey.
            </p>

            <div className="connect-card-action">
              Explore Mentorship
              <span>→</span>
            </div>
          </button>


          {/* GTM */}

          <button
            type="button"
            className="connect-card"
            onClick={() => setActiveConnect("gtm")}
            aria-label="Learn more about Go-To-Market"
          >
            <div className="connect-card-icon">↗</div>

            <h3>Go-To-Market</h3>

            <p>
              Strategic support around customer
              discovery, positioning, launch,
              and early growth.
            </p>

            <div className="connect-card-action">
              Explore GTM
              <span>→</span>
            </div>
          </button>

        </div>

{/* =====================================================
    TECHNOLOGY / MENTORSHIP / GTM POPUP
    Same behavior as CAPITAL
===================================================== */}

{activeData && activeConnect !== "capital" && (
  <div
    className="capital-overlay"
    onClick={() => setActiveConnect(null)}
    role="presentation"
  >
    <div
      className="connect-modal capital-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
      onClick={(event) => event.stopPropagation()}
    >

      {/* CLOSE BUTTON */}

      <button
        type="button"
        className="capital-close"
        onClick={() => setActiveConnect(null)}
        aria-label={`Close ${activeData.title} details`}
      >
        ×
      </button>


      {/* HEADER */}

      <div className="connect-modal-header">
        <div>
          <span className="connect-modal-label">
            FUND THE IDEA
          </span>

          <h2 id="connect-modal-title">
            {activeData.title}
          </h2>

          <p>
            {activeData.subtitle}
          </p>
        </div>
      </div>


      {/* DESCRIPTION */}

      <div className="connect-modal-description">
        <p>
          {activeData.description}
        </p>
      </div>


      {/* =================================================
          TECHNOLOGY
      ================================================= */}

      {activeConnect === "technology" &&
        activeData.technologies && (
          <div className="technology-section">

            <div className="technology-heading">
              <span>
                TECH STACK
              </span>

              <h3>
                Technologies we work with
              </h3>
            </div>


            <div className="technology-grid">

              {activeData.technologies.map(
                (technology) => (
                  <div
                    className="technology-item"
                    key={technology.name}
                  >

                    <div className="technology-symbol">
                      {technology.symbol}
                    </div>

                    <div className="technology-info">

                      <strong>
                        {technology.name}
                      </strong>

                      <span>
                        {technology.category}
                      </span>

                    </div>

                  </div>
                )
              )}

            </div>

          </div>
        )}


      {/* =================================================
          MENTORSHIP / GTM
      ================================================= */}

      {activeConnect !== "technology" &&
        activeData.points && (
          <div className="connect-detail-list">

            {activeData.points.map(
              (point) => (
                <div
                  className="connect-detail-item"
                  key={point}
                >

                  <div className="detail-check">
                    ✓
                  </div>

                  <span>
                    {point}
                  </span>

                </div>
              )
            )}

          </div>
        )}


      {/* FOOTER */}

      <div className="connect-modal-footer">

        <span>
          Explore what Fund The Idea can
          connect for your venture.
        </span>

        <a href="/contact?type=idea">
          Start a Conversation
          <span>→</span>
        </a>

      </div>

    </div>
  </div>
)}
      </section>


      {/* =====================================================
          CAPITAL POPUP
      ===================================================== */}

      {activeConnect === "capital" && (
        <Capital
          onClose={() =>
            setActiveConnect(null)
          }
        />
      )}


      {/* =====================================================
          OUR APPROACH
      ===================================================== */}

      <section className="about-section approach-section">

        <div className="section-label">
          OUR APPROACH
        </div>

        <div className="about-two-column">

  <div className="approach-visual-column">

    <h2>
      From potential
      <span>to execution.</span>
    </h2>

    <div className="approach-illustration">

      <span className="bulb-glow" />
      <span className="handshake-pulse" />

      <img
        src="potential.png"
        alt="From idea to execution"
      />

    </div>

  </div>
          <div className="approach-list">

            <div className="approach-item">
              <div>
                <h3>Understand</h3>

                <p>
                  We first understand the problem,
                  concept, market, current stage,
                  and requirements.
                </p>
              </div>
            </div>


            <div className="approach-item">
              <div>
                <h3>Evaluate</h3>

                <p>
                  We consider market opportunity,
                  feasibility, execution requirements,
                  and potential partners.
                </p>
              </div>
            </div>


            <div className="approach-item">
              <div>
                <h3>Connect</h3>

                <p>
                  Suitable opportunities are connected
                  with relevant investors, technical
                  teams, and mentors.
                </p>
              </div>
            </div>


            <div className="approach-item">
              <div>
                <h3>Execute</h3>

                <p>
                  The focus shifts from discussion to
                  building, validating, launching,
                  and improving the product.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          OUR MISSION
      ===================================================== */}

      <section className="mission-section">

        <div className="section-label">
          OUR MISSION
        </div>

        <div className="mission-content">

          <span className="mission-mark">“</span>

          <h2>
            To make the resources required to
            build a company more
            <span>
              connected and accessible.
            </span>
          </h2>

          <p>
            We want founders to spend more time
            solving meaningful problems and less
            time searching for disconnected resources.
          </p>

        </div>

      </section>

{/* =====================================================
    OUR VISION
===================================================== */}

<section className="about-section vision-section">

  <div className="section-label">
    OUR VISION
  </div>

  <div className="vision-grid">

    {/* LEFT - TEXT */}

    <div className="vision-copy">

      <h2>
        A world where a promising idea
        <span>
          can find its opportunity.
        </span>
      </h2>

      <div className="vision-description">

        <p>
          Our vision is to build a trusted ecosystem
          where founders, investors, technical teams,
          mentors, and strategic partners can discover
          meaningful opportunities to work together.
        </p>

        <p>
          Fund The Idea aims to become a bridge
          between potential and execution — helping
          more ideas get the opportunity to be tested,
          built, and brought to market.
        </p>

      </div>

    </div>


    {/* RIGHT - REAL IMAGE */}

    <div className="vision-image-wrapper">

      {/* Ambient glow */}

      <div className="vision-image-glow" />

      {/* Moving light */}

      <div className="vision-light-orbit" />

      <div className="vision-light-orbit vision-light-orbit-two" />

      {/* Image */}

      <div className="vision-image-card">

        <img
          src="vision-team-image.png"
          alt="Team collaborating around an idea"
        />

      </div>

    </div>

  </div>

</section>


      {/* =====================================================
          TRUST & CONFIDENTIALITY
      ===================================================== */}

      <section className="about-section trust-section">

        <div className="section-label">
          TRUST &amp; CONFIDENTIALITY
        </div>

        <div className="trust-heading">

          <h2>
            Your idea deserves{" "}
            <span>
              responsible handling.
            </span>
          </h2>

          <p>
            Sharing an early-stage concept requires
            trust. We take confidentiality and
            responsible communication seriously.
          </p>

        </div>


        <div className="trust-grid">

          <div className="trust-card">
            <h3>
              Confidential Review
            </h3>

            <p>
              Submitted concepts should be handled
              through appropriate confidential
              communication processes.
            </p>
          </div>


          <div className="trust-card">
            <h3>
              Clear Ownership
            </h3>

            <p>
              Founders should understand
              intellectual-property and ownership
              considerations before sharing sensitive
              materials.
            </p>
          </div>


          <div className="trust-card">
            <h3>
              Responsible Connections
            </h3>

            <p>
              Opportunities should be introduced
              to relevant parties based on the
              requirements and stage of the project.
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          OUR TEAM
      ===================================================== */}

      <section className="about-section team-section">

        <div className="section-label">
          OUR TEAM
        </div>

        <div className="section-heading">

          <h2>
            People behind{" "}
            <span>
              the platform.
            </span>
          </h2>

          <p>
            Fund The Idea is built around collaboration
            between founders, operators, investors,
            engineers, mentors, and specialist partners.
          </p>

        </div>


        <div className="team-intro">

         <div className="team-photo">
  <img
    src="team.png"
    alt="Fund The Idea team collaborating"
  />
</div>

          <div>
            <h3>
              Building the network behind the ideas.
            </h3>

            <p>
              As the Fund The Idea network grows, this
              section can introduce the people responsible
              for building, managing, and supporting
              the ecosystem.
            </p>

            <a href="/contact?type=partner">
              Join the Network →
            </a>
          </div>

        </div>

      </section>


      {/* =====================================================
          OUR IMPACT
      ===================================================== */}

      <section className="impact-section">

        <div className="section-label">
          OUR IMPACT
        </div>

        <div className="section-heading">

          <h2>
            Turning connections into{" "}
            <span>
              measurable progress.
            </span>
          </h2>

          <p>
            A snapshot of the network and opportunities
            represented across Fund The Idea.
          </p>

        </div>


        <div className="impact-grid">

          <div className="impact-number">
            <strong>$14.8M+</strong>
            <span>Capital Facilitated</span>
          </div>

          <div className="impact-number">
            <strong>42</strong>
            <span>
              Ventures Built &amp; Deployed
            </span>
          </div>

          <div className="impact-number">
            <strong>18</strong>
            <span>
              Partner Organizations
            </span>
          </div>

          <div className="impact-number">
            <strong>94%</strong>
            <span>
              Founder Milestone Completion
            </span>
          </div>

        </div>

      </section>

    </main>
  );
}