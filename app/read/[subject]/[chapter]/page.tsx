'use client';

import { use } from 'react';
import Link from 'next/link';
import { subjects } from '../../../data';

export default function ReaderPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}) {
  const { subject: subjectId, chapter: chapterId } = use(params);

  const subject = subjects.find((s) => s.id === subjectId);
  const chapter = subject?.chapters.find((c) => c.id === chapterId);

  if (!subject || !chapter) {
    return (
      <div className="reader-page">
        <nav className="reader-nav">
          <Link href="/subjects" className="back-link" aria-label="Go back">
            ←
          </Link>
          <span className="reader-title">Chapter not found</span>
        </nav>
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          fontSize: '1.1rem',
        }}>
          This chapter doesn&apos;t exist. Go back and pick another one.
        </div>
      </div>
    );
  }

  return (
    <div className="reader-page">
      <nav className="reader-nav">
        <Link href="/subjects" className="back-link" aria-label="Go back to subjects">
          ←
        </Link>
        <span className="reader-title">{chapter.title}</span>
        <span
          className="reader-subject-badge"
          style={{ background: subject.bgColor, color: subject.color }}
        >
          {subject.name}
        </span>
      </nav>

      <iframe
        src={chapter.file}
        className="reader-iframe"
        title={chapter.title}
      />
    </div>
  );
}
