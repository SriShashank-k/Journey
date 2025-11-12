import Link from "next/link";
import type { Project } from "@/content/projects";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="block rounded-2xl border border-black/5 dark:border-white/10 p-5 hover:shadow"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        {p.timeframe && <span className="text-xs opacity-60">{p.timeframe}</span>}
      </div>
      <p className="mt-2 opacity-80">{p.summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="text-xs rounded-full border border-black/10 dark:border-white/10 px-2 py-1 opacity-80">
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}
