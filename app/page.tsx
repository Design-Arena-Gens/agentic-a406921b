import { papers } from "../data/papers";
import { PaperCard } from "../components/PaperCard";

export default function Page() {
  return (
    <div className="grid">
      {papers.map((p) => (
        <PaperCard key={p.id} paper={p} />)
      )}
    </div>
  );
}
