"use client";

import { useEffect, useState } from "react";
import { Check, Circle } from "lucide-react";

const topics = [
  {
    id: "overview",
    label: "Overview",
  },
  {
    id: "information-we-collect",
    label: "Information We Collect",
  },
  {
    id: "how-we-use-information",
    label: "How We Use Information",
  },
  {
    id: "data-storage-security",
    label: "Data Storage & Security",
  },
  {
    id: "third-party-services",
    label: "Third-Party Services",
  },
  {
    id: "cookies-tracking",
    label: "Cookies & Tracking",
  },
  {
    id: "privacy-rights",
    label: "Your Privacy Rights",
  },
  {
    id: "data-retention",
    label: "Data Retention",
  },
  {
    id: "policy-updates",
    label: "Policy Updates",
  },
  {
    id: "contact-us",
    label: "Contact Us",
  },
];

export default function PrivacySidebar() {
  const [currentSection, setCurrentSection] =
    useState("overview");

  const [progress, setProgress] = useState(0);

  const [completedCount, setCompletedCount] =
    useState(0);

  useEffect(() => {
    const handleScroll = () => {
      /* =====================================================
         PAGE SCROLL PROGRESS
      ====================================================== */

      const scrollTop = window.scrollY;

      const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percentage =
        documentHeight > 0
          ? Math.min(
              100,
              Math.max(
                0,
                (scrollTop / documentHeight) * 100
              )
            )
          : 0;

      setProgress(percentage);


      /* =====================================================
         FIND PRIVACY POLICY SECTIONS
      ====================================================== */

      const sections = topics
        .filter(
          (topic) => topic.id !== "overview"
        )
        .map((topic) =>
          document.getElementById(topic.id)
        )
        .filter(Boolean) as HTMLElement[];


      /* =====================================================
         COMPLETED SECTIONS
      ====================================================== */

      let completed = 0;

      topics.forEach((topic) => {
        /*
         * Overview is the starting point,
         * so it isn't counted as a completed
         * content section.
         */
        if (topic.id === "overview") {
          return;
        }

        const element =
          document.getElementById(topic.id);

        if (!element) {
          return;
        }

        const rect =
          element.getBoundingClientRect();

        if (rect.bottom < 180) {
          completed++;
        }
      });

      setCompletedCount(completed);


      /* =====================================================
         NO SECTIONS FOUND
      ====================================================== */

      if (!sections.length) {
        setCurrentSection("overview");
        return;
      }


      /* =====================================================
         TOP OF PAGE
      ====================================================== */

      if (scrollTop < 150) {
        setCurrentSection("overview");
        return;
      }


      /* =====================================================
         DETERMINE ACTIVE SECTION
      ====================================================== */

      let active = sections[0].id;

      for (const section of sections) {
        const rect =
          section.getBoundingClientRect();

        if (rect.top <= 180) {
          active = section.id;
        }
      }

      setCurrentSection(active);
    };


    /* =======================================================
       INITIAL CALCULATION
    ====================================================== */

    handleScroll();


    /* =======================================================
       SCROLL LISTENER
    ====================================================== */

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );


    /* =======================================================
       RESIZE LISTENER
    ====================================================== */

    window.addEventListener(
      "resize",
      handleScroll
    );


    /* =======================================================
       CLEANUP
    ====================================================== */

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );
    };
  }, []);


  /* =========================================================
     SMOOTH SIDEBAR NAVIGATION
  ========================================================= */

  const handleTopicClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    topicId: string
  ) => {
    /*
     * Prevent normal browser navigation.
     *
     * This is important because we don't want
     * /privacy-policy/data or other nonexistent
     * routes to open and cause a 404.
     */
    e.preventDefault();


    /* =====================================================
       OVERVIEW
    ====================================================== */

    if (topicId === "overview") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      setCurrentSection("overview");

      return;
    }


    /* =====================================================
       FIND TARGET SECTION
    ====================================================== */

    const target =
      document.getElementById(topicId);

    if (!target) {
      return;
    }


    /* =====================================================
       STICKY HEADER OFFSET
    ====================================================== */

    const headerOffset = 110;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerOffset;


    /* =====================================================
       SMOOTH SCROLL
    ====================================================== */

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });


    /* =====================================================
       UPDATE ACTIVE TOPIC
    ====================================================== */

    setCurrentSection(topicId);
  };


  return (
    <div className="privacy-sidebar-inner">

      {/* =====================================================
          SIDEBAR HEADING
      ====================================================== */}

      <div className="privacy-sidebar-heading">
        <span>PRIVACY POLICY</span>

        <h3>On this page</h3>
      </div>


      {/* =====================================================
          TOPICS
      ====================================================== */}

      <nav
        className="privacy-sidebar-nav"
        aria-label="Privacy Policy sections"
      >
        {topics.map((topic, index) => {

          /* =================================================
             CURRENT TOPIC
          ================================================== */

          const isCurrent =
            currentSection === topic.id;


          /* =================================================
             CURRENT TOPIC INDEX
          ================================================== */

          const currentIndex =
            topics.findIndex(
              (item) =>
                item.id === currentSection
            );


          /* =================================================
             COMPLETED TOPIC
          ================================================== */

          const isCompleted =
            !isCurrent &&
            index < currentIndex &&
            topic.id !== "overview";


          return (
            <a
              key={topic.id}
              href={
                topic.id === "overview"
                  ? "#"
                  : `#${topic.id}`
              }
              onClick={(e) =>
                handleTopicClick(
                  e,
                  topic.id
                )
              }
              className={`privacy-topic ${
                isCurrent
                  ? "is-current"
                  : ""
              } ${
                isCompleted
                  ? "is-completed"
                  : ""
              }`}
              aria-current={
                isCurrent
                  ? "location"
                  : undefined
              }
            >

              {/* ===========================================
                  NUMBER
              ============================================ */}

              <span className="privacy-topic-number">
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </span>


              {/* ===========================================
                  LABEL
              ============================================ */}

              <span className="privacy-topic-label">
                {topic.label}
              </span>


              {/* ===========================================
                  STATUS INDICATOR
              ============================================ */}

              <span className="privacy-topic-indicator">

                {isCompleted ? (
                  <Check
                    size={13}
                    strokeWidth={2}
                  />
                ) : isCurrent ? (
                  <span className="privacy-topic-dot" />
                ) : (
                  <Circle
                    size={9}
                    strokeWidth={1.5}
                  />
                )}

              </span>

            </a>
          );
        })}
      </nav>


      {/* =====================================================
          READING PROGRESS
      ====================================================== */}

      <div className="privacy-progress">

        <div className="privacy-progress-label">

          <span>
            Reading progress
          </span>

          <span>
            {completedCount}/{topics.length}
          </span>

        </div>


        {/* Progress Track */}

        <div className="privacy-progress-track">

          <div
            className="privacy-progress-bar"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>

    </div>
  );
} 