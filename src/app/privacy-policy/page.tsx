import PrivacySidebar from "./left-panel/PrivacySidebar";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Database,
  Brain,
  LockKeyhole,
} from "lucide-react";


export const metadata: Metadata = {
  title: "Privacy Policy — Fund The Idea",
  description:
    "Learn how Fund The Idea collects, uses, stores, and protects user information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="privacy-policy-page">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="privacy-hero">
        <div className="container">
          <div className="privacy-hero-inner">

            <div className="privacy-hero-badge">
              <ShieldCheck size={16} />
              Privacy & Security
            </div>

            <h1>
              Privacy
              <span> Policy</span>
            </h1>

            <p>
              Your privacy matters to us. This policy explains what
              information Fund The Idea may collect, how it is used,
              and how we work to protect it.
            </p>

            <div className="privacy-updated">
              Last updated: September 2026
            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          PRIVACY CONTENT
      ====================================================== */}

      <section className="privacy-content-section">
        <div className="container">

          <div className="privacy-page-layout">

            {/* =================================================
                LEFT SIDEBAR
            ================================================== */}

            <aside className="privacy-sidebar-wrapper">
              <PrivacySidebar />
            </aside>


            {/* =================================================
                RIGHT CONTENT
            ================================================== */}

            <div className="privacy-page-content">

              {/* =================================================
                  INTRO
              ================================================== */}

              <div className="privacy-intro-card">
                <div className="privacy-intro-icon">
                  <LockKeyhole size={20} />
                </div>

                <div>
                  <span>Your data, your control.</span>

                  <p>
                    We believe privacy should be simple, transparent,
                    and understandable. This policy explains what
                    information we collect and how we use it.
                  </p>
                </div>
              </div>


              {/* =================================================
                  01 — INFORMATION WE COLLECT
              ================================================== */}

              <section
                id="information-we-collect"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Information We Collect</h2>

                  <p>
                    When you use Fund The Idea, we may collect certain
                    information that helps us provide and improve our
                    services.
                  </p>

                  <div className="privacy-info-list">

                    <InfoItem
                      title="Account Information"
                      text="Information such as your name, email address, and account details that you provide when creating or using an account."
                    />

                    <InfoItem
                      title="Fitness Profile"
                      text="Information you choose to provide about your profile, preferences, goals, and other details used to personalize your experience."
                    />

                    <InfoItem
                      title="Exercise & Movement Data"
                      text="Information related to exercises, movement, activity, and performance when you use features that process this information."
                    />

                    <InfoItem
                      title="Voice Information"
                      text="If you use voice-based features, audio or voice input may be processed to provide the requested functionality."
                    />

                    <InfoItem
                      title="Technical Information"
                      text="We may collect device, browser, IP address, application, and usage information needed to operate, secure, and improve the service."
                    />

                  </div>

                </div>
              </section>


              {/* =================================================
                  02 — HOW WE USE INFORMATION
              ================================================== */}

              <section
                id="how-we-use-information"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>How We Use Information</h2>

                  <p>
                    Information collected through Fund The Idea may
                    be used for the following purposes:
                  </p>

                  <div className="privacy-info-list">

                    <InfoItem
                      title="Exercise Analysis"
                      text="To analyze exercise and movement information when such functionality is enabled."
                    />

                    <InfoItem
                      title="Personalization"
                      text="To personalize recommendations, experiences, and features according to information you provide."
                    />

                    <InfoItem
                      title="AI Coaching"
                      text="To provide AI-powered assistance, feedback, and coaching features."
                    />

                    <InfoItem
                      title="Application Improvement"
                      text="To understand how the application is used and improve its functionality, reliability, and user experience."
                    />

                    <InfoItem
                      title="Security"
                      text="To detect, prevent, and address security issues, abuse, unauthorized access, and other harmful activity."
                    />

                  </div>

                </div>
              </section>


              {/* =================================================
                  03 — DATA STORAGE & SECURITY
              ================================================== */}

              <section
                id="data-storage-security"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <div className="privacy-section-icon">
                    <Database size={20} />
                  </div>

                  <h2>Data Storage & Security</h2>

                  <p>
                    We take reasonable measures to protect information
                    handled by the application against unauthorized
                    access, alteration, disclosure, or destruction.
                  </p>

                  <p>
                    Data may be stored using third-party infrastructure
                    and cloud services. Access to information is limited
                    according to operational requirements.
                  </p>

                  <p>
                    No method of electronic storage or transmission is
                    completely secure, so absolute security cannot be
                    guaranteed.
                  </p>

                </div>
              </section>


              {/* =================================================
                  04 — THIRD-PARTY SERVICES
              ================================================== */}

              <section
                id="third-party-services"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Third-Party Services</h2>

                  <p>
                    Fund The Idea may rely on third-party services,
                    APIs, hosting providers, analytics tools, or other
                    infrastructure to operate certain parts of the
                    application.
                  </p>

                  <p>
                    These services may process information according
                    to their own privacy policies and terms.
                  </p>

                </div>
              </section>


              {/* =================================================
                  05 — COOKIES & TRACKING
              ================================================== */}

              <section
                id="cookies-tracking"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Cookies & Tracking</h2>

                  <p>
                    We may use cookies or similar technologies where
                    necessary to maintain sessions, remember
                    preferences, understand usage, and improve the
                    application.
                  </p>

                  <p>
                    You may be able to control cookies through your
                    browser settings. Disabling certain cookies may
                    affect some functionality.
                  </p>

                </div>
              </section>


              {/* =================================================
                  06 — YOUR PRIVACY RIGHTS
              ================================================== */}

              <section
                id="privacy-rights"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Your Privacy Rights</h2>

                  <p>
                    Depending on applicable law and your location, you
                    may have rights concerning the personal information
                    we hold about you.
                  </p>

                  <ul>
                    <li>Request access to your personal information.</li>
                    <li>Request correction of inaccurate information.</li>
                    <li>Request deletion where applicable.</li>
                    <li>Ask questions about how your information is used.</li>
                  </ul>

                </div>
              </section>


              {/* =================================================
                  07 — DATA RETENTION
              ================================================== */}

              <section
                id="data-retention"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Data Retention</h2>

                  <p>
                    We retain information only for as long as reasonably
                    necessary to provide the service, meet operational
                    requirements, resolve disputes, enforce agreements,
                    and comply with applicable obligations.
                  </p>

                </div>
              </section>


              {/* =================================================
                  08 — POLICY UPDATES
              ================================================== */}

              <section
                id="policy-updates"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Policy Updates</h2>

                  <p>
                    We may update this Privacy Policy from time to time
                    as our services, practices, or legal requirements
                    change.
                  </p>

                  <p>
                    When changes are made, the updated version will be
                    published on this page along with the revised
                    effective date.
                  </p>

                </div>
              </section>


              {/* =================================================
                  09 — CONTACT US
              ================================================== */}

              <section
                id="contact-us"
                className="privacy-section"
              >
                <div className="privacy-section-body">

                  <h2>Contact Us</h2>

                  <p>
                    If you have questions about this Privacy Policy
                    or how your information is handled, you can contact
                    us using the information provided below.
                  </p>

                  <div className="privacy-contact-box">
                    <span>Privacy questions</span>

                    <a href="mailto:privacy@fundtheidea.com">
                      privacy@fundtheidea.com
                    </a>
                  </div>

                </div>
              </section>

            </div>
          </div>

        </div>
      </section>

    </main>
  );
}


/* =========================================================
   INFO ITEM
========================================================= */

function InfoItem({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="privacy-info-item">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}