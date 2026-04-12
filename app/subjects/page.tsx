'use client';

import { useState } from 'react';
import Link from 'next/link';
import { subjects } from '../data';

export default function SubjectsPage() {
  const [openSubject, setOpenSubject] = useState<string | null>(null);

  const toggleSubject = (id: string) => {
    setOpenSubject(prev => prev === id ? null : id);
  };

  return (
    <div className="subjects-page">
      <header className="subjects-header">
        <Link href="/" className="back-link" aria-label="Go back home">
          ←
        </Link>
        <h1 className="subjects-title">Pick a Subject</h1>
      </header>

      <div className="subjects-list">
        {subjects.map((subject, index) => {
          const isOpen = openSubject === subject.id;

          return (
            <div
              key={subject.id}
              className={`subject-card animate-in animate-in-${index}`}
              id={`subject-${subject.id}`}
            >
              {/* Subject header - clickable to expand */}
              <div
                className="subject-card-header"
                onClick={() => toggleSubject(subject.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleSubject(subject.id);
                  }
                }}
              >
                <div
                  className="subject-emoji"
                  style={{ background: subject.bgColor }}
                >
                  {subject.emoji}
                </div>

                <div className="subject-info">
                  <div className="subject-name">{subject.name}</div>
                  <div className="subject-full-name">{subject.fullName}</div>
                </div>

                <div className="subject-meta">
                  <span
                    className="subject-chapter-count"
                    style={{ background: subject.bgColor, color: subject.color }}
                  >
                    {subject.chapters.length}{' '}
                    {subject.chapters.length === 1 ? 'chapter' : 'chapters'}
                  </span>
                  <span className={`subject-chevron ${isOpen ? 'open' : ''}`}>
                    ▼
                  </span>
                </div>
              </div>

              {/* Chapters accordion */}
              <div className={`subject-chapters ${isOpen ? 'open' : ''}`}>
                <div className="subject-chapters-inner">
                  {subject.chapters.map((chapter, chapterIndex) => (
                    <Link
                      key={chapter.id}
                      href={`/read/${subject.id}/${chapter.id}`}
                      className="chapter-item"
                      id={`chapter-${chapter.id}`}
                    >
                      <span
                        className="chapter-number"
                        style={{
                          background: subject.bgColor,
                          color: subject.color,
                        }}
                      >
                        {chapterIndex + 1}
                      </span>
                      <span className="chapter-title">{chapter.title}</span>
                      <span className="chapter-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
