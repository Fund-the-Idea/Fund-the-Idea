import type { Metadata } from "next";
import {
  FileText,
  Lightbulb,
  Users,
  ShieldCheck,
  Copyright,
  ExternalLink,
  UserRound,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Mail,
} from "lucide-react";

import TermsSidebar from "./left-panel/termsSidebar";

export const metadata: Metadata = {
  title: "Terms & Conditions — Fund The Idea",
  description:
    "Terms and conditions governing the use of Fund The Idea and its platform for sharing, discovering, supporting, and developing ideas.",
};

const sections = [
  {
    id: "introduction",
    title: "Introduction",
  },
  {
    id: "definitions",
    title: "Definitions",
  },
  {
    id: "responsibilities",
    title: "User Responsibilities",
  },
  {
    id: "platform",
    title: "Use of Fund The Idea",
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
  },
  {
    id: "third-party",
    title: "Third-Party Services & Content",
  },
  {
    id: "accounts",
    title: "Account & User Obligations",
  },
  {
    id: "liability",
    title: "Limitation of Liability",
  },
  {
    id: "termination",
    title: "Termination",
  },
  {
    id: "changes",
    title: "Changes to These Terms",
  },
  {
    id: "governing-contact",
    title: "Governing Terms & Contact",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="terms-page">

      {/* =========================
          PAGE HEADER
      ========================== */}

      <section className="terms-header">
        <div className="container">
          <div className="terms-header-inner">
            <h1 className="terms-title">
              Terms <span>& Conditions</span>
            </h1>
          </div>
        </div>
      </section>


      {/* =========================
          CONTENT
      ========================== */}

      <section className="terms-content-section">
        <div className="container">

          <div className="terms-page-layout">

            {/* =========================
                SIDEBAR
            ========================== */}

            <aside className="terms-sidebar-wrapper">
              <TermsSidebar topics={sections} />
            </aside>


            {/* =========================
                RIGHT CONTENT
            ========================== */}

            <div className="terms-page-content">

              {/* =========================
                  INTRO CARD
              ========================== */}

              <div className="terms-intro-card">
                <Lightbulb size={28} />

                <h2>
                  Turning ideas into opportunities
                </h2>

                <p>
                  Fund The Idea is a platform built to help people present
                  ideas, discover projects, connect with interested users,
                  and explore opportunities to support ideas with potential.
                  These Terms & Conditions explain the rules that apply when
                  using the Fund The Idea platform.
                </p>
              </div>


              {/* =========================
                  INTRODUCTION
              ========================== */}

              <article
                id="introduction"
                className="terms-section"
              >
                <h2>Introduction</h2>

                <p>
                  Welcome to Fund The Idea. By accessing or using the
                  platform, you agree to follow these Terms & Conditions.
                  These terms apply to visitors, registered users, idea
                  creators, supporters, and other people who interact with
                  the platform.
                </p>

                <p>
                  Fund The Idea provides an online environment where users
                  can present ideas, explore projects, communicate with other
                  users, and discover opportunities to support ideas and
                  projects.
                </p>

                <p>
                  If you do not agree with these Terms & Conditions, you
                  should not use the platform.
                </p>
              </article>


              {/* =========================
                  DEFINITIONS
              ========================== */}

              <article
                id="definitions"
                className="terms-section"
              >
                <h2>Definitions</h2>

                <div className="terms-info-list">

                  <InfoItem
                    title="Fund The Idea"
                    text="The online platform and related services operated under the Fund The Idea name."
                  />

                  <InfoItem
                    title="User"
                    text="Any person who visits, accesses, registers on, or otherwise uses Fund The Idea."
                  />

                  <InfoItem
                    title="Idea Creator"
                    text="A user who submits, publishes, presents, or develops an idea or project through Fund The Idea."
                  />

                  <InfoItem
                    title="Supporter"
                    text="A user who discovers, follows, supports, discusses, or otherwise shows interest in an idea or project."
                  />

                  <InfoItem
                    title="Project"
                    text="An idea, concept, product, service, initiative, or other project presented through Fund The Idea."
                  />

                  <InfoItem
                    title="User Content"
                    text="Any idea description, text, image, document, video, message, project information, or other material submitted or published by a user."
                  />

                </div>
              </article>


              {/* =========================
                  USER RESPONSIBILITIES
              ========================== */}

              <article
                id="responsibilities"
                className="terms-section"
              >
                <h2>User Responsibilities</h2>

                <p>
                  Users are responsible for the information and content they
                  provide on Fund The Idea and for how they interact with
                  other users.
                </p>

                <ul className="terms-list">

                  <li>
                    Provide information that is accurate and not intentionally
                    misleading.
                  </li>

                  <li>
                    Submit only content that you have the right to share.
                  </li>

                  <li>
                    Treat other users and their ideas with respect.
                  </li>

                  <li>
                    Do not use Fund The Idea for fraudulent, unlawful, or
                    abusive activities.
                  </li>

                  <li>
                    Do not upload malicious software, harmful material, or
                    content intended to interfere with the platform.
                  </li>

                  <li>
                    Do not attempt to gain unauthorized access to another
                    user&apos;s account or platform systems.
                  </li>

                  <li>
                    Do not intentionally misrepresent ownership, funding,
                    progress, partnerships, or other material information
                    relating to an idea or project.
                  </li>

                </ul>
              </article>


              {/* =========================
                  PLATFORM USE
              ========================== */}

              <article
                id="platform"
                className="terms-section"
              >
                <h2>Use of Fund The Idea</h2>

                <p>
                  Fund The Idea is designed to provide a place where ideas
                  and projects can be presented, discovered, discussed, and
                  supported.
                </p>

                <div className="terms-info-list">

                  <InfoItem
                    title="Publishing Ideas"
                    text="Users may be able to submit and present ideas or projects through the platform, subject to the platform's requirements."
                  />

                  <InfoItem
                    title="Discovering Projects"
                    text="Users can explore ideas and projects presented by other members of the Fund The Idea community."
                  />

                  <InfoItem
                    title="Supporting Ideas"
                    text="Where support functionality is available, users may express interest in or support projects according to the options provided by the platform."
                  />

                  <InfoItem
                    title="Communication"
                    text="Fund The Idea may provide features that allow users to interact, communicate, or exchange information relating to ideas and projects."
                  />

                </div>

                <div className="terms-notice">
                  <strong>Important:</strong>

                  <p>
                    Fund The Idea provides a platform for discovering and
                    supporting ideas. The appearance of an idea or project on
                    the platform does not constitute a guarantee, endorsement,
                    verification, investment recommendation, or promise of
                    success by Fund The Idea.
                  </p>
                </div>
              </article>


              {/* =========================
                  INTELLECTUAL PROPERTY
              ========================== */}

              <article
                id="intellectual-property"
                className="terms-section"
              >
                <h2>Intellectual Property</h2>

                <p>
                  Fund The Idea&apos;s website, software, interface, branding,
                  logos, graphics, text, design, and platform functionality
                  are protected by applicable intellectual-property laws.
                </p>

                <p>
                  Users must not copy, reproduce, modify, distribute, sell,
                  or commercially exploit Fund The Idea&apos;s proprietary
                  materials without appropriate authorization.
                </p>

                <p>
                  Users retain responsibility for the intellectual property
                  contained in ideas and other content they submit. By
                  submitting content, users confirm that they have the
                  necessary rights or permissions to share that content on
                  the platform.
                </p>

                <p>
                  Publishing an idea on Fund The Idea does not by itself
                  transfer ownership of that idea to Fund The Idea.
                </p>
              </article>


              {/* =========================
                  THIRD PARTY
              ========================== */}

              <article
                id="third-party"
                className="terms-section"
              >
                <h2>
                  Third-Party Services & Content
                </h2>

                <p>
                  Fund The Idea may use third-party services to support
                  platform functionality, such as hosting, authentication,
                  payment processing, analytics, communication, storage, or
                  other technical services.
                </p>

                <p>
                  Third-party services may have their own terms, privacy
                  policies, and conditions of use. Users may be required to
                  comply with those terms when using third-party functionality
                  through Fund The Idea.
                </p>

                <p>
                  Fund The Idea may also display or provide access to content,
                  links, or services supplied by third parties or other
                  users. Fund The Idea does not necessarily control or
                  endorse such third-party content.
                </p>
              </article>


              {/* =========================
                  ACCOUNTS
              ========================== */}

              <article
                id="accounts"
                className="terms-section"
              >
                <h2>
                  Account & User Obligations
                </h2>

                <p>
                  Certain Fund The Idea features may require a user account.
                  When creating an account, users are responsible for
                  maintaining accurate account information and protecting
                  their login credentials.
                </p>

                <ul className="terms-list">

                  <li>
                    Keep account credentials confidential.
                  </li>

                  <li>
                    Do not knowingly allow unauthorized people to use your
                    account.
                  </li>

                  <li>
                    Keep account information reasonably accurate and current.
                  </li>

                  <li>
                    Notify Fund The Idea if you become aware of unauthorized
                    access to your account.
                  </li>

                  <li>
                    Do not create accounts for fraudulent, abusive, or
                    deceptive purposes.
                  </li>

                </ul>
              </article>


              {/* =========================
                  LIABILITY
              ========================== */}

              <article
                id="liability"
                className="terms-section"
              >
                <h2>Limitation of Liability</h2>

                <p>
                  Fund The Idea provides a platform for presenting,
                  discovering, discussing, and supporting ideas. Information
                  provided by users may not always be complete, accurate, or
                  independently verified.
                </p>

                <p>
                  Users are responsible for conducting their own evaluation
                  and due diligence before relying on information presented
                  through the platform or entering into an arrangement with
                  another user.
                </p>

                <p>
                  Fund The Idea does not guarantee that an idea or project
                  will receive support, funding, users, partners, revenue,
                  investment, or commercial success.
                </p>

                <p>
                  To the extent permitted by applicable law, Fund The Idea is
                  not responsible for losses arising from user-submitted
                  content, interactions between users, reliance on information
                  presented by another user, temporary platform
                  interruptions, or misuse of the platform.
                </p>
              </article>


              {/* =========================
                  TERMINATION
              ========================== */}

              <article
                id="termination"
                className="terms-section"
              >
                <h2>Termination</h2>

                <p>
                  Fund The Idea may restrict, suspend, or terminate access to
                  the platform where reasonably necessary to protect the
                  platform, its users, or its services, including where a
                  user violates these Terms & Conditions.
                </p>

                <p>
                  Users may stop using Fund The Idea at any time. Where
                  account-management or account-deletion functionality is
                  available, users may use the relevant platform controls.
                </p>

                <p>
                  Content or provisions that are intended by their nature to
                  continue after termination may remain applicable.
                </p>
              </article>


              {/* =========================
                  CHANGES
              ========================== */}

              <article
                id="changes"
                className="terms-section"
              >
                <h2>Changes to These Terms</h2>

                <p>
                  Fund The Idea may update these Terms & Conditions when the
                  platform, features, services, business practices, or legal
                  requirements change.
                </p>

                <p>
                  Updated terms will be published on this page. The
                  &quot;Last updated&quot; date will be changed when appropriate.
                </p>

                <p>
                  Users should review these terms periodically to remain
                  informed about the rules governing use of Fund The Idea.
                </p>
              </article>


              {/* =========================
                  GOVERNING / CONTACT
              ========================== */}

              <article
                id="governing-contact"
                className="terms-section"
              >
                <h2>
                  Governing Terms & Contact
                </h2>

                <p>
                  These Terms & Conditions govern your use of Fund The Idea
                  together with the other policies and rules published on the
                  platform.
                </p>

                <p>
                  If you have questions about these Terms & Conditions,
                  platform usage, an account, or content submitted to Fund
                  The Idea, please contact the Fund The Idea team through the
                  official contact channel provided on the website.
                </p>

                <div className="terms-contact-box">
                  <Mail size={22} />

                  <div>
                    <h3>
                      Questions about these terms?
                    </h3>

                    <p>
                      Contact the Fund The Idea team through the official
                      contact channel available on the website.
                    </p>
                  </div>
                </div>
              </article>


              <div className="terms-updated">
                Last updated: September 2026
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


/* ============================================================
   SMALL COMPONENT
============================================================ */

function InfoItem({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="terms-info-item">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}