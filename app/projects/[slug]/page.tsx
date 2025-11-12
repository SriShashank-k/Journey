import { notFound } from "next/navigation";
import Section from "@/components/Section";
import { getProjectBySlug } from "@/content/projects";

export function generateStaticParams() {
  const slugs = [
    "real-estate-ai-assistant",
    "newsfeed-plus",
    "social-music-player",
    "mazda-data-migration",
    "travel-vlogs",
    "etsy-tees",
  ];
  return slugs.map((slug) => ({ slug }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <section className="container py-12 md:py-20">
        {/* Title + subtle accent bar */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          {project.title}
        </h1>
        <div className="mt-3 h-1 w-24 rounded bg-gradient-to-r from-black via-neutral-600 to-black" />

        {/* Content card */}
        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="prose prose-neutral max-w-none">
            {/* Summary */}
            <p className="text-lg text-neutral-700 leading-relaxed">
              {project.summary}
            </p>

            {/* Role (if present) */}
            {project.role && (
              <>
                <hr className="my-6 border-neutral-200" />
                <p className="text-neutral-800">
                  <span className="inline-block rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-neutral-600 mr-2">
                    Role
                  </span>
                  <span className="align-middle">{project.role}</span>
                </p>
              </>
            )}

            {/* Highlights (if present) */}
            {project.highlights && project.highlights.length > 0 && (
              <>
                <hr className="my-6 border-neutral-200" />
                <h3 className="text-xl font-semibold tracking-tight mb-3">
                  Highlights
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-neutral-800">
                  {project.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Impact (if present) */}
            {project.impact && project.impact.length > 0 && (
              <>
                <hr className="my-6 border-neutral-200" />
                <h3 className="text-xl font-semibold tracking-tight mb-3">
                  Impact
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-neutral-800">
                  {project.impact.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Links (if present) */}
            {project.links && project.links.length > 0 && (
              <>
                <hr className="my-6 border-neutral-200" />
                <h3 className="text-xl font-semibold tracking-tight mb-3">
                  Links
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  {project.links.map((l, i) => (
                    <li key={i}>
                      <a
                        className="underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-800 hover:text-neutral-900"
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
