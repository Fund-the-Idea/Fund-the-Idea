"use client";

import { Check, Circle } from "lucide-react";
import { useEffect, useState } from "react";

type Topic = {
  id: string;

  title: string;
  
};

interface TermsSidebarProps {
  topics: Topic[];
}

export default function TermsSidebar({
  topics,
}: TermsSidebarProps) {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const sectionElements = topics
      .map((topic) => document.getElementById(topic.id))
      .filter(Boolean) as HTMLElement[];

    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-110px 0px -55% 0px",
        threshold: 0,
      }
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [topics]);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();

    const element = document.getElementById(id);

    if (!element) return;

    setActiveSection(id);

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav className="terms-sidebar-inner" aria-label="Terms sections">
      <div className="terms-sidebar-heading">
        <span>ON THIS PAGE</span>
      </div>

      <div className="terms-sidebar-nav">
        {topics.map((topic) => {
          const isActive = activeSection === topic.id;

          return (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              onClick={(event) =>
                handleClick(event, topic.id)
              }
              className={`terms-sidebar-topic ${
                isActive ? "active" : ""
              }`}
            >
              <span className="terms-topic-icon">
                {isActive ? (
                  <Check size={14} />
                ) : (
                  <Circle size={9} />
                )}
              </span>

              <span className="terms-topic-text">
                <span className="terms-topic-title">
                  {topic.title}
                </span>

               
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}