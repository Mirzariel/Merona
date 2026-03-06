import Link from "next/link";

import type { Tutorial } from "@/data/tutorials";

type TutorialCardProps = {
  tutorial: Tutorial;
};

export function TutorialCard({ tutorial }: TutorialCardProps) {
  const isPublished = tutorial.status === "published";

  return (
    <article className={`tutorialCard${isPublished ? "" : " tutorialCardSoon"}`}>
      <div className="tutorialCardTop">
        <p className="tutorialCategory">{tutorial.category}</p>
        <span className={`tutorialStatus tutorialStatus${isPublished ? "Live" : "Soon"}`}>
          {isPublished ? "Tersedia" : "Segera Hadir"}
        </span>
      </div>

      <h3 className="tutorialTitle">{tutorial.title}</h3>
      <p className="tutorialSummary">{tutorial.summary}</p>

      <dl className="tutorialMetaList">
        <div>
          <dt>Level</dt>
          <dd>{tutorial.level}</dd>
        </div>
        <div>
          <dt>Durasi</dt>
          <dd>{tutorial.readTime}</dd>
        </div>
        <div>
          <dt>Board</dt>
          <dd>{tutorial.board}</dd>
        </div>
      </dl>

      <div className="tutorialTools">
        {tutorial.tools.map((tool) => (
          <span className="tutorialToolTag" key={tool}>
            {tool}
          </span>
        ))}
      </div>

      <div className="tutorialCardActions">
        {isPublished ? (
          <Link className="btn btnPrimary" href={`/tutorial/${tutorial.slug}`}>
            Buka Tutorial
          </Link>
        ) : (
          <span className="tutorialSoonNote">Akan ditambahkan pada seri berikutnya.</span>
        )}
      </div>
    </article>
  );
}
