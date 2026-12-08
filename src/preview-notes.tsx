// LOCAL REVIEW ONLY — not part of the app. Do not commit.
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import "./index.css";
import { SectionCard } from "@/features/study/ChapterPage";
import { Inline } from "@/features/daily/CardBlocks";
import { Diagram } from "@/features/study/diagrams";
// @ts-expect-error plain mjs
import * as SRC from "../supabase/seed-src/subjects/chemistry-g11-u2-testprep.mjs";

const only = new URLSearchParams(location.search).get("d");
createRoot(document.getElementById("root")!).render(only ? (
  <div style={{ width: 375 }} className="space-y-3 bg-background p-3">{only.split(",").map((n) => <Diagram key={n} name={n} />)}</div>
) : (
  <MemoryRouter>
    <div className="min-h-dvh space-y-8 bg-background px-4 py-6" style={{ width: new URLSearchParams(location.search).get("w") ? Number(new URLSearchParams(location.search).get("w")) : undefined }}>
      <p className="rounded-lg bg-warning-soft p-3 text-sm font-medium">
        Local preview — only you can see this. Nothing here is in Supabase yet.
      </p>
      {SRC.CHAPTERS.map((c: any) => (
        <section key={c.id} className="space-y-4">
          <header className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">{c.unit} · {c.source}</p>
            <h2 className="text-2xl font-semibold">{c.title}</h2>
          </header>
          <div className="rounded-xl border border-brand/30 bg-brand-soft p-4 text-[15px] leading-relaxed">
            <Inline text={c.intro} />
          </div>
          {c.sections.map((s: any, i: number) => (
            <SectionCard key={s.id} section={s} index={i + 1} understood={false} />
          ))}
        </section>
      ))}
    </div>
  </MemoryRouter>
));
setTimeout(() => {
  const bad = [...document.querySelectorAll(".overflow-x-auto")].filter((el) => el.scrollWidth > el.clientWidth + 1)
    .map((el) => `${el.closest("article")?.id}:${el.scrollWidth}>${el.clientWidth}`);
  document.body.setAttribute("data-check", `vw=${document.documentElement.clientWidth} sections=${document.querySelectorAll("article").length} tables=${document.querySelectorAll(".overflow-x-auto").length} overflowing=${bad.length} ${bad.join(" ")}`);
}, 1500);
