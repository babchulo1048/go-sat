import { useEffect, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronRight, ClipboardCheck, Clock, GraduationCap, ListChecks } from "lucide-react";
import { formatDuration, formatPercent } from "@/lib/format";
import { db } from "@/lib/db";
import { syncStudyQuietly } from "@/lib/content";
import { EmptyState } from "@/components/common";
import { Skeleton } from "@/components/ui/skeleton";
import { ExamChip } from "./ExamChip";

/** Subjects → chapters, each with how many sections she has marked understood. */
export function StudyHome() {
  const [checked, setChecked] = useState(false);

  // First visit after an update: notes may not be cached yet, so pull them now.
  useEffect(() => {
    void (async () => {
      if ((await db.sections.count()) === 0) await syncStudyQuietly();
      setChecked(true);
    })();
  }, []);

  const data = useLiveQuery(async () => {
    const [subjects, chapters, sections, read, tests, parts, attempts] = await Promise.all([
      db.subjects.orderBy("sort_order").toArray(),
      db.chapters.orderBy("sort_order").toArray(),
      db.sections.toArray(),
      db.studyRead.toArray(),
      db.tests.where("test_type").equals("school").toArray(),
      db.parts.toArray(),
      db.attempts.where("status").equals("completed").toArray(),
    ]);
    const readIds = new Set(read.map((r) => r.section_id));

    // School quizzes: same engine as SAT tests, listed here instead of Practice.
    const quizzes = await Promise.all(
      tests
        .filter((t) => t.is_published) // retired quizzes she already attempted stay in the db, hidden
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(async (test) => {
          const own = parts.filter((p) => p.test_id === test.id);
          let questions = 0;
          for (const p of own) questions += await db.questions.where("part_id").equals(p.id).count();
          const latest = attempts
            .filter((a) => a.test_id === test.id)
            .sort((a, b) => (b.completed_at ?? "").localeCompare(a.completed_at ?? ""))[0];
          let last: number | null = null;
          if (latest) {
            const rows = await db.answers.where("attempt_id").equals(latest.id).toArray();
            last = questions ? rows.filter((r) => r.is_correct).length / questions : null;
          }
          return {
            test,
            questions,
            seconds: own.reduce((n, p) => n + p.duration_seconds, 0),
            last,
          };
        }),
    );

    return subjects.map((s) => ({
      subject: s,
      quizzes: quizzes.filter((q) => q.test.section_scope === s.id),
      chapters: chapters
        .filter((c) => c.subject_id === s.id)
        .map((c) => {
          const own = sections.filter((x) => x.chapter_id === c.id);
          return { chapter: c, total: own.length, done: own.filter((x) => readIds.has(x.id)).length };
        }),
    }));
  }, []);

  if (!data) return <Skeleton className="h-64 w-full rounded-xl" />;

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Concept notes for your school subjects. Read a chapter here <strong className="text-foreground">first</strong>,
        then read your own book notes — these explain the <em>why</em>, so the book makes sense instead of needing to be
        memorized.
      </p>

      {data.length === 0 &&
        (checked ? (
          <EmptyState
            title="No notes yet"
            body="Notes appear here once they're added. Open the app with internet on to download them."
          />
        ) : (
          <Skeleton className="h-32 w-full rounded-xl" />
        ))}

      {data.map(({ subject, chapters, quizzes }) => (
        <section key={subject.id} className="space-y-2.5">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <GraduationCap className="size-4 text-brand" aria-hidden />
            {subject.name}
            {subject.grade && <span className="text-sm font-normal text-muted-foreground">· {subject.grade}</span>}
          </h2>

          {chapters.map(({ chapter, total, done }) => (
            <Link
              key={chapter.id}
              to={`/study/${chapter.id}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                {chapter.unit && <p className="text-xs font-medium text-muted-foreground">{chapter.unit}</p>}
                <p className="font-semibold leading-snug">{chapter.title}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <ExamChip date={chapter.exam_date} />
                  <span className="text-xs text-muted-foreground tnum">
                    {done} of {total} understood
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full bg-success transition-all"
                    style={{ width: `${total ? (done / total) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          ))}

          {quizzes.length > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <ClipboardCheck className="size-4 text-brand" aria-hidden />
                Quizzes
              </h3>
              {quizzes.map(({ test, questions, seconds, last }) => (
                <Link
                  key={test.id}
                  to={`/practice/${test.id}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition-colors hover:border-border-strong"
                >
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 font-semibold leading-snug">
                      {test.title}
                      {last !== null && <CheckCircle2 className="size-4 shrink-0 text-success" aria-label="Done" />}
                    </p>
                    {test.subtitle && <p className="mt-0.5 truncate text-sm text-muted-foreground">{test.subtitle}</p>}
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 tnum">
                        <ListChecks className="size-3.5" aria-hidden />
                        {questions} questions
                      </span>
                      <span className="inline-flex items-center gap-1 tnum">
                        <Clock className="size-3.5" aria-hidden />
                        {formatDuration(seconds)}
                      </span>
                      {last !== null && <span className="font-medium text-foreground tnum">Last: {formatPercent(last)}</span>}
                    </div>
                  </div>
                  <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
                </Link>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
