export type Paper = {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue?: string;
  summary: string;
  keyIdeas: string[];
  links: { label: string; url: string }[];
  tags: string[];
};

export function PaperCard({ paper }: { paper: Paper }) {
  return (
    <article className="card">
      <header className="card-header">
        <h2 className="card-title">{paper.title}</h2>
        <div className="meta">
          <span>{paper.authors}</span>
          <span>?</span>
          <span>{paper.year}{paper.venue ? ` ? ${paper.venue}` : ""}</span>
        </div>
      </header>
      <p className="summary">{paper.summary}</p>
      <ul className="ideas">
        {paper.keyIdeas.map((idea, i) => (
          <li key={i}>? {idea}</li>
        ))}
      </ul>
      <div className="row">
        <div className="tags">
          {paper.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className="links">
          {paper.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
